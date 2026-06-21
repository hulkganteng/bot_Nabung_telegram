/**
 * Hapus webhook Telegram agar bot bisa berjalan dengan long polling.
 * Jalankan: npm run webhook:delete
 */

require('dotenv').config();
const axios = require('axios');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!BOT_TOKEN) {
  console.error('TELEGRAM_BOT_TOKEN belum diisi');
  process.exit(1);
}

async function deleteWebhook() {
  try {
    const response = await axios.post(
      `https://api.telegram.org/bot${BOT_TOKEN}/deleteWebhook`,
      { drop_pending_updates: false }
    );

    if (response.data.ok) {
      console.log('Webhook Telegram berhasil dihapus. Bot siap long polling.');
    } else {
      console.error('Gagal menghapus webhook:', response.data.description);
      process.exit(1);
    }
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

deleteWebhook();
