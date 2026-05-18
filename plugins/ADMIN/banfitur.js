import { addFiturBlock } from "../../lib/group.js";

async function handle(sock, m, messenger) {
  if (!m.content) {
    return await messenger.reply(
      `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${
        m.prefix + m.command
      } pin*_`
    );
  }

  try {
    await addFiturBlock(m.remoteJid, m.content.trim());
    await messenger.reply(
      `_Fitur *${m.content}* Berhasil di ban untuk grub ini_\n\n_Untuk membuka fitur ketik *.unbanfitur*_`,
      true
    );
  } catch (error) {
    console.log(error);
    await messenger.reply(
      `◦ Terjadi kesalahan saat mencoba memblokir fitur._`
    );
  }
}

export default {
  name: "Ban Feature",
  Description: "Memblokir fitur tertentu di grup.",
  handle,
  Commands: ["blokir fitur", "banfitur"],
  isAdmin: true,
  isGroup: true,
};
