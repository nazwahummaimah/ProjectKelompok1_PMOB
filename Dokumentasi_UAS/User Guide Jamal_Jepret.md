# User Guide — Jamal Jepret

Versi: 1.2.0 Tanggal: 14 Desember 2026   
Kelompok: Kelompok 1,   
Kelas: Informatika 5A  
Anggota:

1. Abdullah Fattah (2488010067)  
2. Dzaky Muhammad Nafis (2488010048)  
3. Haikal Azkal Azkiya (2488010038)  
4. Nazwa Hummaimah Shiddiqin (2488010039)

Mata Kuliah: Pemrograman Mobile   
Dosen: Mohamad Firdaus, M.Kom  
Universitas Islam Negeri Siber Syekh Nurjati Cirebon

## Daftar Isi

1. Pengantar  
2. Cara Instalasi  
3. Akun & Peran  
4. Panduan per Fitur  
   * Bagian A — Pengunjung dan Pelanggan: 4.1 Beranda dan Katalog, 4.2 Detail Unit, 4.3 Scan QR, 4.4 Dashboard Pengguna, 4.5 Riwayat Sewa, 4.6 Profil  
   * Bagian B — Admin: 4.7 Dashboard Admin, 4.8 Inventaris, 4.9 Transaksi, 4.10 Perawatan, 4.11 Pengeluaran, 4.12 Keuangan & Laporan, 4.13 Prediksi (AI Forecasting)  
5. Troubleshooting  
6. FAQ  
7. Changelog

## 1\. Pengantar

Jamal Jepret adalah aplikasi mobile penyewaan sepeda untuk pos rental di Jl. Yudhasari 2, Sunyaragi, Kota Cirebon. Aplikasi ini menggantikan pencatatan manual di buku: pengunjung dapat melihat katalog, tarif, status sepeda, dan memindai QR Code unit; pelanggan terdaftar dapat memantau penyewaan aktif dan riwayat sewa; admin mengelola inventaris sepeda, transaksi (pembayaran, serah terima, pengembalian), perawatan, pengeluaran, laporan keuangan, dan melihat prediksi bisnis berbasis AI. Penyewaan dilakukan langsung di lokasi (walk-in), tanpa pemesanan online.

Pengguna panduan ini: pengunjung (tanpa akun), pelanggan (akun User), dan admin pos rental.

## 2\. Cara Instalasi

1. Unduh file APK dari folder Google Drive kelompok: https://drive.google.com/drive/folders/1oaX9G__b7ISvHzi5QSs1WUE55KPMfzBI 
2. Di HP Android, izinkan pemasangan dari sumber yang tidak dikenal bila diminta.  
3. Ketuk file APK, lalu ketuk “Pasang” (Install).  
4. Buka aplikasi Jamal Jepret. Logo dan tulisan “Mudah • Cepat • Jelas” tampil sekitar 2,5 detik, lalu halaman Beranda terbuka.

Izin yang diminta:

* Kamera — muncul saat pertama membuka menu Scan, untuk memindai QR Code sepeda.  
* Galeri/penyimpanan — hanya untuk admin, saat memilih foto unit sepeda.  
* Internet — aplikasi membutuhkan koneksi internet karena semua data dibaca dari server.  
* File APK: jamal-jepret_v1.2apk 14 Desember 
* Versi: 1.2.0  
* Perangkat yang diuji: HP Android


![alt text](splashscreenterbaru.jpeg)

## 3\. Akun & Peran

| Peran | Cara mendapat akses | Yang bisa dilakukan |
| :---- | :---- | :---- |
| Pengunjung (Public) | Tanpa akun | Melihat Beranda, Katalog, Detail Unit, dan memindai QR Code |
| Pelanggan (User) | Daftar sendiri lewat “Daftar Akun” atau “Lanjutkan dengan Google” | Semua fitur pengunjung, ditambah dashboard pengguna, riwayat sewa, dan profil |
| Admin | Akun disiapkan pengelola. Akun yang dibuat lewat “Daftar Akun” otomatis berperan pelanggan | Mengelola inventaris, transaksi, perawatan, pengeluaran, laporan keuangan, dan melihat prediksi AI |

Setelah masuk, aplikasi membaca peran akun: Admin dibuka di Panel Admin, pelanggan dibuka di Dashboard Pengguna.

### Mendaftar (pelanggan)

1. Di bilah bawah ketuk tab “Login”, lalu ketuk “Daftar”. Layar “Daftar Akun Baru” tampil.  
2. Isi “Nama Lengkap” (minimal 3 karakter).  
3. Isi “Email Aktif”.  
4. Isi “Nomor WhatsApp” setelah awalan \+62, contoh 812 3456 7890 (9–15 digit). Nomor ini dipakai petugas untuk mencocokkan riwayat sewa Anda.  
5. Isi “Kata Sandi” (minimal 8 karakter).  
6. Isi “Ulangi Kata Sandi”. Tulisan “Kata sandi cocok” muncul bila sama.  
7. Ketuk “Daftar Akun”.

