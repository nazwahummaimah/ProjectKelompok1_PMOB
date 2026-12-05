## Windows PowerShell

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
# Edit .env: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
python scripts/train_models.py
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Cek `http://127.0.0.1:8000/health`.

Jika aplikasi Expo dijalankan di HP fisik, isi `EXPO_PUBLIC_FORECAST_API_URL` dengan alamat IP LAN komputer, bukan `localhost`.
