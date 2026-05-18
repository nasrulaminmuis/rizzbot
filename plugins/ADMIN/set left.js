import { setLeft } from "../../lib/participants.js";

async function handle(sock, m, messenger) {
  // Validasi input kosong
  if (!m.content || !m.content.trim()) {
    const MSG = `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${
      m.prefix + m.command
    } Selamat tinggal beban grub @name*_

_*List Variable*_

${global.group.variable}`;
    return await messenger.reply(MSG);
  }

  await setLeft(m.remoteJid, m.content);

  // Kirim pesan berhasil
  return await messenger.reply(
    `◈ Left Berhasil di set_\n\n_Pastikan fitur sudah di aktifkan dengan mengetik *.on left*_`,
    true
  );
}

export default {
  name: "Set Left Message",
  Description: "Mengatur pesan saat ada yang keluar (left) dari grup.",
  handle,
  Commands: ["atur pesan keluar", "setleft"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
};