Yang terlihat: dialog “Registrasi Berhasil”. Bila akun perlu verifikasi email, isinya meminta Anda membuka email dan mengeklik tautan verifikasi; ketuk “Mengerti” untuk menuju layar login. Bila langsung masuk, ketuk “Lanjut” untuk menuju Dashboard Pengguna.

Bila gagal: pesan “Email tersebut sudah terdaftar. Silakan gunakan email lain atau masuk ke akun kamu.” — gunakan email lain atau masuk; “Format email tidak valid.” — periksa penulisan email; “Terlalu banyak percobaan registrasi. Silakan coba kembali beberapa saat lagi.” — tunggu lalu ulangi; dialog “Periksa Kembali Data” — perbaiki kolom yang berwarna merah.

### Masuk (login)

1. Buka tab “Login”. Layar “Masuk ke Akun” tampil.  
2. Isi “Alamat Email”.  
3. Isi “Kata Sandi”.  
4. Ketuk “Masuk”.  
5. Atau ketuk “Lanjutkan dengan Google”, pilih akun Google di browser, lalu aplikasi kembali sendiri (layar “Menyelesaikan autentikasi” tampil sebentar).

Bila gagal: “Email atau kata sandi yang kamu masukkan salah.” — periksa email dan kata sandi; “Email belum diverifikasi. Silakan periksa kotak masuk email kamu.” — buka email verifikasi (periksa folder spam); dialog “Akses Ditolak — Role akun tidak dikenali” — hubungi administrator.

Perhatian: tautan “Lupa kata sandi?” pada layar login saat ini belum berfungsi (versi 1.0.0). Ketukannya hanya menampilkan dialog “Lupa Kata Sandi” berisi “Fitur reset kata sandi akan diintegrasikan pada tahap berikutnya.” Bila lupa kata sandi, hubungi pengelola.

### Keluar (logout)

* Pelanggan: tab “Profil” → ketuk “Keluar dari Akun” → pada dialog “Keluar dari akun?” ketuk “Keluar”.  
* Admin: tab “Lainnya” → ketuk “Keluar dari Akun” → pada dialog “Keluar dari akun Admin?” ketuk “Keluar”.

Setelah keluar, aplikasi kembali ke layar login.

<img src="registerr.jpeg" alt="Halaman Register" width="400">

<img src="loginapk.jpeg" alt="Halaman Login" width="400">

## 4\. Panduan per Fitur


# Bagian A — Pengunjung dan Pelanggan

### 4.1 Beranda dan Katalog

Tujuan: melihat informasi rental dan sepeda yang tersedia beserta tarifnya sebelum datang ke pos. Prasyarat: koneksi internet. Tidak perlu login.

1. Buka aplikasi dan tunggu splash selesai. Halaman Beranda tampil.  
2. Baca banner “Sewa Sepeda Lebih Mudah”, alamat pos, dan jumlah “N Unit Tersedia”.  
3. Gulir ke bawah untuk melihat “Metode Sewa” (“Datang ke Lokasi”) dan “Armada Unggulan”.  
4. Ketuk “Lihat Sepeda”, atau ketuk tab “Katalog” di bilah bawah. Layar “Katalog Sepeda” tampil.  
5. Ketik di kolom “Cari ID atau tipe sepeda...” untuk mencari unit.  
6. Ketuk salah satu filter: “Semua”, “Tersedia”, atau “Sedang Disewa”. Daftar berubah sesuai filter.  
7. Ketuk “Lihat Detail Unit” pada kartu sepeda untuk membuka detailnya (lihat 4.2).

Yang terlihat: tiap kartu memuat foto (atau “Foto belum tersedia”), kategori, status, dan “Tarif referensi” per jam.

Bila gagal: pesan “Gagal mengambil data sepeda.” atau “Gagal memuat katalog sepeda.” — periksa internet lalu ketuk “Coba Lagi”; “Sepeda Tidak Ditemukan — Tidak ada unit yang sesuai dengan pencarian atau filter.” — ubah kata kunci atau pilih filter “Semua”; “Belum Ada Unit Sepeda” — belum ada unit terdaftar, coba lagi nanti.


<img src="berandaa.jpeg" alt="Halaman Beranda" width="400">

<img src="katalogg.jpeg" alt="Halaman Katalog" width="400">

### 4.2 Detail Unit

Tujuan: melihat spesifikasi, tarif, status, dan lokasi satu unit sepeda. Prasyarat: berada di Katalog (4.1).

