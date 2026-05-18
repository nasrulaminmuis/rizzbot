import config from '../config.js';
import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import pino from 'pino';
import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  Browsers
} from 'baileys';

import serializeMessage from './serializeMessage.js';
import handler from './handler.js';
import {
  success,
  danger,
  validations,
  setupSessionDirectory,
  getnumberbot,
  restaring
} from './utils.js';

const logger = pino({ level: 'silent' });
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

global.statusConnected = global.statusConnected || {};

function setStatusConnected(id, status) {
  global.statusConnected = global.statusConnected || {};
  global.statusConnected[id] = !!status;
}

const MAX_RECONNECT = 5;

export async function connectToWhatsApp(folder = 'session', reconnectState = { attempts: 0, isReconnecting: false }) {
  console.log(chalk.blue('[System] Memulai koneksi WhatsApp...'));

  // Validation config
  for (const { key, validValues, validate, errorMessage } of validations) {
    const value = config[key]?.toLowerCase();
    if (validValues && !validValues.includes(value)) {
      return danger('Error config.js', errorMessage);
    }
    if (validate && !validate(config[key])) {
      return danger('Error config.js', errorMessage);
    }
  }

  const sessionDir = path.join(process.cwd(), folder);
  setupSessionDirectory(sessionDir);

  // Check and clear corrupted creds if not registered
  const credsPath = path.join(sessionDir, 'creds.json');
  if (fs.existsSync(credsPath)) {
    try {
      const creds = JSON.parse(fs.readFileSync(credsPath, 'utf-8'));
      if (!creds.registered && config.type_connection.toLowerCase() === 'pairing') {
        console.log(chalk.yellow('[System] Sesi tidak terdaftar terdeteksi, membersihkan untuk pairing baru...'));
        fs.unlinkSync(credsPath);
      }
    } catch (e) {
      // Ignore reading error
    }
  }

  const { state, saveCreds } = await useMultiFileAuthState(sessionDir);
  const { version } = await fetchLatestBaileysVersion();

  console.log(chalk.cyan(`[System] WhatsApp Version: ${version.join('.')}`));

  const sock = makeWASocket({
    version,
    logger: logger,
    printQRInTerminal: false,
    auth: state,
    browser: Browsers.ubuntu('Chrome'),
    syncFullHistory: false,
    markOnlineOnConnect: true,
    connectTimeoutMs: 60000,
    defaultQueryTimeoutMs: 0,
    keepAliveIntervalMs: 30000,
  });

  // Handle Pairing Code
  if (config.type_connection.toLowerCase() === 'pairing' && !sock.authState.creds.registered && reconnectState.attempts === 0) {
    let phoneNumber = config.phone_number_bot?.replace(/[^0-9]/g, '');

    if (!phoneNumber || phoneNumber === '628xx') {
      console.log(chalk.red('[System] KESALAHAN: NOMOR_BOT di config.js belum diisi!'));
    } else {
      // Ensure number starts with country code for Indonesia if it starts with 0
      if (phoneNumber.startsWith('0')) {
        phoneNumber = '62' + phoneNumber.slice(1);
      }

      console.log(chalk.yellow(`[System] Strategi Alpha: Meminta kode pairing untuk ${phoneNumber}...`));

      // Mandatory delay for socket stability
      await delay(6000);

      try {
        const code = await sock.requestPairingCode(phoneNumber);
        const formattedCode = code?.match(/.{1,4}/g)?.join("-") || code;

        console.log(chalk.black(chalk.bgCyan('\n --------------------------------------- ')));
        console.log(chalk.black(chalk.bgCyan(`  KODE PAIRING ANDA : ${formattedCode}  `)));
        console.log(chalk.black(chalk.bgCyan(' --------------------------------------- \n')));

        console.log(chalk.white('Instruksi:'));
        console.log(chalk.white('1. Buka WA -> Perangkat Tertaut -> Tautkan Perangkat.'));
        console.log(chalk.white('2. Pilih "Tautkan dengan nomor telepon saja".'));
        console.log(chalk.white(`3. Masukkan kode di atas: ${formattedCode}`));
      } catch (error) {
        console.log(chalk.red('[System] Kesalahan Strategi:'), error.message);
      }
    }
  }

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect } = update;

    if (sock?.user?.id) {
      global.phone_number_bot = getnumberbot(sock.user.id);
    }

    if (connection === 'close') {
      if (reconnectState.isReconnecting) return;
      reconnectState.isReconnecting = true;
      reconnectState.attempts++;

      const reason = lastDisconnect?.error?.output?.statusCode ||
                     lastDisconnect?.error?.message?.match(/\d+/)?.[0] ||
                     500;

      console.log(chalk.yellow(`[System] Koneksi Terputus | Alasan: ${reason} | Attempt: ${reconnectState.attempts}/${MAX_RECONNECT}`));
      setStatusConnected(config.phone_number_bot, false);

      if (reason == DisconnectReason.loggedOut || reason == 401) {
        console.log(chalk.red('[System] Perangkat telah keluar. Silakan hapus folder "session" dan mulai ulang.'));
        reconnectState.isReconnecting = false;
        return;
      }

      if (reconnectState.attempts >= MAX_RECONNECT) {
        console.log(chalk.red('[System] Batas maksimal reconnect tercapai. Berhenti.'));
        reconnectState.isReconnecting = false;
        return;
      }

      // Special handling for 515 (Restart Required)
      const backoff = (reason == 515 || reason == 428) ? 3000 : Math.min(5000 * reconnectState.attempts, 30000);
      console.log(chalk.blue(`[System] Menghubungkan kembali dalam ${backoff / 1000}s...`));
      await delay(backoff);

      try {
        sock.ev.removeAllListeners();
      } catch (e) {
      // Ignore reading error
    }

      reconnectState.isReconnecting = false; // Reset before recursive call
      return connectToWhatsApp(folder, reconnectState);

    } else if (connection === 'open') {
      reconnectState.isReconnecting = false;
      reconnectState.attempts = 0;
      setStatusConnected(config.phone_number_bot, true);

      console.log(chalk.green('\n --------------------------------------- '));
      console.log(chalk.green('  BERHASIL TERHUBUNG KE WHATSAPP!    '));
      console.log(chalk.green(' --------------------------------------- \n'));

      success('System', `Masuk sebagai ${sock.user.id.split(':')[0]}`);

      // Handle restart notifications like Resbot
      try {
        const restartTargets = await restaring();
        if (restartTargets) {
          const groupIds = [
            ...new Set(
              restartTargets
                .split(/\r?\n/)
                .map((id) => id.trim())
                .filter((id) => id.endsWith('@g.us')),
            ),
          ];

          for (const groupId of groupIds) {
            try {
              await sock.sendMessage(groupId, {
                text: '✅ _Bot berhasil online kembali setelah restart._',
              });
            } catch (error) {
              console.log(chalk.redBright(`Gagal mengirim notif mulai ulang ke ${groupId}: ${error.message}`));
            }
          }

          const restartingFilePath = path.join(process.cwd(), 'restaring.txt');
          if (fs.existsSync(restartingFilePath)) {
            fs.unlinkSync(restartingFilePath);
          }
        }
      } catch (error) {
        console.log(chalk.redBright(`Gagal mengirim notif mulai ulang: ${error.message}`));
      }
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return;
    const m = serializeMessage({ messages }, sock);
    if (!m) return;

    await handler.preProcess(sock, m);
  });

  return sock;
}
