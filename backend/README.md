# Backend Forecasting Jamal Jepret

## Arsitektur
Expo Go -> FastAPI -> Gradient Boosting `.joblib` + Supabase.
Supabase tetap database utama. Backend menggunakan service-role key yang hanya disimpan di server.

## Persiapan
1. Buat virtual environment Python.
2. `pip install -r requirements.txt`
3. Salin `.env.example` menjadi `.env`, isi URL Supabase dan SERVICE ROLE KEY. Jangan pernah memasukkan key ini ke Expo.
4. Pastikan tabel `transactions` memiliki kolom `id`, `rental_date`, `total`, `payment_status`; tabel `profiles` memiliki `id`, `role`.
5. Jalankan `python scripts/train_models.py` untuk menghasilkan model.
6. Jalankan `uvicorn app.main:app --host 0.0.0.0 --port 8000`.

## Endpoint
- `GET /health`
- `GET /api/v1/admin/forecast` (wajib `Authorization: Bearer <Supabase access token>` dan role admin).

## Definisi
- Pendapatan aktual = SUM(total) hanya untuk payment_status = 'Lunas'.
- Jumlah transaksi = COUNT DISTINCT id per tanggal, terlepas dari status pembayaran.
- Tanggal transaksi menggunakan rental_date dan dikonversi ke Asia/Jakarta.

## Catatan yang harus divalidasi sebelum produksi
- Pastikan skema tabel dan enum payment_status di Supabase sesuai kode aplikasi.
- Saat ini seed historis berasal dari dataset gabungan yang sebelumnya disiapkan. Live Supabase akan menggantikan nilai tanggal yang memiliki transaksi aplikasi. Bila Supabase berisi transaksi yang juga sudah ada dalam seed, tanggal tersebut di-override oleh agregat live, bukan dijumlahkan agar tidak double count.
- Dataset manual menganggap pendapatan tercatat sebagai realized karena status pembayaran per transaksi tidak tersedia.
- Model merupakan baseline ML internal dengan data historis terbatas. Pantau error setelah aplikasi digunakan.
