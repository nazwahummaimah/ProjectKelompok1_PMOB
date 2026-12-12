## Windows PowerShell

```powershell
cd backend
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
# Edit backend/.env: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Cek `http://127.0.0.1:8000/health`.

Model `.joblib` yang sudah tersedia di `models/` langsung digunakan. Jalankan
`python scripts/train_models.py` hanya jika memang ingin melatih ulang model v3.

Jika aplikasi Expo dijalankan di HP fisik, gunakan alamat IP LAN komputer sebagai
`EXPO_PUBLIC_FORECAST_API_URL`, bukan `localhost`. Setelah backend di-deploy ke
Render, ganti variabel frontend tersebut dengan URL HTTPS Render.
