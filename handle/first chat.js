const respondedSenders = new Set();
import { getGreeting } from '../lib/utils.js';
import Messenger from '../lib/messenger.js';

async function process(sock, messageInfo) {
  const { sender, remoteJid, isGroup, pushName, fullText } = messageInfo;
  const messenger = new Messenger(sock, messageInfo);

  // KOMENTARI INI UNTUK MENGHIDUPKAN
  // return true;

  const salam = getGreeting();
  if (isGroup) return true; // Abaikan jika pesan berasal dari grup
  if (pushName == 'Unknown') return true;
  if (!fullText) return true;
  if (['batu', 'kertas', 'gunting'].includes(fullText.toLowerCase())) return;

  if (remoteJid == 'status@broadcast') return true; // abaikan story

  // Cek apakah sender sudah pernah diberi respons
  if (respondedSenders.has(sender)) return true;

  const response = `🌟 _*Pesan Otomatis*_ 🌟 

👋 _${salam}_ _Kak_ *${pushName}*, _Nomor ini adalah nomor bot yang tersedia untuk di sewa pada sebuah grub._

⚠️ _Kami sangat melarang jika bot kami digunakan untuk tindak penipuan atau kegiatan ilegal lainnya._`;

  try {
    // Kirim pesan balasan ke pengirim
    await messenger.reply(response);

    // Tandai pengirim sebagai sudah diberi respons
    respondedSenders.add(sender);
  } catch (error) {
    console.error('Error in first chat process:', error);
  }

  return true;
}

export default {
  name: 'First Chat',
  priority: 10,
  process,
};
