from __future__ import annotations

import os
from pathlib import Path
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

import joblib
import numpy as np
import pandas as pd
from dotenv import load_dotenv
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from supabase import create_client, Client

load_dotenv()
ROOT = Path(__file__).resolve().parents[1]
MODEL_V3_PATH = ROOT / "models" / "jamal_jepret_gradient_boosting.joblib"
MODEL_V4_PATH = ROOT / "models" / "jamal_jepret_additional_models_v4.joblib"
SEED_V3_PATH = ROOT / "data" / "seed_daily_history.csv"
PEAK_PANEL_PATH = ROOT / "data" / "peak_hour_history_v4.csv"
CATEGORY_PANEL_PATH = ROOT / "data" / "bike_category_history_v4.csv"
TZ = ZoneInfo("Asia/Jakarta")
HOURS = [0, 1, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]
CATEGORIES = ["mountain_bike", "folding_bike"]

app = FastAPI(title="Jamal Jepret Forecast API", version="2.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("FORECAST_ALLOWED_ORIGIN", "*").split(","),
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["Authorization", "Content-Type"],
)


def get_supabase() -> Client:
    url = os.getenv("SUPABASE_URL")
    key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")
    if not url or not key:
        raise HTTPException(500, "Konfigurasi Supabase backend belum lengkap.")
    return create_client(url, key)


def require_admin(authorization: str | None):
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(401, "Token autentikasi diperlukan.")
    token = authorization.split(" ", 1)[1].strip()
    if not token:
        raise HTTPException(401, "Token autentikasi kosong.")
    sb = get_supabase()
    try:
        user_response = sb.auth.get_user(token)
        user = user_response.user
        if not user:
            raise ValueError("User tidak ditemukan")
        profile = sb.table("profiles").select("role").eq("id", user.id).maybe_single().execute()
        if not profile.data or str(profile.data.get("role", "")).lower() != "admin":
            raise HTTPException(403, "Endpoint forecasting hanya untuk Admin.")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(401, "Token tidak valid atau sesi sudah berakhir.")


def load_models():
    for path in (MODEL_V3_PATH, MODEL_V4_PATH):
        if not path.exists():
            raise HTTPException(503, f"File model tidak ditemukan: {path.name}")
    try:
        return joblib.load(MODEL_V3_PATH), joblib.load(MODEL_V4_PATH)
    except Exception as exc:
        raise HTTPException(500, f"Gagal memuat model forecasting: {exc}")


def build_features(history: pd.Series, dates: pd.DatetimeIndex) -> pd.DataFrame:
    X = pd.DataFrame(index=dates)
    for lag in [1, 2, 3, 7, 14]:
        X[f"lag_{lag}"] = history.reindex(dates - pd.Timedelta(days=lag)).to_numpy()
    for window in [3, 7]:
        values = []
        for date in dates:
            prior = history.loc[
                (history.index < date)
                & (history.index >= date - pd.Timedelta(days=window))
            ].dropna()
            values.append(prior.mean() if len(prior) else np.nan)
        X[f"rolling_mean_{window}"] = values
    X["dayofweek"] = dates.dayofweek
    X["day"] = dates.day
    X["month"] = dates.month
    X["is_weekend"] = (dates.dayofweek >= 5).astype(int)
    return X


def recursive_forecast(series: pd.Series, model, dates: pd.DatetimeIndex, integer: bool = False):
    history = series.copy().astype(float).sort_index()
    result = []
    for date in dates:
        features = build_features(history, pd.DatetimeIndex([date]))
        value = max(0.0, float(model.predict(features)[0]))
        if integer:
            value = int(round(value))
        result.append(value)
        history.loc[date] = value
    return result


def fetch_all(table: str, select: str, start_iso: str | None = None, end_iso: str | None = None):
    """Ambil seluruh baris dengan pagination PostgREST."""
    sb = get_supabase()
    rows, offset, page_size = [], 0, 1000
    while True:
        query = sb.table(table).select(select)
        if start_iso and table == "transactions":
            query = query.gte("rental_date", start_iso)
        if end_iso and table == "transactions":
            query = query.lt("rental_date", end_iso)
        response = query.order("id").range(offset, offset + page_size - 1).execute()
        batch = response.data or []
        rows.extend(batch)
        if len(batch) < page_size:
            break
        offset += page_size
    return rows


def fetch_transactions(sb: Client, start_iso: str, end_iso: str):
    rows, offset, page_size = [], 0, 1000
    while True:
        response = (
            sb.table("transactions")
            .select("id,rental_date,total,payment_status")
            .gte("rental_date", start_iso)
            .lt("rental_date", end_iso)
            .order("rental_date")
            .range(offset, offset + page_size - 1)
            .execute()
        )
        batch = response.data or []
        rows.extend(batch)
        if len(batch) < page_size:
            break
        offset += page_size
    return rows


