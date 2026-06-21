const { handleMessage } = require('../handlers/command.handler');
const telegramService = require('./telegram.service');
const logger = require('../utils/logger');

let isRunning = false;
let offset = 0;

async function startPolling() {
  if (isRunning) return;

  isRunning = true;
  await telegramService.deleteWebhook();
  logger.info('Telegram webhook dinonaktifkan, long polling dimulai');

  while (isRunning) {
    try {
      const updates = await telegramService.getUpdates({
        offset,
        timeout: 30,
        allowed_updates: JSON.stringify(['message']),
      });

      for (const update of updates) {
        offset = update.update_id + 1;

        if (update.message) {
          handleMessage(update.message).catch((error) => {
            logger.error(`Error processing polling message: ${error.message}`);
          });
        }
      }
    } catch (error) {
      if (error.response?.status === 409) {
        logger.error('Polling dihentikan: ada proses lain yang sedang memakai getUpdates untuk bot ini');
        isRunning = false;
        break;
      }

      logger.error(`Polling error: ${error.message}`);
      await delay(3000);
    }
  }
}

function stopPolling() {
  isRunning = false;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = {
  startPolling,
  stopPolling,
};
