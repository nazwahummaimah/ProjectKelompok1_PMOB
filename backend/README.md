# Jamal Jepret — Forecast API

Backend AI Forecasting untuk aplikasi mobile Jamal Jepret. Backend ini berjalan sebagai layanan FastAPI terpisah dari aplikasi Expo.

## Struktur

```text
backend/
├── app/
│   ├── __init__.py
│   └── main.py
├── data/
│   ├── bike_category_history_v4.csv
│   ├── peak_hour_history_v4.csv
│   └── seed_daily_history.csv
├── models/
│   ├── jamal_jepret_gradient_boosting.joblib
│   ├── jamal_jepret_additional_models_v4.joblib
│   └── metadata JSON
├── scripts/
│   └── train_models.py
├── .env.example
├── .python-version
├── render.yaml
└── requirements.txt
```

## Menjalankan secara lokal (Windows PowerShell)

Jalankan dari folder `backend`:

```powershell
cd backend
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
```

Isi `.env` dengan `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY`, lalu jalankan:

```powershell
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Cek `http://127.0.0.1:8000/health`. Model `.joblib` yang sudah tersedia di folder `models` digunakan langsung; training ulang tidak diperlukan saat deployment normal.

## Deploy ke Render

Ada dua cara konfigurasi. Cara manual:

1. Push perubahan backend ke GitHub.
2. Di Render pilih **New + → Web Service**, lalu hubungkan repository.
3. Isi **Root Directory** dengan `backend`.
4. **Runtime:** Python 3.
5. **Build Command:** `pip install -r requirements.txt`
6. **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
7. Tambahkan Environment Variables:
   - `SUPABASE_URL` = URL project Supabase.
   - `SUPABASE_SERVICE_ROLE_KEY` = service role key Supabase.
   - `FORECAST_ALLOWED_ORIGIN` = `*`.
8. Deploy dan tunggu sampai status layanan Live.
9. Uji `https://NAMA-SERVICE.onrender.com/health`.

Atau gunakan file `render.yaml` di root repository sebagai konfigurasi Blueprint. `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` sengaja ditandai `sync: false` agar nilainya dimasukkan secara privat di dashboard Render.

## Endpoint

- `GET /health` — health check.
- `GET /api/v1/admin/forecast` — forecasting 7 hari, wajib header `Authorization: Bearer <Supabase access token>` dan role admin.

Dokumentasi interaktif FastAPI tersedia di `/docs`.

## Hubungkan aplikasi Expo

Atur variabel frontend `EXPO_PUBLIC_FORECAST_API_URL` di file `.env` lokal aplikasi (folder utama proyek, bukan `backend/.env`):

```env
EXPO_PUBLIC_FORECAST_API_URL=https://NAMA-SERVICE.onrender.com
```

Jangan menambahkan `/api/v1/admin/forecast` pada nilai variabel tersebut karena kode frontend sudah menambahkan path endpoint.

Setelah mengubah variabel `EXPO_PUBLIC_*`, restart Expo dengan cache bersih:

```powershell
npx expo start -c
```

## Catatan keamanan

- `SUPABASE_SERVICE_ROLE_KEY` hanya boleh disimpan sebagai environment variable backend di Render. Jangan pernah menaruhnya pada `.env` frontend, kode React Native, atau repository.
- File `.env` lokal tidak boleh di-commit.
- Endpoint forecast melakukan validasi access token Supabase dan role `admin`.
- Endpoint health tidak memerlukan autentikasi dan tidak mengembalikan rahasia.
