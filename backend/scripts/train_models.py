from pathlib import Path
import json
import joblib
import numpy as np
import pandas as pd
import sklearn
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "seed_daily_history.csv"
MODEL_DIR = ROOT / "models"
MODEL_DIR.mkdir(exist_ok=True)
TARGETS = ["revenue_realized_idr", "transaction_count"]

def build_features(history: pd.Series) -> pd.DataFrame:
    idx = history.index
    X = pd.DataFrame(index=idx)
    for lag in [1, 2, 3, 7, 14]:
        X[f"lag_{lag}"] = history.reindex(idx - pd.Timedelta(days=lag)).to_numpy()
    for window in [3, 7]:
        vals = []
        for d in idx:
            prior = history.loc[
                (history.index < d) &
                (history.index >= d - pd.Timedelta(days=window))
            ].dropna()
            vals.append(prior.mean() if len(prior) else np.nan)
        X[f"rolling_mean_{window}"] = vals
    X["dayofweek"] = idx.dayofweek
    X["day"] = idx.day
    X["month"] = idx.month
    X["is_weekend"] = (idx.dayofweek >= 5).astype(int)
    return X

def train_one(series: pd.Series):
    X = build_features(series)
    valid = series.notna() & X.notna().all(axis=1)
    X_train, y_train = X.loc[valid], series.loc[valid]
    if len(y_train) < 8:
        raise ValueError(f"Observasi training tidak cukup: {len(y_train)}")
    model = Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("model", GradientBoostingRegressor(
            n_estimators=100,
            learning_rate=0.03,
            max_depth=2,
            loss="huber",
            random_state=42
        ))
    ])
    model.fit(X_train, y_train)
    return model, len(y_train)

def main():
    df = pd.read_csv(DATA, parse_dates=["date"]).set_index("date").sort_index()
    bundle = {}
    training_counts = {}
    for target in TARGETS:
        model, n = train_one(df[target].astype(float))
        bundle[target] = model
        training_counts[target] = n

    joblib.dump(bundle, MODEL_DIR / "jamal_jepret_gradient_boosting.joblib")
    metadata = {
        "project": "Jamal Jepret",
        "model_family": "GradientBoostingRegressor",
        "targets": TARGETS,
        "forecast_horizon_days": 7,
        "training_rows": training_counts,
        "training_date_start": df.index.min().date().isoformat(),
        "training_date_end": df.index.max().date().isoformat(),
        "sklearn_version": sklearn.__version__,
        "feature_columns": [
            "lag_1", "lag_2", "lag_3", "lag_7", "lag_14",
            "rolling_mean_3", "rolling_mean_7",
            "dayofweek", "day", "month", "is_weekend"
        ],
        "target_definition": {
            "revenue_realized_idr": "Daily sum of revenue_realized_idr. Supabase transactions are included only when payment_status is Lunas.",
            "transaction_count": "Daily count of unique transaction IDs regardless of payment status."
        },
        "data_note": "Historical manual CSV values are treated as realized revenue because per-transaction payment status is unavailable. Missing calendar dates remain NaN during training."
    }
    (MODEL_DIR / "model_metadata.json").write_text(
        json.dumps(metadata, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print("Model saved:", MODEL_DIR / "jamal_jepret_gradient_boosting.joblib")
    print(json.dumps(metadata, indent=2, ensure_ascii=False))

if __name__ == "__main__":
    main()