1. Ketuk “Lihat Detail Unit” pada sepeda yang dipilih. Layar “Detail Sepeda” tampil.  
2. Baca kategori, “Tarif Sewa Pos” (Rp per jam, “Bayar langsung di kasir”), dan “Status Operasional Unit”.  
3. Gulir ke “Spesifikasi & Pos Armada”: “Pos Pangkalan Resmi”, “Kondisi Teknis Unit”, serta kelengkapan (Ukuran Ban, Pengereman, Transmisi, Fasilitas Unit, Fitur Tambahan, Tag Unit).  
4. Ketuk “Arah ke Pos” untuk menuju lokasi pos.  
5. Ketuk “Scan QR Unit” untuk memindai QR sepeda (lihat 4.3). Tombol ini hanya aktif bila unit berstatus Tersedia.

Yang terlihat: catatan “Hanya melayani sewa tatap muka (Walk-in direct). Tanpa sistem reservasi online.”

Bila gagal: “Gagal Memuat Detail” — ketuk “Coba Lagi”; “Unit Tidak Ditemukan” — ketuk “Kembali ke Katalog”.

<img src="detaill.jpeg" alt="Halaman Detail" width="400">

### 4.3 Scan QR

Tujuan: mengetahui status sepeda (tersedia, sedang disewa, perawatan) dan sisa waktu sewanya dengan memindai QR Code pada sepeda. Prasyarat: izin kamera. QR Code hanya untuk melihat informasi; penyewaan, pembayaran, dan serah terima dilakukan Admin di pos.

1. Ketuk tab “Scan” di bilah bawah. Layar “Pindai QR Sepeda” tampil.  
2. Bila muncul “Izin Kamera Dibutuhkan”, ketuk “Izinkan Kamera”, lalu pilih izinkan pada dialog sistem.  
3. Arahkan kamera ke QR Code di stang atau rangka sepeda. Pesan “Membaca informasi sepeda...” tampil.  
4. Layar “Informasi Sepeda” terbuka. Baca kategori, tarif per jam, dan status.  
5. Untuk memindai unit lain, ketuk “Pindai Sepeda Lain”.

Yang terlihat menurut status:

* Tersedia: “Sepeda ini tersedia dan dapat disewa langsung di outlet Jamal Jepret. Silakan datang dan konfirmasi kepada Admin.”  
* Sedang Disewa: “Sepeda ini sedang digunakan oleh pelanggan lain.” beserta “Mulai disewa”, “Estimasi selesai”, “Durasi sewa”, dan hitung mundur “WAKTU TERSISA” (Jam : Menit : Detik). Bila lewat estimasi tampil “Waktu sewa telah melewati estimasi pengembalian.”  
* Perawatan: “Sepeda ini sedang dalam perawatan dan belum dapat disewa. Silakan pilih unit sepeda lain yang tersedia.”

Bila gagal: “QR Code tidak dapat dibaca.” — ketuk “Coba Lagi” dan dekatkan kamera; “Sepeda Tidak Ditemukan” — ketuk “Pindai Ulang”; kamera tidak aktif — ketuk “Izinkan Kamera” atau aktifkan izin kamera di pengaturan HP.

<img src="pindaiqr.jpeg" alt="Halaman Pindai QR" width="400">

### 4.4 Dashboard Pengguna

Tujuan: melihat ringkasan sewa dan penyewaan yang sedang berjalan. Prasyarat: masuk sebagai pelanggan.

1. Masuk dengan akun pelanggan. “DASHBOARD PENGGUNA” tampil dengan sapaan “Siap untuk perjalanan berikutnya?”.  
2. Baca tiga angka: “Total Sewa”, “Berlangsung”, dan “Selesai”.  
3. Lihat bagian “Penyewaan Aktif”. Ketuk “Lihat detail penyewaan” untuk membuka rinciannya, atau “Mulai sewa” untuk membuka layar scan.  
4. Gulir ke “Riwayat Terbaru”, lalu ketuk “Lihat Semua” untuk menuju Riwayat Sewa.

Yang terlihat: bila tidak ada sewa berjalan, tampil “Belum ada penyewaan aktif — Riwayat penyewaan yang sedang berjalan akan muncul di sini.”

Bila gagal: data tidak muncul — periksa internet, lalu keluar dan masuk kembali.

<img src="berandauserr.jpeg" alt="Halaman Beranda User" width="400">

### 4.5 Riwayat Sewa

Tujuan: melihat semua transaksi sewa yang terhubung dengan akun. Prasyarat: masuk sebagai pelanggan; transaksi dibuat Admin dengan nomor WhatsApp yang sama dengan profil akun.

