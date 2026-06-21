# Deploy ke cPanel

Panduan ini untuk cPanel yang punya fitur **Setup Node.js App**.

## Rekomendasi Mode

Untuk production di cPanel, ada dua pilihan:

1. **Polling**: paling mudah, tidak perlu set webhook. Cocok kalau Node app di cPanel bisa berjalan terus.
2. **Webhook**: lebih ideal untuk hosting dengan domain HTTPS stabil. Telegram akan mengirim pesan ke endpoint cPanel.

Mulai dari polling dulu kalau mau cepat jalan.

## File yang Di-upload

Upload semua file project kecuali:

- `node_modules/`
- `.env`
- `*.log`

File tersebut sudah diabaikan di `.gitignore`.

## Setup Node.js App di cPanel

1. Buka cPanel > **Setup Node.js App**.
2. Klik **Create Application**.
3. Isi:
   - **Node.js version**: 18 atau lebih baru.
   - **Application mode**: Production.
   - **Application root**: folder project, misalnya `bot-keuangan`.
   - **Application URL**: domain/subdomain yang dipakai.
   - **Application startup file**: `index.js`.
4. Klik **Create**.
5. Klik **Run NPM Install**.

## Environment Variables

Isi environment variable di halaman Node.js App cPanel:

```env
NODE_ENV=production
TELEGRAM_MODE=polling
TELEGRAM_BOT_TOKEN=token_dari_botfather
TELEGRAM_WEBHOOK_SECRET=secret_bebas
GOOGLE_SPREADSHEET_ID=id_spreadsheet
GOOGLE_APPS_SCRIPT_URL=url_web_app_apps_script
GOOGLE_APPS_SCRIPT_SECRET=secret_yang_sama_dengan_apps_script
```

Kalau sudah memakai Apps Script, `GOOGLE_CLIENT_EMAIL` dan `GOOGLE_PRIVATE_KEY` tidak wajib untuk runtime utama.

## Setup Google Apps Script

Pastikan Apps Script sudah di-deploy sebagai Web App:

- Execute as: `Me`
- Who has access: `Anyone`

Script Properties:

```text
GOOGLE_APPS_SCRIPT_SECRET = sama_dengan_GOOGLE_APPS_SCRIPT_SECRET_di_cPanel
DEFAULT_SPREADSHEET_ID = id_spreadsheet
```

Setelah deploy Apps Script, jalankan init spreadsheet dari terminal cPanel:

```bash
npm run spreadsheet:init:gas
```

## Mode Polling

Untuk polling, pastikan:

```env
TELEGRAM_MODE=polling
```

Lalu hapus webhook lama:

```bash
npm run webhook:delete
```

Restart aplikasi dari cPanel.

## Mode Webhook

Kalau ingin pakai webhook di cPanel:

```env
TELEGRAM_MODE=webhook
```

Set webhook ke URL HTTPS domain kamu:

```bash
npm run webhook:set -- https://domain-kamu.com/webhook/telegram
```

Restart aplikasi dari cPanel.

## Cek Jalan

Buka:

```text
https://domain-kamu.com/health
```

Harus muncul:

```json
{"status":"ok"}
```

Lalu kirim `/start` ke bot Telegram.
