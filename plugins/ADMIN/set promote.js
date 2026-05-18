import { setPromote } from "../../lib/participants.js";

async function handle(sock, m, messenger) {
  // Validasi input kosong
  if (!m.content || !m.content.trim()) {
    const MSG = `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${
      m.prefix + m.command
    } Selamat @name sekarang menjadi admin*_
        
_*List Variable*_

${global.group.variable}`;
    return await messenger.reply(MSG);
  }

  await setPromote(m.remoteJid, m.content);

  // Kirim pesan berhasil
  return await messenger.reply(
    `◈ Promote Berhasil di set_\n\n_Pastikan fitur sudah di aktifkan dengan mengetik *.on promote*_`,
    true
  );
}

export default {
  name: "Set Promote Message",
  Description: "Mengatur pesan saat ada yang dinaikkan (promote) menjadi admin.",
  handle,
  Commands: ["atur pesan naik", "setpromote"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
};
