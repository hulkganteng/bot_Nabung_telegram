const { handleMessage } = require('../handlers/command.handler');
const logger = require('../utils/logger');

/**
 * Handle update dari Telegram webhook
 */
async function handleUpdate(req, res) {
  try {
    const update = req.body;

    // Validasi webhook secret (opsional, untuk keamanan tambahan)
    const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
    if (webhookSecret && req.headers['x-telegram-bot-api-secret-token'] !== webhookSecret) {
      logger.warn('Webhook request dengan secret token tidak valid');
      return res.status(401).json({ ok: false });
    }

    // Proses message
    if (update.message) {
      // Jangan await agar response cepat ke Telegram
      handleMessage(update.message).catch((error) => {
        logger.error(`Error processing message: ${error.message}`);
      });
    }

    // Selalu response 200 OK ke Telegram
    res.json({ ok: true });
  } catch (error) {
    logger.error(`Webhook error: ${error.message}`);
    res.json({ ok: true }); // Tetap 200 agar Telegram tidak retry terus
  }
}

module.exports = { handleUpdate };
