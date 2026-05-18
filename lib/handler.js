import fs from 'fs';
import path from 'path';
import { logWithTime } from './utils.js';
import { pathToFileURL } from 'url';
import { Responses } from './responses.js';

const handlers = [];

async function loadHandlers(dir) {
  const entries = await fs.promises.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await loadHandlers(fullPath);
    } else if (entry.name.endsWith('.js')) {
      try {
        console.log(`[System] Memuat handler: ${entry.name}...`);
        const moduleURL = pathToFileURL(fullPath).href;
        const module = await import(moduleURL);
        const handlerModule = module.default || module;
        console.log(`[System] Berhasil mengimpor: ${entry.name}`);

        if (typeof handlerModule.process === 'function') {
          // Create a plain object to avoid modifying the read-only module namespace
          const handler = {
            name: handlerModule.name || entry.name.replace('.js', ''),
            priority: handlerModule.priority ?? 100,
            process: handlerModule.process,
          };
          handlers.push(handler);
        }
      } catch (err) {
        console.error(`❌ Gagal memuat handler ${fullPath}: ${err.message}`);
      }
    }
  }
}

export async function initHandlers() {
  handlers.length = 0;
  await loadHandlers(path.join(process.cwd(), 'handle'));
  handlers.sort((a, b) => a.priority - b.priority);
  logWithTime('System', 'Semua handler berhasil dimuat.');
}

export async function preProcess(sock, messageInfo) {
  for (const handler of handlers) {
    try {
      const result = await handler.process(sock, messageInfo);
      if (result === false) {
        logWithTime('System', `Handler ${handler.name || 'unnamed'} berhenti memproses.`);
        return false;
      }
    } catch (error) {
      console.error(`Kesalahan pada handler ${handler.name}:`, error);
      if (sock && messageInfo.remoteJid) {
        await sock.sendMessage(messageInfo.remoteJid, {
          text: Responses.error('Terjadi kesalahan internal saat memproses perintah.')
        });
      }
    }
  }
  return true;
}

export default { initHandlers, preProcess, handlers };
