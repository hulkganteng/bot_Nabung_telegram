require('dotenv').config();

const express = require('express');
const logger = require('./src/utils/logger');
const webhookController = require('./src/controllers/webhook.controller');
const pollingService = require('./src/services/polling.service');

const app = express();
const PORT = process.env.PORT || 3000;
const TELEGRAM_MODE = process.env.TELEGRAM_MODE || 'polling';

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.set('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send('Bot Keuangan Telegram aktif');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/webhook/telegram', webhookController.handleUpdate);

// Start server
const server = app.listen(PORT, () => {
  logger.info(`Server berjalan di port ${PORT}`);

  if (TELEGRAM_MODE === 'polling') {
    pollingService.startPolling().catch((error) => {
      logger.error(`Gagal menjalankan long polling: ${error.message}`);
    });
  } else {
    logger.info('Telegram mode webhook aktif');
  }
});

function shutdown(signal) {
  logger.info(`Menerima ${signal}, server dihentikan`);
  pollingService.stopPolling();
  server.close(() => {
    process.exit(0);
  });
}

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
process.once('SIGUSR2', () => shutdown('SIGUSR2'));