def fetch_transaction_items(sb: Client, transaction_ids: list[str]):
    """Ambil item transaksi per kelompok ID agar tidak melewati batas URL/API."""
    items = []
    chunk_size = 100
    for i in range(0, len(transaction_ids), chunk_size):
        chunk = transaction_ids[i:i + chunk_size]
        response = (
            sb.table("transaction_items")
            .select("transaction_id,bike_id")
            .in_("transaction_id", chunk)
            .execute()
        )
        items.extend(response.data or [])
    return items


def fetch_bike_categories(sb: Client, bike_ids: list[str]):
    mapping = {}
    unique_ids = list(dict.fromkeys(bike_ids))
    for i in range(0, len(unique_ids), 100):
        chunk = unique_ids[i:i + 100]
        response = sb.table("bikes").select("id,category").in_("id", chunk).execute()
        for bike in response.data or []:
            mapping[str(bike["id"])] = str(bike.get("category") or "").strip().lower()
    return mapping


def to_local_transactions(rows: list[dict]) -> pd.DataFrame:
    if not rows:
        return pd.DataFrame(columns=["id", "rental_date", "date", "hour", "total", "is_paid"])
    tx = pd.DataFrame(rows)
    tx["rental_date"] = pd.to_datetime(tx["rental_date"], utc=True, errors="coerce").dt.tz_convert(TZ)
    tx = tx.dropna(subset=["rental_date"]).copy()
    tx["date"] = tx["rental_date"].dt.tz_localize(None).dt.normalize()
    tx["hour"] = tx["rental_date"].dt.hour
    tx["total"] = pd.to_numeric(tx["total"], errors="coerce").fillna(0)
    tx["is_paid"] = tx["payment_status"].astype(str).str.strip().str.lower().eq("lunas")
    return tx


def build_v3_history(sb: Client) -> pd.DataFrame:
    if not SEED_V3_PATH.exists():
        raise HTTPException(503, "Data historis v3 tidak ditemukan.")
    seed = pd.read_csv(SEED_V3_PATH, parse_dates=["date"]).set_index("date").sort_index()
    seed.index = pd.to_datetime(seed.index).normalize()
    seed["revenue_realized_idr"] = pd.to_numeric(seed["revenue_realized_idr"], errors="coerce")
    seed["transaction_count"] = pd.to_numeric(seed["transaction_count"], errors="coerce")

    # Seed sudah berisi gabungan historis manual + Supabase sampai 2026-12-04.
    # Ambil data live hanya setelah tanggal terakhir seed agar tidak double count.
    seed_last_date = seed.index.max()
    now_wib = datetime.now(TZ)
    end_wib = (now_wib + timedelta(days=1)).replace(hour=0, minute=0, second=0, microsecond=0)
    start_wib = datetime.combine((seed_last_date + pd.Timedelta(days=1)).date(), datetime.min.time(), tzinfo=TZ)
    rows = fetch_transactions(
        sb,
        start_wib.astimezone(timezone.utc).isoformat(),
        end_wib.astimezone(timezone.utc).isoformat(),
    )
    tx = to_local_transactions(rows)
    if not tx.empty:
        live = tx.groupby("date").agg(
            revenue_realized_idr=("total", lambda s: float(s[tx.loc[s.index, "is_paid"]].sum())),
            transaction_count=("id", "nunique"),
        )
        for date, row in live.iterrows():
            seed.loc[date, "revenue_realized_idr"] = row["revenue_realized_idr"]
            seed.loc[date, "transaction_count"] = row["transaction_count"]

    # Jangan menambahkan tanggal kosong setelah observasi terakhir; model v3 membutuhkan lag aktual.
    return seed.sort_index()


