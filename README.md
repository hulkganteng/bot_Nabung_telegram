# Bot Keuangan Telegram

Bot Telegram untuk mencatat keuangan pribadi dengan Google Spreadsheet sebagai database.

## Fitur

- ✅ Mencatat pemasukan (`/in`)
- ✅ Mencatat pengeluaran (`/out`)
- ✅ Kategori otomatis berdasarkan keyword
- ✅ Ringkasan harian, mingguan, bulanan (`/summary`)
- ✅ Daftar transaksi terakhir (`/list`)
- ✅ Hapus transaksi (`/delete`)
- ✅ Format nominal fleksibel (25000, 25k, 1.5jt)

## Setup

### 1. Persiapan

#### Telegram Bot
1. Buka [@BotFather](https://t.me/BotFather) di Telegram
2. Kirim `/newbot` dan ikuti instruksi
3. Simpan token bot yang diberikan

#### Google Spreadsheet
1. Buat spreadsheet baru di Google Sheets
2. Buat 3 sheet: `Transactions`, `Users`, `Categories`
3. Catat Spreadsheet ID (dari URL: `https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit`)

#### Google Service Account
1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih yang sudah ada
3. Aktifkan **Google Sheets API**
4. Buat Service Account di menu **IAM & Admin > Service Accounts**
5. Buat key (JSON) untuk Service Account
6. Share spreadsheet ke email Service Account (dengan akses Editor)

### 2. Instalasi

```bash
cd "bot keuangan"
npm install
```

### 3. Konfigurasi

Salin `.env.example` ke `.env` dan isi:

```bash
copy .env.example .env
```

Isi variabel:
- `TELEGRAM_BOT_TOKEN` — Token dari BotFather
- `TELEGRAM_WEBHOOK_SECRET` — Secret untuk validasi webhook (buat sendiri, string acak)
- `GOOGLE_SPREADSHEET_ID` — ID spreadsheet
- `GOOGLE_APPS_SCRIPT_URL` - URL Web App dari Google Apps Script
- `GOOGLE_APPS_SCRIPT_SECRET` - Secret Apps Script (buat sendiri, sama dengan Script Property)
- `GOOGLE_CLIENT_EMAIL` — Email Service Account (opsional fallback jika tidak memakai Apps Script)
- `GOOGLE_PRIVATE_KEY` — Private key dari JSON credential (opsional fallback jika tidak memakai Apps Script)

### 3A. Setup Google Apps Script

Backend Express sekarang bisa membaca dan menulis Spreadsheet lewat Google Apps Script.

1. Buka Google Apps Script dan buat project baru.
2. Salin isi `apps-script/Code.gs` ke file `Code.gs` di Apps Script.
3. Buka Project Settings > Script Properties, lalu isi:
   - `GOOGLE_APPS_SCRIPT_SECRET` = string acak, harus sama dengan `.env` Express.
   - `DEFAULT_SPREADSHEET_ID` = ID spreadsheet kamu (opsional kalau `.env` Express sudah mengirim `GOOGLE_SPREADSHEET_ID`).
4. Klik Deploy > New deployment > Web app.
5. Pilih Execute as: `Me`, dan Who has access: `Anyone`.
6. Salin Web app URL ke `.env`:

```bash
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/....../exec
GOOGLE_APPS_SCRIPT_SECRET=secret_yang_sama
```

Alur data:

```text
Telegram -> Express webhook -> Google Apps Script -> Google Spreadsheet
```

### 4. Inisialisasi Spreadsheet

Jika memakai Google Apps Script:

```bash
npm run spreadsheet:init:gas
```

Jika masih memakai fallback Google Sheets API langsung:

```bash
node scripts/init-spreadsheet.js
```

### 5. Jalankan Server

```bash
npm start
```

Untuk development:
```bash
npm run dev
```

### 6. Set Webhook

Server harus dapat diakses publik melalui HTTPS. Gunakan ngrok untuk testing lokal atau deploy ke cloud.

```bash
npm run webhook:set -- https://yourdomain.com/webhook/telegram
```

## Struktur Project

```
bot keuangan/
├── index.js                     # Entry point
├── src/
│   ├── controllers/
│   │   └── webhook.controller.js
│   ├── handlers/
│   │   ├── command.handler.js   # Router command
│   │   ├── start.handler.js     # /start
│   │   ├── help.handler.js      # /help
│   │   ├── transaction.handler.js # /in dan /out
│   │   ├── summary.handler.js   # /summary
│   │   ├── list.handler.js      # /list
│   │   └── delete.handler.js    # /delete
│   ├── services/
│   │   ├── telegram.service.js  # Kirim pesan ke Telegram API
│   │   ├── sheets.service.js    # Google Sheets CRUD
│   │   ├── user.service.js      # Manajemen user
│   │   ├── category.service.js  # Auto-kategori
│   │   └── transaction.service.js # Logika transaksi
│   └── utils/
│       ├── logger.js            # Winston logger
│       ├── formatter.js         # Format nominal, tanggal
│       └── transaction-id.js    # Generator ID transaksi
├── scripts/
│   ├── set-webhook.js           # Set Telegram webhook
│   └── init-spreadsheet.js      # Inisialisasi header spreadsheet
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Command Bot

| Command | Fungsi | Contoh |
|---------|--------|--------|
| `/start` | Memulai bot | `/start` |
| `/help` | Panduan penggunaan | `/help` |
| `/out` | Catat pengeluaran | `/out 25000 makan siang` |
| `/in` | Catat pemasukan | `/in 1000000 gaji` |
| `/summary` | Ringkasan keuangan | `/summary month` |
| `/list` | Transaksi terakhir | `/list 10` |
| `/delete` | Hapus transaksi | `/delete TRX-20260620-131914-4821` |

## Deploy

Opsi deploy yang disarankan:
- [Railway](https://railway.app/)
- [Render](https://render.com/)
- [Fly.io](https://fly.io/)
- VPS dengan Nginx reverse proxy

Pastikan server memiliki HTTPS untuk webhook Telegram.
# bot_Nabung_telegram
