import { setWelcome } from "../../lib/participants.js";

async function handle(sock, m, messenger) {
  // Validasi input kosong
  if (!m.content || !m.content.trim()) {
    const MSG = `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${
      m.prefix + m.command
    } Selamat datang @name*_
        
_*List Variable*_

${global.group.variable}`;
    return await messenger.reply(MSG);
  }

  await setWelcome(m.remoteJid, m.content);

  // Kirim pesan berhasil
  return await messenger.reply(
    `◈ Welcome Berhasil di set_\n\n_Pastikan fitur sudah di aktifkan dengan mengetik *.on welcome*_`,
    true
  );
}

export default {
  name: "Set Welcome Message",
  Description: "Mengaktifkan atau menonaktifkan ucapan selamat datang.",
  handle,
  Commands: ["atur pesan sambutan", "setwelcome"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
};