1. Ketuk tab “Riwayat”. Layar “Riwayat Sewa” tampil.  
2. Baca ringkasan “Total”, “Berlangsung”, dan “Selesai”.  
3. Lihat “Daftar Penyewaan”. Ketuk satu transaksi untuk membuka “Detail Sewa”.  
4. Di detail, baca “Sepeda yang Disewa”, “Informasi Penyewaan” (tanggal sewa, estimasi selesai, durasi, jumlah sepeda), “Pembayaran & Jaminan” (kategori penyewa, jenis hari, tarif per jam, metode dan status pembayaran, jenis jaminan, total pembayaran), dan “Informasi Pengembalian” bila sudah selesai.  
5. Ketuk “Perbarui Riwayat” untuk memuat ulang daftar. Ketuk “Kembali ke Riwayat” untuk kembali.

Bila gagal: “Belum ada riwayat — Transaksi yang terhubung dengan akunmu akan muncul di sini setelah Admin membuat transaksi.” — pastikan nomor WhatsApp di profil sama dengan yang diberikan ke Admin; “Gagal memuat riwayat” — ketuk “Coba Lagi”; “Transaksi tidak ditemukan atau tidak terhubung dengan akun ini.” — transaksi itu bukan milik akun Anda.

<img src="riwayatuser.jpeg" alt="Halaman Riwayat User" width="400">

### 4.6 Profil

Tujuan: melihat dan mengubah nama serta nomor WhatsApp akun. Prasyarat: masuk sebagai pelanggan.

1. Ketuk tab “Profil”. Layar “Profil” tampil.  
2. Baca “Informasi Pribadi”: “Nama Lengkap”, “Email”, “Nomor WhatsApp”, dan “Kategori Penyewa”.  
3. Ketuk “Edit”. Layar “Edit Profil” tampil.  
4. Ubah “Nama Lengkap” dan/atau “Nomor WhatsApp”. Kolom “Email” tidak dapat diubah.  
5. Ketuk “Simpan Perubahan”.  
6. Pada dialog “Berhasil — Profil berhasil diperbarui.” ketuk “OK”.

Bila gagal: dialog “Periksa Kembali Data” — perbaiki kolom yang salah (nama minimal 3 karakter, nomor 9–15 digit); “Gagal Memperbarui Profil” — periksa internet lalu coba lagi; ketuk “Batal” untuk membatalkan perubahan.


<img src="profiluser.jpeg" alt="Halaman Profil User" width="400">

<img src="editprofil.jpeg" alt="Halaman Edit Profil" width="400">

# Bagian B — Admin

Bilah bawah Admin berisi: Dashboard, Inventaris, Transaksi, dan Lainnya.

### 4.7 Dashboard Admin

Tujuan: memantau kondisi armada dan transaksi hari ini dalam satu layar. Prasyarat: masuk sebagai Admin.

1. Masuk dengan akun Admin. “PANEL ADMIN” dengan sapaan “Selamat bertugas\!” tampil.  
2. Baca “Ringkasan Inventaris”: Total unit, Tersedia, Disewa, Perawatan.  
3. Baca “Operasional Hari Ini”: “Transaksi aktif” dan “Selesai hari ini”.  
4. Ketuk “Buat transaksi” untuk membuat transaksi baru (4.9) atau “Tambah unit” untuk menambah sepeda (4.8).  
5. Di “Perlu Ditindaklanjuti”, ketuk “Pengembalian sepeda” untuk melihat transaksi berlangsung, atau “Unit dalam perawatan” untuk membuka halaman perawatan (4.10). Angka di kanan menunjukkan jumlahnya.  
6. Gulir ke “Transaksi Terbaru”; ketuk “Lihat semua” untuk daftar lengkap.

Bila gagal: “Gagal mengambil data dashboard.” — ketuk “Coba Lagi”.

<img src="dashboaradminn.jpeg" alt="Halaman Dashboard Admin" width="400">

### 4.8 Inventaris

Tujuan: mengelola data setiap unit sepeda. Prasyarat: masuk sebagai Admin.

Melihat dan mencari unit:

1. Ketuk tab “Inventaris”. Layar “Inventaris” tampil.  
2. Ketik nama atau kode di kolom “Cari nama atau kode unit”.  
3. Pilih filter “Semua”, “Tersedia”, “Sedang Disewa”, atau “Perawatan”.  
4. Ketuk satu unit untuk membuka “Detail Unit” (tarif, lokasi, informasi unit, “Identitas QR Unit”, kondisi teknis, fitur).

Menambah unit:

