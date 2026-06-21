const telegramService = require('../services/telegram.service');
const userService = require('../services/user.service');
const logger = require('../utils/logger');

async function handleStart(message) {
  const chatId = message.chat.id;
  const user = message.from;

  try {
    // Registrasi user jika belum terdaftar
    const registered = await userService.isRegistered(user.id);
    if (!registered) {
      await userService.registerUser(user);
    }

    const welcomeText = `Halo${user.first_name ? ' ' + user.first_name : ''}! Saya bot pencatat uang pribadi kamu.

Contoh penggunaan:
/out 25000 makan siang
/in 1000000 gaji
/summary month
/list
/help`;

    await telegramService.sendMessage(chatId, welcomeText);
  } catch (error) {
    logger.error(`Error di /start: ${error.message}`);
    await telegramService.sendMessage(chatId, 'Maaf, terjadi kesalahan. Coba lagi sebentar lagi.');
  }
}

module.exports = { handleStart };
