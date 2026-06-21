# PRD Aplikasi Pencatatan Uang Pribadi

## Ringkasan Produk

Aplikasi ini adalah sistem pencatatan keuangan pribadi berbasis **Bot Telegram**, **Google Spreadsheet**, dan **Express.js**. Pengguna dapat mencatat pemasukan, pengeluaran, melihat ringkasan saldo, dan memantau kebiasaan finansial langsung dari Telegram. Google Spreadsheet digunakan sebagai database sederhana yang mudah diakses, sementara Express.js berperan sebagai backend webhook dan pengolah logika aplikasi.

## Tujuan Produk

- Memudahkan pengguna mencatat transaksi keuangan harian tanpa membuka aplikasi khusus.
- Menyediakan sistem pencatatan ringan, murah, dan cepat dibuat.
- Menggunakan Google Spreadsheet sebagai penyimpanan data yang transparan dan mudah diekspor.
- Memberikan ringkasan keuangan otomatis melalui perintah Telegram.
- Membantu pengguna memahami pola pengeluaran pribadi.

## Latar Belakang

Banyak orang gagal mencatat keuangan karena prosesnya terlalu ribet, membutuhkan aplikasi terpisah, atau harus mengisi banyak form. Telegram adalah aplikasi yang sering digunakan sehari-hari, sehingga pencatatan melalui chat bot dapat mengurangi friksi.

Dengan kombinasi Telegram Bot, Google Spreadsheet, dan Express.js, produk ini dapat dibuat sebagai MVP yang sederhana namun tetap berguna untuk kebutuhan pencatatan uang pribadi.

## Target Pengguna

### Pengguna Utama

- Individu yang ingin mencatat pemasukan dan pengeluaran pribadi.
- Freelancer atau pekerja informal yang ingin memantau arus kas sederhana.
- Mahasiswa atau karyawan yang ingin mengontrol pengeluaran harian.
- Pengguna yang sudah familiar dengan Telegram dan Google Spreadsheet.

### Persona

**Nama:** Raka  
**Usia:** 24 tahun  
**Pekerjaan:** Freelancer  
**Masalah utama:** Sering lupa mencatat pengeluaran kecil, sulit tahu total pengeluaran bulanan.  
**Kebutuhan:** Bisa mencatat transaksi cepat lewat chat dan melihat rekap kapan saja.

## Masalah yang Ingin Diselesaikan

- Pencatatan keuangan manual terlalu merepotkan.
- Pengguna sering lupa mencatat transaksi kecil.
- Aplikasi keuangan pribadi kadang terlalu kompleks.
- Data keuangan sulit diekspor atau dimodifikasi.
- Pengguna butuh ringkasan cepat tanpa membuka spreadsheet secara manual.

## Solusi

Membuat bot Telegram yang dapat menerima input transaksi dalam format sederhana, memproses data melalui backend Express.js, lalu menyimpan transaksi ke Google Spreadsheet. Bot juga dapat mengambil data dari spreadsheet untuk menampilkan ringkasan keuangan.

## Ruang Lingkup MVP

### Termasuk dalam MVP

- Registrasi pengguna berdasarkan Telegram user ID.
- Pencatatan pemasukan.
- Pencatatan pengeluaran.
- Kategori transaksi.
- Catatan/deskripsi transaksi.
- Tanggal transaksi otomatis.
- Ringkasan harian, mingguan, dan bulanan.
- Daftar transaksi terakhir.
- Integrasi Google Spreadsheet.
- Validasi format input dasar.
- Bantuan penggunaan melalui command `/help`.

### Tidak Termasuk dalam MVP

- Multi-currency.
- OCR struk belanja.
- Budgeting otomatis berbasis AI.
- Integrasi bank/e-wallet.
- Grafik visual kompleks.
- Multi-user group finance.
- Mobile app terpisah.
- Login berbasis OAuth untuk pengguna akhir.

## Platform dan Teknologi

### Telegram Bot

Digunakan sebagai antarmuka utama pengguna.

Fungsi utama:

- Menerima command.
- Menerima input transaksi.
- Mengirim ringkasan.
- Memberikan pesan error dan panduan.

### Express.js

Digunakan sebagai backend server.

Fungsi utama:

