# FlipPlay — REST API & Frontend (Modul 6)

Aplikasi katalog media **FlipPlay** yang mengintegrasikan REST API **Laravel** (JWT Authentication, Role-Based Access Control, File Upload, CORS) dengan frontend **JavaScript murni (Vanilla JS)**.

## Teknologi yang Digunakan
- **Backend**: Laravel, PHP, SQLite/MySQL, JWT (`php-open-source-saver/jwt-auth`)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (`fetch`, `FormData`, `localStorage`)
- **Dokumentasi & Pengujian**: Markdown, Postman Collection

## Struktur Folder
```text
FlipPlay-Demo/
├── app/
│   ├── Http/
│   │   ├── Controllers/      # AuthController, MediaController, PenggunaController
│   │   ├── Middleware/       # CheckRole (role:creator)
│   │   ├── Requests/         # StoreMediaRequest, UpdateMediaRequest
│   │   └── Resources/        # MediaResource (mengembalikan thumbnail_url)
│   └── Models/               # User, Media, Pengguna
├── config/cors.php           # Konfigurasi CORS untuk frontend
├── database/
│   ├── migrations/           # Skema database termasuk kolom role
│   └── seeders/              # CreatorSeeder & DatabaseSeeder (akun demo)
├── frontend/
│   ├── config.js             # Base URL API terpusat
│   ├── api.js                # Wrapper apiFetch (Bearer token, FormData, 401 handler)
│   ├── auth.js               # Helper session, role guard, logout, XSS escaping
│   ├── styles.css            # Styling UI FlipPlay
│   ├── index.html            # Halaman utama (katalog konten)
│   ├── login.html            # Halaman login
│   ├── register.html         # Halaman register
│   └── creator.html          # Creator Studio (route guard role:creator)
├── postman/
│   └── FlipPlay-API.postman_collection.json
├── routes/api.php            # Definisi route REST API
├── API.md                    # Dokumentasi endpoint API lengkap
└── .env.example              # Template konfigurasi environment
```

## Cara Instalasi & Menjalankan Backend
1. Clone repository lalu masuk ke folder project:
   ```bash
   cd FlipPlay-Demo
   ```
2. Install dependency PHP:
   ```bash
   composer install
   ```
3. Salin `.env.example` menjadi `.env` (jika belum ada):
   ```bash
   cp .env.example .env
   ```
4. Generate application key dan JWT secret:
   ```bash
   php artisan key:generate
   php artisan jwt:secret
   ```
5. Jalankan migrasi dan seeder (membuat akun demo `creator` dan `user`):
   ```bash
   php artisan migrate --seed
   ```
6. Buat symbolic link storage untuk file thumbnail:
   ```bash
   php artisan storage:link
   ```
7. Jalankan server Laravel:
   ```bash
   php artisan serve
   ```
   API berjalan di `http://127.0.0.1:8000/api`.

## Cara Menjalankan Frontend
Pastikan `API_BASE_URL` pada `frontend/config.js` sesuai dengan alamat backend (`http://127.0.0.1:8000/api`).

Pilih salah satu cara berikut:
- **VS Code Live Server**: buka `frontend/index.html` lalu klik **Go Live** (biasanya di `http://127.0.0.1:5500/frontend/index.html`).
- **PHP Built-in Server**:
  ```bash
  php -S 127.0.0.1:5500 -t frontend
  ```
  Lalu buka `http://127.0.0.1:5500/index.html` di browser.

## Akun Demo
Setelah menjalankan `php artisan migrate --seed`:

| Role | Email | Password | Akses |
|------|-------|----------|-------|
| `creator` | `creator@flipplay.com` | `creator123` | Melihat katalog + akses penuh Creator Studio (tambah, edit, hapus, upload thumbnail) |
| `user` | `user@flipplay.com` | `user123` | Login & melihat katalog (menu Creator Studio disembunyikan dan halaman di-redirect) |

*(Kamu juga bisa mendaftarkan akun `user` baru melalui halaman `register.html`.)*

## Dokumentasi Endpoint API
Dokumentasi detail tersedia di [API.md](API.md). Ringkasan endpoint:

| Method | Endpoint | Auth | Role | Deskripsi |
|--------|----------|------|------|-----------|
| `POST` | `/api/auth/register` | Tidak | Publik | Mendaftarkan akun baru (default role `user`) |
| `POST` | `/api/auth/login` | Tidak | Publik | Login dan mengembalikan token JWT + data user |
| `GET` | `/api/auth/me` | Ya (Bearer) | Semua login | Menampilkan profil pengguna aktif |
| `POST` | `/api/auth/logout` | Ya (Bearer) | Semua login | Mengakhiri sesi dan meng-invalidate token JWT |
| `GET` | `/api/media` | Tidak | Publik | Menampilkan daftar konten FlipPlay (mendukung `?judul=`) |
| `GET` | `/api/media/{media}` | Tidak | Publik | Menampilkan detail satu konten FlipPlay |
| `POST` | `/api/media` | Ya (Bearer) | `creator` | Menambah konten baru (mendukung upload `thumbnail` via `FormData`) |
| `PATCH` / `PUT` | `/api/media/{media}` | Ya (Bearer) | `creator` | Mengubah konten (gunakan `POST` + `_method=PATCH` saat upload file) |
| `DELETE` | `/api/media/{media}` | Ya (Bearer) | `creator` | Menghapus konten |
| `GET` | `/api/pengguna/{pengguna}/koleksi` | Tidak | Publik | Menampilkan daftar koleksi media milik pengguna |
| `POST` | `/api/pengguna/{pengguna}/koleksi/{media}` | Tidak | Publik | Menambahkan media ke koleksi pengguna |
| `DELETE` | `/api/pengguna/{pengguna}/koleksi/{media}` | Tidak | Publik | Menghapus media dari koleksi pengguna |

## Pengujian dengan Postman
Import file `postman/FlipPlay-API.postman_collection.json` ke Postman. Collection sudah dilengkapi variabel `base_url` (`http://127.0.0.1:8000/api`) dan script otomatis untuk menyimpan `token` setelah request **Login**.
