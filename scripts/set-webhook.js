/**
 * Script untuk mengatur webhook Telegram Bot
 * Jalankan: npm run webhook:set
 *
 * Sebelum menjalankan, pastikan:
 * 1. File .env sudah terisi
 * 2. Server sudah di-deploy dan bisa diakses publik (HTTPS)
 */

require('dotenv').config();
const axios = require('axios');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const WEBHOOK_SECRET = process.env.TELEGRAM_WEBHOOK_SECRET;

// Ganti dengan URL publik server Anda
const WEBHOOK_URL = process.argv[2];

if (!WEBHOOK_URL) {
  console.error('❌ Gunakan: node scripts/set-webhook.js <URL_SERVER>');
  console.error('   Contoh: node scripts/set-webhook.js https://yourdomain.com/webhook/telegram');
  process.exit(1);
}

if (!BOT_TOKEN) {
  console.error('❌ TELEGRAM_BOT_TOKEN belum diisi di file .env');
  process.exit(1);
}

async function setWebhook() {
  try {
    const params = {
      url: WEBHOOK_URL,
    };

    if (WEBHOOK_SECRET) {
      params.secret_token = WEBHOOK_SECRET;
    }

    const response = await axios.post(
      `https://api.telegram.org/bot${BOT_TOKEN}/setWebhook`,
      params
    );

    if (response.data.ok) {
      console.log('✅ Webhook berhasil diatur!');
      console.log(`   URL: ${WEBHOOK_URL}`);
    } else {
      console.error('❌ Gagal mengatur webhook:', response.data.description);
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

setWebhook();