- Menerima webhook dari Telegram.
- Memproses command dan pesan.
- Melakukan validasi input.
- Menghubungkan bot dengan Google Sheets API.
- Menyimpan dan membaca data transaksi.
- Mengelola konfigurasi environment.

### Google Spreadsheet

Digunakan sebagai database sederhana.

Fungsi utama:

- Menyimpan data transaksi.
- Menyimpan data kategori.
- Menyimpan konfigurasi pengguna jika dibutuhkan.
- Memudahkan pengguna melihat dan mengedit data manual.

## User Journey

### 1. Pengguna Memulai Bot

1. Pengguna membuka bot Telegram.
2. Pengguna mengetik `/start`.
3. Bot mengirim pesan sambutan dan contoh penggunaan.
4. Sistem menyimpan Telegram user ID jika belum terdaftar.

### 2. Pengguna Mencatat Pengeluaran

1. Pengguna mengetik:

```text
/out 25000 makan siang
```

2. Bot membaca nominal dan deskripsi.
3. Backend menyimpan transaksi ke Google Spreadsheet.
4. Bot mengirim konfirmasi:

```text
✅ Pengeluaran Rp25.000 berhasil dicatat.
Kategori: Makan
Catatan: makan siang
```

### 3. Pengguna Mencatat Pemasukan

1. Pengguna mengetik:

```text
/in 1500000 gaji freelance
```

2. Bot menyimpan transaksi sebagai pemasukan.
3. Bot mengirim konfirmasi.

### 4. Pengguna Melihat Ringkasan

1. Pengguna mengetik:

```text
/summary month
```

2. Backend mengambil data bulan berjalan dari spreadsheet.
3. Bot menampilkan total pemasukan, pengeluaran, dan saldo.

## Fitur Produk

## 1. Start dan Onboarding

### Deskripsi

Command `/start` digunakan untuk memulai interaksi dengan bot.

### Acceptance Criteria

- Jika pengguna baru mengetik `/start`, sistem menyimpan Telegram user ID.
- Bot menampilkan pesan sambutan.
- Bot memberikan contoh command utama.
- Jika pengguna lama mengetik `/start`, bot tetap menampilkan panduan tanpa membuat duplikasi data pengguna.

### Contoh Pesan

```text
Halo! Saya bot pencatat uang pribadi kamu.

Contoh penggunaan:
/out 25000 makan siang
/in 1000000 gaji
/summary month
/list
/help
```

## 2. Mencatat Pengeluaran

### Deskripsi

Pengguna dapat mencatat pengeluaran melalui command `/out`.

### Format Input

```text
/out [nominal] [deskripsi]
```

### Contoh

```text
/out 35000 kopi dan roti
```

### Data yang Disimpan

- Transaction ID
- Telegram User ID
- Tanggal
- Tipe: expense
- Nominal
- Kategori
- Deskripsi
- Created At

### Acceptance Criteria

- Sistem menerima nominal angka.
- Sistem menolak nominal kosong atau tidak valid.
- Sistem menyimpan transaksi ke Google Spreadsheet.
- Bot mengirim pesan sukses setelah data tersimpan.
- Bot mengirim pesan error jika format salah.

## 3. Mencatat Pemasukan

### Deskripsi

Pengguna dapat mencatat pemasukan melalui command `/in`.

### Format Input

```text
/in [nominal] [deskripsi]
```

### Contoh

```text
/in 500000 bonus project
```

### Acceptance Criteria

- Sistem menyimpan transaksi sebagai income.
- Sistem menerima deskripsi opsional.
- Sistem mengirim konfirmasi sukses.
- Sistem menolak input tanpa nominal.

## 4. Kategori Transaksi

### Deskripsi

Sistem dapat menentukan kategori transaksi.

### Versi MVP

Kategori dapat ditentukan secara sederhana dengan keyword matching.

Contoh:

- `makan`, `kopi`, `resto` → Food
- `grab`, `gojek`, `bensin` → Transport
- `netflix`, `spotify` → Subscription
- `gaji`, `bonus`, `fee` → Income

### Acceptance Criteria

- Jika keyword cocok, kategori otomatis terisi.
- Jika tidak cocok, kategori menjadi `Uncategorized`.
- Kategori tetap dapat diedit manual di Google Spreadsheet.

