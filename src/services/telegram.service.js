const axios = require('axios');
const logger = require('../utils/logger');

const TELEGRAM_API = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}`;

/**
 * Kirim pesan teks ke chat Telegram
 */
async function sendMessage(chatId, text, options = {}) {
  try {
    const response = await axios.post(`${TELEGRAM_API}/sendMessage`, {
      chat_id: chatId,
      text: text,
      parse_mode: options.parseMode || 'HTML',
      ...options,
    });
    return response.data;
  } catch (error) {
    logger.error(`Gagal mengirim pesan ke ${chatId}: ${error.message}`);
    throw error;
  }
}

async function getUpdates(params = {}) {
  try {
    const response = await axios.get(`${TELEGRAM_API}/getUpdates`, {
      params,
      timeout: 35000,
    });
    return response.data.result || [];
  } catch (error) {
    logger.error(`Gagal mengambil update Telegram: ${error.message}`);
    throw error;
  }
}

async function deleteWebhook() {
  try {
    const response = await axios.post(`${TELEGRAM_API}/deleteWebhook`, {
      drop_pending_updates: false,
    });
    return response.data;
  } catch (error) {
    logger.error(`Gagal menghapus webhook Telegram: ${error.message}`);
    throw error;
  }
}

module.exports = {
  sendMessage,
  getUpdates,
  deleteWebhook,
};