1. Ketuk “Tambah” (atau “Tambah unit” di dashboard). Layar “Tambah Unit” tampil.  
2. Isi “Nama Sepeda \*” (minimal 3 karakter).  
3. Pilih “Kategori \*”: Mountain Bike (MTB), Folding Bike, City Bike, Road Bike, atau Electric Bike.  
4. Isi “Tarif Sewa per Jam (Rp) \*” dengan angka, contoh 15000\.  
5. Bila ingin menambah foto, ketuk “Pilih dari Galeri” (JPG, PNG, atau WEBP, maksimal 5 MB).  
6. Isi kolom lokasi, spesifikasi, fitur, dan catatan bila ada (kolom bertanda \* wajib).  
7. Ketuk “Simpan Data Unit”.

Yang terlihat: dialog “Berhasil” berisi kode unit baru dengan status Tersedia; ketuk “Lihat Unit” untuk membuka detailnya.

Mengubah unit: buka “Detail Unit”, ketuk “Edit Data Unit”, ubah data, lalu ketuk “Simpan Perubahan”. Untuk membuka perawatan unit tersebut ketuk “Buka Perawatan”.

Bila gagal: dialog “Periksa Nama Unit”, “Periksa Kategori”, atau “Periksa Tarif” — perbaiki kolom yang disebut; “Format Tidak Didukung” — gunakan JPG, PNG, atau WEBP; “Ukuran Gambar Terlalu Besar” — pilih gambar di bawah 5 MB; “Izin Diperlukan” — izinkan akses galeri; “Gagal Menyimpan” — periksa internet lalu coba lagi.

<img src="invetarisjpeg.jpeg" alt="Halaman Inventaris" width="400">

<img src="detailinvetaris.jpeg" alt="Halaman Detail Inventaris" width="400">

<img src="tambahunit.jpeg" alt="Halaman Tambah Unit" width="400">

### 4.9 Transaksi

Tujuan: mencatat penyewaan langsung di lokasi, mengonfirmasi pembayaran dan serah terima, lalu memproses pengembalian. Status transaksi berjalan: Menunggu Serah Terima → Sedang Berlangsung → Selesai. Prasyarat: masuk sebagai Admin; ada sepeda berstatus Tersedia.

A. Membuat transaksi

1. Dari dashboard ketuk “Buat transaksi”. Layar “Buat Transaksi” tampil.  
2. Pada “1. Identitas Pelanggan”, isi “Nomor WhatsApp \*” lalu ketuk “Cari”. Bila nomor cocok dengan akun pelanggan, tampil “✓ Transaksi terhubung dengan akun pelanggan.” Bila tidak, transaksi dicatat sebagai pelanggan tanpa akun.  
3. Isi “Nama Lengkap \*” (minimal 3 karakter).  
4. Pilih “Kategori pelanggan”: Pelajar atau Umum.  
5. Pada “2. Pilih Unit Sepeda”, ketuk satu atau beberapa unit. Hanya unit berstatus Tersedia yang dapat dipilih. Ketuk “↻ Perbarui daftar sepeda” bila daftar perlu dimuat ulang.  
6. Pada “3. Durasi dan Tarif”, pilih “Jenis hari” (Hari biasa atau Hari libur) dan isi “Durasi sewa (jam)”. “Estimasi total” dihitung dari tarif per jam × durasi × jumlah unit.  
7. Pada “4. Jaminan dan Pembayaran”, pilih “Jenis jaminan” (Identitas Terverifikasi atau Sepeda Motor) dan “Metode pembayaran” (Tunai atau QRIS).  
8. Centang “Tandai pembayaran Lunas” bila uang sudah diterima.  
9. Ketuk “Simpan Transaksi”.

Yang terlihat: dialog “Transaksi berhasil dibuat”. Bila Lunas: “Pembayaran tercatat Lunas. Unit belum berstatus disewa sampai serah terima dikonfirmasi.” Bila belum: “Transaksi tercatat Belum Lunas. Serah terima belum dapat dilakukan.” Ketuk “Lihat Transaksi”.

B. Konfirmasi pembayaran dan serah terima

1. Ketuk tab “Transaksi”. Pilih filter “Menunggu Serah Terima”. Ketuk transaksi yang dituju. “Detail Transaksi” tampil.  
2. Bila pembayaran belum Lunas, ketuk “Tandai pembayaran Lunas”, lalu ketuk “Tandai Lunas” pada dialog “Konfirmasi Pembayaran”.  
3. Ketuk “Konfirmasi Serah Terima”.  
4. Pada dialog “Konfirmasi Serah Terima”, ketuk “Ya, Serahkan Sepeda”.

Yang terlihat: “Serah Terima Berhasil” — status transaksi menjadi “Sedang Berlangsung” dan sepeda berstatus “Sedang Disewa”. Tombol serah terima hanya aktif bila pembayaran sudah Lunas.

C. Memproses pengembalian

