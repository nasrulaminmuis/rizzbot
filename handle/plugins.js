import { reloadPlugins } from '../lib/plugins.js';
import Messenger from '../lib/messenger.js';

let cachedPlugins = [];
let lastLoad = 0;
const CACHE_TIMEOUT = 10000; // 10 detik cache

async function process(sock, messageInfo) {
  const { command } = messageInfo;
  if (!command) return true;

  // Load plugins if not cached or timeout
  if (cachedPlugins.length === 0 || Date.now() - lastLoad > CACHE_TIMEOUT) {
    cachedPlugins = await reloadPlugins();
    lastLoad = Date.now();
  }

  const messenger = new Messenger(sock, messageInfo);
  const { commandFull } = messageInfo;

  for (const plugin of cachedPlugins) {
    if (plugin.Commands && Array.isArray(plugin.Commands)) {
      // Cari command terpanjang yang cocok dengan commandFull
      const matchingCommand = plugin.Commands
        .filter(cmd => commandFull && (commandFull.toLowerCase() === cmd.toLowerCase() || commandFull.toLowerCase().startsWith(cmd.toLowerCase() + ' ')))
        .sort((a, b) => b.length - a.length)[0];

      if (matchingCommand) {
        try {
          // Update messageInfo dengan command dan text yang benar untuk plugin ini
          messageInfo.command = matchingCommand.toLowerCase();
          messageInfo.content = commandFull.slice(matchingCommand.length).trim();
          // Automatic Permission Checks
          if ((plugin.isOwner || plugin.OnlyOwner) && !(await messenger.isOwner())) {
            await messenger.reply('❌ Perintah ini hanya dapat digunakan oleh Owner bot.');
            return false;
          }

          if (plugin.isGroup && !messageInfo.isGroup) {
            await messenger.reply('❌ Perintah ini hanya dapat digunakan dalam grup.');
            return false;
          }

          if (plugin.isAdmin && !(await messenger.isAdmin()) && !(await messenger.isOwner())) {
            await messenger.reply('❌ Perintah ini hanya dapat digunakan oleh Admin grup.');
            return false;
          }

          if (plugin.isBotAdmin && !(await messenger.isBotAdmin())) {
            await messenger.reply('❌ Bot harus menjadi Admin grup untuk menggunakan perintah ini.');
            return false;
          }

          if ((plugin.isPremium || plugin.OnlyPremium) && !(await messenger.isPremium()) && !(await messenger.isOwner())) {
            await messenger.reply('❌ Perintah ini hanya tersedia untuk pengguna Premium.');
            return false;
          }

          await plugin.handle(sock, messageInfo, messenger);
          return false; // Hentikan pemrosesan oleh handler lain
        } catch (error) {
          console.error(`❌ Error executing plugin command ${command}:`, error);
          await messenger.reply(`⚠️ Terjadi kesalahan saat menjalankan perintah: ${error.message}`);
        }
      }
    }
  }

  return true; // Lanjutkan jika tidak ada plugin yang cocok
}

export default {
  name: 'Plugins Dispatcher',
  priority: 100,
  process,
};
