const { handleStart } = require('./start.handler');
const { handleHelp } = require('./help.handler');
const { handleOut, handleIn } = require('./transaction.handler');
const { handleSummary } = require('./summary.handler');
const { handleList } = require('./list.handler');
const { handleDelete } = require('./delete.handler');
const telegramService = require('../services/telegram.service');
const logger = require('../utils/logger');

/**
 * Parse command dan arguments dari message text
 */
function parseCommand(text) {
  if (!text || !text.startsWith('/')) return null;

  const parts = text.trim().split(/\s+/);
  const command = parts[0].toLowerCase().split('@')[0]; // Handle @botname
  const args = parts.slice(1);

  return { command, args };
}

/**
 * Route command ke handler yang sesuai
 */
async function handleMessage(message) {
  if (!message || !message.text) return;

  const parsed = parseCommand(message.text);
  if (!parsed) return;

  const { command, args } = parsed;

  logger.debug(`Command: ${command}, Args: [${args.join(', ')}], User: ${message.from.id}`);

  switch (command) {
    case '/start':
      await handleStart(message);
      break;
    case '/help':
      await handleHelp(message);
      break;
    case '/out':
      await handleOut(message, args);
      break;
    case '/in':
      await handleIn(message, args);
      break;
    case '/summary':
      await handleSummary(message, args);
      break;
    case '/list':
      await handleList(message, args);
      break;
    case '/delete':
      await handleDelete(message, args);
      break;
    default:
      await telegramService.sendMessage(
        message.chat.id,
        '🤔 Command tidak dikenal. Ketik /help untuk melihat daftar command.'
      );
      break;
  }
}

module.exports = { handleMessage };
