import './lib/version.js';
import chokidar from 'chokidar';
import config from './config.js';
import handler from './lib/handler.js';
import { connectToWhatsApp } from './lib/connection.js';
import { logWithTime, clearDirectory } from './lib/utils.js';

async function start() {
  console.log('[System] Memulai Rizzbot...');
  logWithTime('System', 'Memulai Rizzbot...');

  // Cleanup tmp folder
  console.log('[System] Membersihkan folder tmp...');
  clearDirectory('./tmp');
  setInterval(() => clearDirectory('./tmp'), 3 * 60 * 60 * 1000);

  // Initialize Handlers
  console.log('[System] Menginisialisasi handler...');
  await handler.initHandlers();
  console.log('[System] Handler telah diinisialisasi.');

  // Hot Reload (Development only)
  if (config.mode === 'development') {
    console.log('[System] Mode pengembangan terdeteksi. Mengaktifkan hot reload...');
    chokidar.watch('./handle', { ignoreInitial: true }).on('all', () => {
      logWithTime('System', 'Perubahan terdeteksi pada handler, memuat ulang...');
      handler.initHandlers();
    });
  }

  // Connect
  console.log('[System] Menghubungkan ke WhatsApp...');
  connectToWhatsApp(config.session_folder);
}

start().catch(err => console.error('Kesalahan Bootstrap:', err));

export const commandWithoutRegister = ['list', 'owner', 'menu', 'claim'];
// export { processMessage, participantUpdate } from './main.js'; // Logic moved to connection/startup if needed, keeping exports for compatibility
