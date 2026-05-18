import Messenger from '../lib/messenger.js';

const on_fitur = false; // Jadikan true untuk mengaktifkan fitur

const badword = ["kontol", "memek", "puki", "babi", "bajingan", "anjing"]; // Kata badword

const pesan_badword =
  "⚠️ Mohon Maaf Kamu Akan di blokir karena mengirim pesan badword";

async function process(sock, messageInfo) {
  const { sender, isGroup, isNewsletter, fromMe, fullText } = messageInfo;

  if (isGroup || isNewsletter || fromMe || !on_fitur) return true; // Lewati jika dalam grup, newsletter, pesan sendiri atau fitur nonaktif

  const messenger = new Messenger(sock, messageInfo);

  try {
    // Cek apakah teks mengandung kata terlarang
    if (badword.some((word) => fullText.toLowerCase().includes(word))) {
      await messenger.reply(pesan_badword);
      await sock.updateBlockStatus(sender, "block"); // Blokir pengguna
    }
  } catch (error) {
    console.error("Error in badword pribadi process:", error);
  }
}

export default {
  name: "Badword Pribadi",
  priority: 10,
  process,
};