1. Dari dashboard ketuk “Pengembalian sepeda”, atau di tab “Transaksi” pilih filter “Sedang Berlangsung”. Ketuk transaksi yang dikembalikan.  
2. Pada “Proses Pengembalian Sepeda”, untuk setiap sepeda pilih “Kondisi sepeda”: Baik, Rusak ringan, atau Rusak berat.  
3. Bila perlu isi “Catatan kondisi (opsional)” per sepeda dan “Catatan umum pengembalian (opsional)”.  
4. Ketuk “Konfirmasi Pengembalian”.  
5. Pada dialog “Konfirmasi Pengembalian”, ketuk “Ya, Selesaikan Transaksi” (atau “Periksa Lagi” untuk kembali).

Yang terlihat: “Pengembalian Berhasil”. Sepeda berkondisi Baik kembali Tersedia; sepeda Rusak ringan atau Rusak berat masuk Perawatan. Detail transaksi menampilkan “Informasi Pengembalian” dan “Transaksi telah selesai.” Denda atau ganti rugi tidak dihitung otomatis.

Bila gagal: “Pembayaran Belum Lunas” — tandai Lunas dahulu; “Kondisi Belum Lengkap” — pilih kondisi untuk sepeda yang disebut; “Unit tidak tersedia” — ada sepeda yang sudah dipakai, periksa kembali pilihan unit; “Gagal membuat transaksi”, “Serah Terima Gagal”, atau “Pengembalian Gagal” — baca pesan pada dialog, periksa internet, lalu ulangi.


<img src="buattransaksi.jpeg" alt="Halaman Buat Transaksi" width="400">

<img src="detailtransaksi.jpeg" alt="Halaman Detail Transaksi" width="400">

<img src="prosespengembalian.jpeg" alt="Halaman Proses Pengembalian" width="400">

### 4.10 Perawatan

Tujuan: mencatat dan menyelesaikan servis atau perbaikan unit sebelum dipakai lagi. Prasyarat: masuk sebagai Admin. Buka dari tab “Lainnya” → “Perawatan Unit”, dari dashboard “Unit dalam perawatan”, atau dari Detail Unit “Buka Perawatan”.

1. Layar “Perawatan Unit” tampil.  
2. Untuk menambah perawatan manual, pada “Tambah Perawatan Manual” pilih unit di “Pilih Unit Sepeda” (hanya unit Tersedia).  
3. Pilih “Jenis Pekerjaan”: Perbaikan, Servis rutin, atau Penggantian komponen.  
4. Isi “Catatan Perawatan”.  
5. Ketuk “Simpan Perawatan”. Dialog “Berhasil” menyatakan status unit berubah menjadi Perawatan.  
6. Di “Daftar Perawatan”, pada catatan berstatus Menunggu ketuk “Mulai Perawatan”.  
7. Setelah pekerjaan selesai, pada catatan berstatus Sedang Dikerjakan isi “Catatan pekerjaan”, lalu ketuk “Selesaikan & Periksa”.  
8. Pada dialog “Pemeriksaan Akhir”, pilih “Layak Digunakan” atau “Belum Layak”.

Yang terlihat: catatan selesai menampilkan “Pekerjaan ditutup. Status akhir unit mengikuti hasil pemeriksaan.” Bila daftar kosong: “Belum ada catatan perawatan.”

Bila gagal: “Unit Belum Dipilih” — pilih unit; “Catatan Kosong” — isi catatan; “Gagal Menambahkan Perawatan” atau “Gagal Memulai Perawatan” — periksa internet lalu ulangi.

<img src="perawatanunit.jpeg" alt="Halaman Perawatan Unit" width="400">

### 4.11 Pengeluaran

Tujuan: mencatat biaya operasional di luar transaksi sewa. Prasyarat: masuk sebagai Admin. Buka dari tab “Lainnya” → “Pengeluaran”.

1. Layar “Pengeluaran” tampil. Baca “Total seluruh pengeluaran” dan “Pengeluaran bulan ini”.  
2. Pilih “Kategori Pengeluaran”: Perawatan, Spare Part, Operasional, atau Lainnya.  
3. Isi “Nominal Pengeluaran (Rp)”, contoh 50000\.  
4. Isi “Tanggal Pengeluaran” dengan format YYYY-MM-DD.  
5. Isi “Deskripsi” (minimal 3 karakter).  
6. Bila terkait sepeda tertentu, pilih “Unit Terkait (Opsional)”.  
7. Ketuk “Simpan Pengeluaran”.

Yang terlihat: dialog “Pengeluaran Dicatat”, dan catatan baru muncul di “Riwayat Pengeluaran”. Untuk mengubah, ketuk “Edit” pada catatan (muncul “Mode Edit”), ubah data, lalu ketuk “Perbarui Pengeluaran”; ketuk “Batal Edit” untuk membatalkan.

