import { setDemote } from "../../lib/participants.js";

async function handle(sock, m, messenger) {
  // Validasi input kosong
  if (!m.content || !m.content.trim()) {
    const MSG = `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${
      m.prefix + m.command
    } @name telah di turunkan dari admin*_
        
_*List Variable*_

${global.group.variable}`;
    return await messenger.reply(MSG);
  }
  await setDemote(m.remoteJid, m.content.trim());

  // Kirim pesan berhasil
  return await messenger.reply(
    `◈ Demote Berhasil di set_\n\n_Pastikan fitur sudah di aktifkan dengan mengetik *.on demote*_`,
    true
  );
}

export default {
  name: "Set Demote Message",
  Description: "Mengatur pesan saat ada yang diturunkan (demote) dari admin.",
  handle,
  Commands: ["atur pesan turun", "setdemote"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
};