def build_v4_live_panels(sb: Client):
    """Bangun tambahan observasi live setelah akhir panel historis v4."""
    if not PEAK_PANEL_PATH.exists() or not CATEGORY_PANEL_PATH.exists():
        raise HTTPException(503, "Panel historis v4 tidak ditemukan di backend/data.")
    peak = pd.read_csv(PEAK_PANEL_PATH, parse_dates=["date"])
    category = pd.read_csv(CATEGORY_PANEL_PATH, parse_dates=["date"])
    peak["date"] = peak["date"].dt.normalize()
    category["date"] = category["date"].dt.normalize()
    historical_last = max(peak["date"].max(), category["date"].max())

    now_wib = datetime.now(TZ)
    end_wib = (now_wib + timedelta(days=1)).replace(hour=0, minute=0, second=0, microsecond=0)
    start_wib = datetime.combine((historical_last + pd.Timedelta(days=1)).date(), datetime.min.time(), tzinfo=TZ)
    tx_rows = fetch_transactions(sb, start_wib.astimezone(timezone.utc).isoformat(), end_wib.astimezone(timezone.utc).isoformat())
    tx = to_local_transactions(tx_rows)
    if tx.empty:
        return peak, category

    # Jam puncak: jumlah transaksi unik per tanggal dan jam, sama dengan definisi panel training.
    peak_dates = sorted(tx["date"].drop_duplicates().tolist())
    peak_observed = (
        tx[tx["hour"].isin(HOURS)]
        .groupby(["date", "hour"])["id"].nunique()
        .rename("rental_count").reset_index()
    )
    peak_grid = pd.MultiIndex.from_product([peak_dates, HOURS], names=["date", "group_code"]).to_frame(index=False)
    peak_live = peak_grid.merge(
        peak_observed.rename(columns={"hour": "group_code"}),
        on=["date", "group_code"], how="left"
    )
    peak_live["rental_count"] = peak_live["rental_count"].fillna(0).astype(int)

    # Kategori: hitung item sepeda berdasarkan bike_id -> bikes.id -> bikes.category.
    tx_ids = tx["id"].astype(str).tolist()
    item_rows = fetch_transaction_items(sb, tx_ids)
    item_df = pd.DataFrame(item_rows)
    if item_df.empty:
        return pd.concat([peak, peak_live], ignore_index=True), category

    bike_map = fetch_bike_categories(sb, item_df["bike_id"].dropna().astype(str).tolist())
    item_df["bike_category"] = item_df["bike_id"].astype(str).map(bike_map)
    item_df["transaction_id"] = item_df["transaction_id"].astype(str)
    tx["id"] = tx["id"].astype(str)

    # Tanggal kategori hanya dipakai jika setiap transaksi pada tanggal itu memiliki item
    # dan seluruh item memiliki kategori yang dikenal model.
    item_counts = item_df.groupby("transaction_id").size()
    category_known = item_df["bike_category"].isin(CATEGORIES)
    item_category_complete = item_df.assign(_known=category_known).groupby("transaction_id")["_known"].all()
    tx["has_items"] = tx["id"].map(item_counts).fillna(0).gt(0)
    tx["items_categories_complete"] = tx["id"].map(item_category_complete).fillna(False)
    daily_complete = tx.groupby("date").apply(
        lambda g: bool(g["has_items"].all() and g["items_categories_complete"].all()),
        include_groups=False,
    )
    complete_dates = set(daily_complete[daily_complete].index)

    tx_category = tx[tx["date"].isin(complete_dates)][["id", "date"]].rename(columns={"id": "transaction_id"})
    item_join = item_df.merge(tx_category, on="transaction_id", how="inner")
    category_live = (
        item_join[item_join["bike_category"].isin(CATEGORIES)]
        .groupby(["date", "bike_category"]).size()
        .rename("bike_demand").reset_index()
        .rename(columns={"bike_category": "category"})
    )
    if complete_dates:
        full = pd.MultiIndex.from_product(
            [sorted(complete_dates), CATEGORIES], names=["date", "category"]
        ).to_frame(index=False)
        category_live = full.merge(category_live, on=["date", "category"], how="left")
        category_live["bike_demand"] = category_live["bike_demand"].fillna(0)

    return (
        pd.concat([peak, peak_live], ignore_index=True),
        pd.concat([category, category_live], ignore_index=True),
    )


def recursive_group_forecast(history: pd.Series, model, group_code, dates: pd.DatetimeIndex):
    """Recursive forecast per group sesuai 8 fitur pada model v4."""
    hist = history.copy().astype(float).sort_index()
    output = []
    for date in dates:
        lag_1 = hist.get(date - pd.Timedelta(days=1), np.nan)
        lag_7 = hist.get(date - pd.Timedelta(days=7), np.nan)
        prior = hist.loc[(hist.index < date) & (hist.index >= date - pd.Timedelta(days=7))].dropna()
        rolling = float(prior.mean()) if not prior.empty else np.nan
        row = pd.DataFrame([{
            "group_code": group_code,
            "dayofweek": date.dayofweek,
            "day": date.day,
            "month": date.month,
            "is_weekend": int(date.dayofweek >= 5),
            "lag_1": lag_1,
            "lag_7": lag_7,
            "rolling_mean_7": rolling,
        }])
        # Pipeline v4 sudah memiliki SimpleImputer(strategy="median"),
        # sehingga lag/rolling yang missing diproses sama seperti saat training.
        value = max(0.0, float(model.predict(row)[0]))
        value = int(round(value))
        output.append(value)
        hist.loc[date] = value
    return output