## 5. Ringkasan Keuangan

### Deskripsi

Pengguna dapat melihat ringkasan transaksi berdasarkan periode.

### Command

```text
/summary today
/summary week
/summary month
```

### Output

```text
📊 Ringkasan Bulan Ini

Pemasukan: Rp5.000.000
Pengeluaran: Rp2.350.000
Saldo: Rp2.650.000

Top kategori pengeluaran:
1. Food — Rp850.000
2. Transport — Rp400.000
3. Subscription — Rp150.000
```

### Acceptance Criteria

- Sistem dapat menghitung total pemasukan.
- Sistem dapat menghitung total pengeluaran.
- Sistem dapat menghitung saldo.
- Sistem dapat menampilkan top kategori pengeluaran.
- Jika tidak ada transaksi, bot menampilkan pesan data kosong.

## 6. Daftar Transaksi Terakhir

### Deskripsi

Pengguna dapat melihat transaksi terakhir.

### Command

```text
/list
/list 10
```

### Acceptance Criteria

- Default menampilkan 5 transaksi terakhir.
- Jika pengguna menulis angka, sistem menampilkan jumlah sesuai input.
- Maksimal transaksi yang ditampilkan adalah 20.
- Data diurutkan dari transaksi terbaru.

## 7. Hapus Transaksi

### Deskripsi

Pengguna dapat menghapus transaksi berdasarkan Transaction ID.

### Command

```text
/delete [transaction_id]
```

### Contoh

```text
/delete TRX-20260620-0001
```

### Acceptance Criteria

- Sistem mencari transaksi berdasarkan ID.
- Sistem hanya menghapus transaksi milik Telegram user ID terkait.
- Jika ditemukan, transaksi dihapus atau ditandai sebagai deleted.
- Bot mengirim konfirmasi.
- Jika tidak ditemukan, bot menampilkan pesan error.

## 8. Bantuan

### Deskripsi

Command `/help` menampilkan daftar command dan contoh penggunaan.

### Acceptance Criteria

- Bot menampilkan semua command utama.
- Bot memberikan contoh input yang benar.
- Bot menjelaskan format nominal.

## Struktur Google Spreadsheet

### Sheet: Transactions

| Kolom | Tipe | Deskripsi |
|---|---|---|
| transaction_id | Text | ID unik transaksi |
| telegram_user_id | Text | ID pengguna Telegram |
| date | Date | Tanggal transaksi |
| type | Text | income atau expense |
| amount | Number | Nominal transaksi |
| category | Text | Kategori transaksi |
| description | Text | Catatan transaksi |
| created_at | DateTime | Waktu data dibuat |
| deleted_at | DateTime | Diisi jika transaksi dihapus |

### Sheet: Users

| Kolom | Tipe | Deskripsi |
|---|---|---|
| telegram_user_id | Text | ID pengguna Telegram |
| username | Text | Username Telegram |
| first_name | Text | Nama depan Telegram |
| created_at | DateTime | Waktu registrasi pertama |

### Sheet: Categories

| Kolom | Tipe | Deskripsi |
|---|---|---|
| category_name | Text | Nama kategori |
| keywords | Text | Keyword dipisahkan koma |
| type | Text | income, expense, atau both |

## Command Telegram

| Command | Fungsi | Contoh |
|---|---|---|
| `/start` | Memulai bot | `/start` |
| `/help` | Melihat bantuan | `/help` |
| `/out` | Mencatat pengeluaran | `/out 25000 makan siang` |
| `/in` | Mencatat pemasukan | `/in 1000000 gaji` |
| `/summary` | Melihat ringkasan | `/summary month` |
| `/list` | Melihat transaksi terakhir | `/list 10` |
| `/delete` | Menghapus transaksi | `/delete TRX-20260620-0001` |

## Kebutuhan Fungsional

### FR-001: Registrasi Pengguna

Sistem harus dapat menyimpan data pengguna Telegram ketika pengguna pertama kali menjalankan `/start`.

### FR-002: Input Pengeluaran

Sistem harus dapat menerima, memvalidasi, dan menyimpan pengeluaran.

### FR-003: Input Pemasukan

Sistem harus dapat menerima, memvalidasi, dan menyimpan pemasukan.