Bila gagal: “Nominal Belum Valid” — isi nominal lebih dari nol; “Tanggal Belum Valid” — gunakan format YYYY-MM-DD; “Deskripsi Diperlukan” — isi keterangan; “Gagal Menyimpan Pengeluaran” — periksa internet lalu ulangi.

<img src="pengeluaran.jpeg" alt="Halaman Pengeluaran" width="400">

### 4.12 Keuangan & Laporan

Tujuan: melihat pemasukan, pengeluaran, dan selisih operasional, serta menyimpan laporan sebagai PDF. Prasyarat: masuk sebagai Admin. Buka dari tab “Lainnya” → “Keuangan & Laporan”.

1. Layar “Keuangan & Laporan” tampil.  
2. Pada “Periode Laporan”, pilih “Hari ini”, “Minggu ini”, atau “Bulan ini”.  
3. Baca “Total pemasukan”, “Total pengeluaran”, serta “Ringkasan Keuangan”, “Status Transaksi” (Transaksi lunas, Belum lunas, Total transaksi), “Rincian Pemasukan”, dan “Rincian Pengeluaran”.  
4. Ketuk “Buka Detail Laporan”. Layar “Detail Laporan” tampil dengan “Total pemasukan”, “Total pengeluaran”, dan “Selisih operasional”.  
5. Ketuk “Unduh Laporan PDF”. Laporan “Laporan Keuangan Jamal Jepret” terbuka pada dialog cetak.  
6. Pada dialog cetak pilih “Save as PDF” atau “Simpan sebagai PDF”, lalu simpan ke perangkat.

Yang terlihat: pemasukan hanya dihitung dari transaksi berstatus pembayaran Lunas. Laporan ini adalah laporan operasional sederhana (belum mencakup neraca, pajak, atau rekonsiliasi bank).

Bila gagal: dialog “Gagal Membuka Laporan” — baca pesan di bawahnya, periksa internet, lalu coba lagi; “Tidak ada pemasukan lunas pada periode ini.” — tidak ada transaksi Lunas pada periode itu.

<img src="keuangan&laporan.jpeg" alt="Halaman Keuangan dan Laporan" width="400">

<img src="detaillaporan.jpeg" alt="Halaman Detail Laporan" width="400">

### 4.13 Prediksi (AI Forecasting)

Tujuan: melihat perkiraan pendapatan, jumlah transaksi, jam tersibuk, dan permintaan kategori sepeda untuk membantu perencanaan. Prasyarat: masuk sebagai Admin; koneksi internet; layanan forecasting di server sedang aktif.

1. Buka tab “Dashboard”. Gulir ke kartu “AI Forecasting”.  
2. Tunggu “Mengambil hasil prediksi AI...” selesai.  
3. Baca “Ringkasan Prediksi Bisnis”: “Estimasi Pendapatan” dan “Estimasi Transaksi”.  
4. Baca “Prediksi Pendapatan Harian” (“Estimasi harian” per tanggal).  
5. Baca “Prediksi Jam Penyewaan Tersibuk” (berlabel “Eksperimental”).  
6. Baca “Prediksi Permintaan Kategori Sepeda” (Mountain Bike dan Folding Bike, “Estimasi kebutuhan” dalam unit).  
7. Baca “Tentang hasil prediksi” di bagian bawah kartu.

Yang terlihat: hasil jam tersibuk dan kategori sepeda (model v4) masih eksperimental karena data historis terbatas — gunakan sebagai referensi perencanaan, bukan keputusan bisnis utama.

Bila gagal: “Forecasting belum dapat dimuat” — periksa internet lalu ketuk “Coba lagi” (server forecasting kadang perlu waktu untuk aktif); “Sesi Admin tidak ditemukan. Silakan login kembali.” — keluar lalu masuk kembali sebagai Admin; “Belum ada hasil forecasting.” — data belum cukup.

<img src="aiforecasting.jpeg" alt="Halaman AI Forecasting" width="400">

## 5\. Troubleshooting

Pola tiap item: gejala → penyebab → perbaikan.

