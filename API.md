# Dokumentasi Endpoint API — FlipPlay

Base URL lokal: `http://127.0.0.1:8000/api`

Untuk endpoint yang membutuhkan autentikasi, sertakan header:
```http
Authorization: Bearer <token_jwt>
Accept: application/json
```

## Daftar Endpoint

| Method | Endpoint | Auth | Role | Deskripsi |
|--------|----------|------|------|-----------|
| `POST` | `/api/auth/register` | Tidak | Publik | Mendaftarkan akun baru (`name`, `email`, `password`). Role default `user`. |
| `POST` | `/api/auth/login` | Tidak | Publik | Login dengan `email` dan `password`, mengembalikan `token`, `access_token`, dan `user`. |
| `GET` | `/api/auth/me` | Ya (Bearer) | Semua login | Menampilkan profil pengguna yang sedang login. |
| `POST` | `/api/auth/logout` | Ya (Bearer) | Semua login | Logout dan meng-invalidate token JWT aktif. |
| `GET` | `/api/media` | Tidak | Publik | Menampilkan semua konten FlipPlay (opsional query `?judul=`). |
| `GET` | `/api/media/{media}` | Tidak | Publik | Menampilkan detail satu konten beserta relasi `penggunas`. |
| `POST` | `/api/media` | Ya (Bearer) | `creator` | Menambah konten baru (`judul`, `jenis`, `genre`, opsional `thumbnail` file). |
| `PATCH` / `PUT` | `/api/media/{media}` | Ya (Bearer) | `creator` | Mengubah konten. Untuk upload file, kirim `POST` dengan field `_method=PATCH` (`multipart/form-data`). |
| `DELETE` | `/api/media/{media}` | Ya (Bearer) | `creator` | Menghapus konten berdasarkan ID. |
| `GET` | `/api/pengguna/{pengguna}/koleksi` | Tidak | Publik | Menampilkan koleksi media milik pengguna. |
| `POST` | `/api/pengguna/{pengguna}/koleksi/{media}` | Tidak | Publik | Menambahkan media ke koleksi pengguna. |
| `DELETE` | `/api/pengguna/{pengguna}/koleksi/{media}` | Tidak | Publik | Menghapus media dari koleksi pengguna. |

## Contoh Status Response
- `200 OK` / `201 Created`: Request berhasil.
- `401 Unauthorized`: Token tidak dikirim, tidak valid, atau sudah kedaluwarsa.
- `403 Forbidden`: Token valid tetapi role pengguna bukan `creator`.
- `404 Not Found`: Data media/pengguna tidak ditemukan.
- `422 Unprocessable Entity`: Validasi gagal, detail pesan dikembalikan pada properti `errors` per field.