### FR-004: Auto Kategori

Sistem harus dapat menentukan kategori berdasarkan keyword sederhana.

### FR-005: Ringkasan Periode

Sistem harus dapat menampilkan ringkasan berdasarkan hari, minggu, dan bulan.

### FR-006: List Transaksi

Sistem harus dapat menampilkan transaksi terakhir pengguna.

### FR-007: Hapus Transaksi

Sistem harus dapat menghapus atau menandai transaksi sebagai terhapus.

### FR-008: Error Handling

Sistem harus memberikan pesan error yang mudah dipahami ketika input salah atau layanan gagal.

## Kebutuhan Non-Fungsional

### NFR-001: Keamanan

- Token Telegram Bot harus disimpan di environment variable.
- Credential Google Service Account harus disimpan secara aman.
- Spreadsheet ID tidak boleh hardcoded di kode publik.
- Setiap transaksi harus dikaitkan dengan Telegram user ID.

### NFR-002: Performa

- Bot harus merespons dalam waktu maksimal 3 detik untuk command sederhana.
- Operasi baca/tulis ke Google Sheets harus dioptimalkan.
- Untuk data besar, sistem dapat menggunakan cache ringan.

### NFR-003: Reliabilitas

- Jika Google Sheets API gagal, bot harus mengirim pesan error.
- Sistem harus mencatat log error backend.
- Webhook harus dapat menerima request Telegram secara stabil.

### NFR-004: Skalabilitas

- MVP ditargetkan untuk penggunaan pribadi atau pengguna kecil.
- Jika pengguna meningkat, database dapat dimigrasikan ke PostgreSQL.
- Struktur service harus dibuat modular agar mudah dikembangkan.

## Arsitektur Sistem

```mermaid
flowchart TD
    A["User Telegram"] --> B["Telegram Bot"]
    B --> C["Webhook Express.js"]
    C --> D["Command Handler"]
    D --> E["Transaction Service"]
    E --> F["Google Sheets API"]
    F --> G["Google Spreadsheet"]
    D --> H["Summary Service"]
    H --> F
    C --> I["Logger"]
```

## Komponen Backend

### 1. Webhook Controller

Bertanggung jawab menerima update dari Telegram.

Tugas:

- Menerima request POST dari Telegram.
- Mengambil message text.
- Mengidentifikasi command.
- Mengirim data ke command handler.

### 2. Command Handler

Bertanggung jawab menentukan aksi berdasarkan command.

Command yang ditangani:

- `/start`
- `/help`
- `/in`
- `/out`
- `/summary`
- `/list`
- `/delete`

### 3. Transaction Service

Bertanggung jawab mengelola transaksi.

Fungsi:

- Membuat transaksi.
- Menghapus transaksi.
- Mengambil transaksi terakhir.
- Menghitung total transaksi.

### 4. Category Service

Bertanggung jawab menentukan kategori berdasarkan keyword.

### 5. Google Sheets Service

Bertanggung jawab membaca dan menulis data ke spreadsheet.

Fungsi:

- Append row.
- Read rows.
- Update row.
- Find row by transaction ID.

### 6. Telegram Service

Bertanggung jawab mengirim pesan ke Telegram API.

## Environment Variables

```env
PORT=3000
TELEGRAM_BOT_TOKEN=
TELEGRAM_WEBHOOK_SECRET=
GOOGLE_SPREADSHEET_ID=
GOOGLE_CLIENT_EMAIL=
GOOGLE_PRIVATE_KEY=
NODE_ENV=development
```

## API Internal Backend

### POST /webhook/telegram

#### Deskripsi

Endpoint untuk menerima webhook dari Telegram.

#### Request

Payload mengikuti format update Telegram.

#### Response

```json
{
  "ok": true
}
```

### GET /health

#### Deskripsi

Endpoint untuk memeriksa status server.

#### Response

```json
{
  "status": "ok"
}
```

## Format Transaction ID

Format yang disarankan:

```text
TRX-YYYYMMDD-HHmmss-RANDOM
```

Contoh:

```text
TRX-20260620-131914-4821
```

## Validasi Input

### Nominal

Valid:

```text
/out 25000 makan
/out 25.000 makan
/out 25k makan
```

