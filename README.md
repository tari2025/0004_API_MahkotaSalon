## PROGRESS – Backend Development
Pengembangan backend MahkotaSalon difokuskan pada penyelesaian struktur backend, implementasi API, pengelolaan database, serta pemisahan logika aplikasi ke dalam beberapa layer.

### Week 1 - Inisialisasi Project

- **Inisialisasi Struktur Project** (`46ac9a9`):
  Membuat struktur awal project backend MahkotaSalon
  sebagai dasar pengembangan REST API.

- **Penambahan Dependencies Backend** (`e0345ee`):
  Menambahkan dependencies yang diperlukan untuk
  mendukung pengembangan backend.

### Week 2 - Instalasi Library

- **Instalasi Library** (`ae27c51`):
  Melakukan instalasi library dan package yang
  dibutuhkan dalam pengembangan backend MahkotaSalon.

### Week 3 - Konfigurasi Repository

- **Konfigurasi Gitignore** (`8bb4533`):
  Menambahkan konfigurasi .gitignore untuk mengatur
  file yang tidak perlu diunggah ke repository.

### Week 4 - Konfigurasi Backend dan Controller

- **Konfigurasi Environment** (`3a0ce61`):
  Menambahkan template konfigurasi environment
  untuk kebutuhan pengaturan backend.

- **Pembuatan README** (`706a985`):
  Menambahkan dokumentasi awal project backend.

- **Penyempurnaan README** (`78c09f7`):
  Merapikan format dokumentasi perkembangan
  project berdasarkan minggu.

- **Penambahan Config dan Controller** (`bbf63b9`):
  Menambahkan konfigurasi backend dan controller
  untuk menangani permintaan dari client.

### Week 5 - Pengembangan REST API

- **Authentication dan Validation Middleware** (`8d4b457`):
  Menambahkan middleware autentikasi dan validasi
  untuk mendukung keamanan dan pemeriksaan request.

- **Penambahan API Routes** (`a83d8ff`):
  Mengembangkan jalur endpoint REST API
  pada backend MahkotaSalon.

- **Penambahan Validation** (`d5f465f`):
  Menambahkan fungsi validasi untuk memastikan
  data masukan sesuai dengan ketentuan sistem.

- **Pembuatan Database Models** (`da23205`):
  Menambahkan model database untuk mendukung
  pengelolaan data aplikasi MahkotaSalon.

- **Pembuatan Service Layer** (`f08d478`):
  Menambahkan service layer untuk menangani
  logika bisnis aplikasi.

- **Konfigurasi Backend Server** (`bae97ff`):
  Mengonfigurasi server backend agar dapat
  menjalankan layanan REST API.

- **Pembaruan Dokumentasi Backend** (`dd54f0e`):
  Memperbarui README berdasarkan perkembangan
  implementasi backend.

### Week 6 - Implementasi, Pengujian, dan Penyempurnaan

- **Implementasi dan Pengujian Backend** (`e985b28`):
  Melakukan implementasi dan pengujian
  backend MahkotaSalon.

- **Perbaikan Kode Program** (`c46fee4`):
  Memperbaiki kode program backend.

- **Perbaikan Error** (`d7c95a8`):
  Melakukan revisi terhadap kode program
  yang mengalami kesalahan.

- **Pembersihan File Sementara** (`9eda3b7`):
  Menghapus file sementara yang tidak diperlukan
  dalam project backend.

- **Perbaikan Model dan Routes Pemesanan** (`ca04a42`):
  Menyempurnakan model dan routing pemesanan.

- **Perbaikan Keranjang Pesanan** (`dcea4b9`):
  Memperbaiki implementasi fitur keranjang pesanan.

- **Penyempurnaan Keranjang** (`c6378e0`):
  Melakukan revisi lanjutan pada fitur keranjang
  untuk mendukung proses pemesanan layanan.

- **Perbaikan Pemesanan** (`04dc8dd`):
  Menyempurnakan implementasi proses pemesanan
  pada backend MahkotaSalon.

### Struktur Backend

```text
src/
├── config/
│   └── database.js
├── controllers/
├── middlewares/
├── models/
├── routes/
├── services/
├── validations/
└── index.js

.env
.env.example
.gitignore
package.json
package-lock.json
server.js
README.md
```

### Hasil Pengembangan

- Membuat konfigurasi koneksi database.
- Mengimplementasikan authentication dan validation middleware.
- Membuat API routes untuk autentikasi, layanan, jadwal, keranjang, dan pemesanan.
- Membuat model untuk pengelolaan data.
- Memisahkan logika bisnis ke dalam service layer.
- Mengonfigurasi backend server.