* Data tidak muncul atau muncul “Gagal memuat ...” di layar mana pun → tidak ada koneksi internet atau server data tidak terjangkau → periksa internet, lalu ketuk “Coba Lagi” atau tarik ulang dengan membuka kembali layar.  
* Kamera tidak menyala di menu Scan → izin kamera belum diberikan → ketuk “Izinkan Kamera”, atau aktifkan izin Kamera untuk aplikasi di pengaturan HP.  
* “QR Code tidak dapat dibaca.” → QR rusak, terlalu jauh, atau bukan QR sepeda Jamal Jepret → dekatkan kamera ke QR pada stang atau rangka, lalu ketuk “Coba Lagi”.  
* Login gagal dengan “Email belum diverifikasi.” → tautan verifikasi email belum diklik → buka email dari sistem (periksa folder spam), klik tautan, lalu login lagi.  
* “Akses Ditolak — Role akun tidak dikenali.” → akun belum memiliki peran yang valid → hubungi administrator.  
* Lupa kata sandi → fitur reset belum tersedia di versi 1.0.0 → hubungi pengelola.  
* Riwayat Sewa kosong padahal sudah menyewa → nomor WhatsApp di profil berbeda dengan nomor yang dicatat Admin, sehingga transaksi dicatat tanpa akun → perbaiki nomor di “Edit Profil” dan minta Admin menggunakan nomor yang sama pada transaksi berikutnya.  
* Tombol “Konfirmasi Serah Terima” tidak aktif → pembayaran belum berstatus Lunas → ketuk “Tandai pembayaran Lunas” lebih dulu.  
* Sepeda tidak muncul saat membuat transaksi → hanya unit berstatus Tersedia yang bisa dipilih → periksa status di tab “Inventaris”, atau selesaikan pengembalian/perawatan unit itu terlebih dahulu.  
* Kartu “AI Forecasting” menampilkan “Forecasting belum dapat dimuat” → server forecasting belum aktif atau sesi habis → ketuk “Coba lagi”; bila tetap gagal, keluar dan login kembali sebagai Admin.  
* Foto unit gagal diunggah → format atau ukuran tidak sesuai → gunakan JPG, PNG, atau WEBP berukuran maksimal 5 MB.

## 6\. FAQ


**Apakah aplikasi membutuhkan koneksi internet?**

Ya. Katalog, status sepeda, transaksi, laporan, dan prediksi diambil dari server sehingga aplikasi membutuhkan koneksi internet.

**Apakah pengguna dapat memesan sepeda melalui aplikasi?**

Tidak. Penyewaan dilakukan secara langsung di pos rental (*walk-in*). Aplikasi digunakan untuk melihat informasi, memantau penyewaan, dan melakukan pencatatan oleh Admin.

**Apa fungsi QR Code pada sepeda?**

QR Code digunakan untuk melihat informasi dan status sepeda. Proses penyewaan, pembayaran, dan serah terima sepeda tetap dilakukan oleh Admin di pos rental.

**Apakah pengguna harus memiliki akun untuk melihat katalog?**

Tidak. Katalog dapat dilihat tanpa login. Akun hanya diperlukan untuk mengakses dashboard pengguna, riwayat penyewaan, dan profil.

**Mengapa transaksi tidak muncul di riwayat penyewaan?**

Transaksi hanya terhubung dengan akun pengguna apabila Admin memasukkan nomor WhatsApp yang sama dengan nomor pada profil akun. Jika nomor tidak cocok, transaksi tetap tercatat, tetapi tidak terhubung dengan akun pengguna.

**Apakah pembayaran QRIS diproses melalui aplikasi?**

Tidak. Pembayaran tunai maupun QRIS hanya dicatat secara manual oleh Admin. Aplikasi belum menggunakan *payment gateway*.

**Apakah denda kerusakan sepeda dihitung secara otomatis?**

Tidak. Proses pengembalian hanya mencatat kondisi sepeda. Jika sepeda mengalami kerusakan, unit akan otomatis masuk ke bagian Perawatan, tetapi nilai ganti rugi tidak dihitung secara otomatis.

**Apakah satu transaksi dapat dikembalikan sebagian?**

Tidak. Pengembalian diproses untuk seluruh sepeda dalam satu transaksi. Namun, kondisi sepeda dapat dipilih secara terpisah untuk setiap unit.

**Apakah alamat email akun dapat diubah?**

Tidak. Pengguna hanya dapat mengubah nama lengkap dan nomor WhatsApp melalui menu **Edit Profil**.

**Seberapa akurat hasil prediksi AI?**

Prediksi pendapatan dan transaksi menggunakan model v3 sebagai acuan utama. Sementara itu, prediksi jam tersibuk dan permintaan kategori menggunakan model v4 yang masih bersifat eksperimental karena jumlah data historis masih terbatas.


## 7\. Changelog

| Versi | Tanggal | Perubahan |
| :---- | :---- | :---- |
| 1.0.0 | 14 Desember | Rilis pertama: splash, beranda, katalog, detail unit, scan QR, registrasi dan login (email dan Google), dashboard dan riwayat pengguna, profil; admin: dashboard, inventaris, transaksi (pembayaran, serah terima, pengembalian), perawatan, pengeluaran, keuangan dan laporan PDF, serta AI Forecasting |
| 1.2.0 | 14 Desember | Rilis kedua:halaman publik |

Aturan: setiap build baru (naik versi) wajib memeriksa ulang panduan ini — langkah, screenshot, dan changelog diperbarui bersamaan dengan rilis.