Tidak valid:

```text
/out makan
/out -25000 makan
/out 0 makan
```

### Deskripsi

- Opsional untuk pemasukan.
- Direkomendasikan untuk pengeluaran.
- Jika kosong, isi dengan `Tanpa deskripsi`.

## Pesan Error

| Kondisi | Pesan |
|---|---|
| Nominal kosong | Nominal belum diisi. Contoh: `/out 25000 makan siang` |
| Nominal tidak valid | Nominal tidak valid. Gunakan angka seperti `25000` atau `25k`. |
| Periode summary salah | Periode tidak dikenal. Gunakan `today`, `week`, atau `month`. |
| Google Sheets gagal | Maaf, data belum bisa disimpan. Coba lagi sebentar lagi. |
| Transaksi tidak ditemukan | Transaksi tidak ditemukan. |

## Metrik Keberhasilan

- Pengguna dapat mencatat transaksi dalam kurang dari 10 detik.
- Minimal 95% command valid berhasil diproses.
- Pengguna dapat melihat ringkasan bulanan dengan akurat.
- Tidak ada transaksi pengguna lain yang tampil pada ringkasan pribadi.
- Sistem dapat berjalan stabil untuk minimal 1.000 transaksi di Google Spreadsheet.

## Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Google Sheets lambat | Bot lambat merespons | Batasi query, gunakan cache, optimalkan range |
| Format input pengguna beragam | Banyak error input | Buat parser nominal fleksibel dan pesan bantuan jelas |
| Credential bocor | Data bisa diakses pihak lain | Gunakan environment variable dan jangan commit credential |
| Spreadsheet terlalu besar | Performa turun | Arsipkan data lama atau migrasi ke database |

## Milestone Pengembangan

### Milestone 1: Setup Dasar

- Buat Telegram Bot melalui BotFather.
- Setup Express.js project.
- Setup endpoint `/health`.
- Setup webhook Telegram.

### Milestone 2: Integrasi Google Spreadsheet

- Buat Google Spreadsheet.
- Buat Google Service Account.
- Hubungkan backend ke Google Sheets API.
- Implementasi append row.

### Milestone 3: Command Utama

- Implementasi `/start`.
- Implementasi `/help`.
- Implementasi `/in`.
- Implementasi `/out`.

### Milestone 4: Ringkasan dan List

- Implementasi `/summary today`.
- Implementasi `/summary week`.
- Implementasi `/summary month`.
- Implementasi `/list`.

### Milestone 5: Delete dan Finalisasi MVP

- Implementasi `/delete`.
- Tambahkan error handling.
- Tambahkan logging.
- Uji end-to-end.
- Deploy server.

## Estimasi Timeline

| Tahap | Durasi | Output |
|---|---|---|
| Planning dan setup | 1 hari | Repo, bot, spreadsheet |
| Integrasi Telegram | 1 hari | Webhook aktif |
| Integrasi Google Sheets | 1 hari | Read/write spreadsheet |
| Command transaksi | 2 hari | `/in` dan `/out` berjalan |
| Summary dan list | 2 hari | Rekap dan list transaksi |
| Testing dan deployment | 1–2 hari | MVP siap digunakan |

## Open Questions

- Apakah aplikasi hanya untuk satu pengguna atau banyak pengguna?
- Apakah setiap pengguna memakai spreadsheet sendiri atau satu spreadsheet bersama?
- Apakah kategori harus bisa dibuat dari Telegram?
- Apakah ringkasan perlu dikirim otomatis harian/mingguan?
- Apakah transaksi perlu mendukung lampiran foto struk?
- Apakah deploy akan menggunakan Railway, Render, VPS, atau server pribadi?

## Kriteria MVP Selesai

- Bot dapat menerima `/start` dan `/help`.
- Bot dapat mencatat pemasukan dan pengeluaran.
- Data tersimpan rapi di Google Spreadsheet.
- Bot dapat menampilkan ringkasan bulanan.
- Bot dapat menampilkan transaksi terakhir.
- Bot dapat menghapus transaksi.
- Error input ditangani dengan pesan yang jelas.
- Credential tersimpan aman di environment variable.
- Sistem sudah diuji end-to-end dari Telegram hingga Google Spreadsheet.