def forecast_v4(peak_panel: pd.DataFrame, category_panel: pd.DataFrame, v4_models: dict):
    peak_cfg = v4_models["peak_rental_hours"]
    category_cfg = v4_models["bike_category_demand"]
    last_date = max(pd.to_datetime(peak_panel["date"]).max(), pd.to_datetime(category_panel["date"]).max())
    # Use the latest observed date from the historical panel or live panel.
    future_dates = pd.date_range(last_date + pd.Timedelta(days=1), periods=7, freq="D")

    peak_results = []
    for group_code, hour in enumerate(peak_cfg["groups"]):
        group = peak_panel[peak_panel["group_code"].astype(int) == int(hour)]
        series = group.set_index("date")["rental_count"].astype(float).sort_index()
        values = recursive_group_forecast(series, peak_cfg["model"], group_code, future_dates)
        for date, value in zip(future_dates, values):
            peak_results.append({"date": date.date().isoformat(), "hour": int(hour), "predicted_transactions": value})

    category_results = []
    for group_code, category_name in enumerate(category_cfg["groups"]):
        group = category_panel[category_panel["category"] == category_name]
        series = group.set_index("date")["bike_demand"].astype(float).sort_index()
        values = recursive_group_forecast(series, category_cfg["model"], group_code, future_dates)
        for date, value in zip(future_dates, values):
            category_results.append({"date": date.date().isoformat(), "category": category_name, "predicted_bike_demand": value})

    # Ringkasan jam tersibuk per hari dari seluruh prediksi jam.
    peak_df = pd.DataFrame(peak_results)
    busiest = []
    for date, group in peak_df.groupby("date"):
        row = group.sort_values(["predicted_transactions", "hour"], ascending=[False, True]).iloc[0]
        busiest.append({
            "date": date,
            "predicted_peak_hour": int(row["hour"]),
            "predicted_transactions_at_peak": int(row["predicted_transactions"]),
        })
    return future_dates, busiest, peak_results, category_results


@app.get("/health")
def health():
    return {"status": "ok", "service": "jamal-jepret-forecast-api"}


@app.get("/api/v1/admin/forecast")
def get_admin_forecast(authorization: str | None = Header(default=None)):
    require_admin(authorization)
    sb = get_supabase()
    v3_models, v4_models = load_models()

    # v3: revenue + transaction count.
    daily = build_v3_history(sb)
    v3_last = daily.dropna(subset=["revenue_realized_idr", "transaction_count"], how="all").index.max()
    if pd.isna(v3_last):
        raise HTTPException(503, "Data historis v3 belum tersedia.")
    v3_dates = pd.date_range(v3_last + pd.Timedelta(days=1), periods=7, freq="D")
    revenue = recursive_forecast(daily["revenue_realized_idr"], v3_models["revenue_realized_idr"], v3_dates)
    transactions = recursive_forecast(daily["transaction_count"], v3_models["transaction_count"], v3_dates, integer=True)
    v3_forecast = [{
        "date": d.date().isoformat(),
        "predicted_revenue": int(round(rev)),
        "predicted_transactions": int(trx),
    } for d, rev, trx in zip(v3_dates, revenue, transactions)]

    # v4: peak hour + bike category demand.
    peak_panel, category_panel = build_v4_live_panels(sb)
    v4_dates, busiest, peak_detail, category_detail = forecast_v4(peak_panel, category_panel, v4_models)

    return {
        "success": True,
        "forecast_horizon_days": 7,
        "timezone": "Asia/Jakarta",
        "v3": {
            "model": "Gradient Boosting Regressor",
            "targets": ["revenue_realized_idr", "transaction_count"],
            "history_last_date": v3_last.date().isoformat(),
            "forecast": v3_forecast,
            "notes": ["Pendapatan aktual hanya menghitung transaksi berstatus Lunas."],
        },
        "v4": {
            "model": "Gradient Boosting",
            "targets": ["peak_rental_hours", "bike_category_demand"],
            "history_last_date": max(peak_panel["date"].max(), category_panel["date"].max()).date().isoformat(),
            "forecast": {
                "busiest_hours_by_date": busiest,
                "hourly_detail": peak_detail,
                "bike_category_demand": category_detail,
            },
            "notes": [
                "Prediksi v4 bersifat eksperimental karena periode historis masih terbatas.",
                "Jam puncak dihitung berdasarkan jumlah transaksi unik per jam.",
                "Prediksi kategori menggunakan jumlah item sepeda per kategori.",
                "Tanggal dengan data kategori tidak lengkap tidak digunakan sebagai observasi kategori.",
            ],
        },
    }
