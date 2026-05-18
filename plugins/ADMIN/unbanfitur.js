import { removeFiturFromBlock } from "../../lib/group.js";

async function handle(sock, m, messenger) {
  if (!m.content) {
    return await messenger.reply(
      `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${
        m.prefix + m.command
      } pin*_`
    );
  }

  try {
    const result = await removeFiturFromBlock(m.remoteJid, m.content);
    if (result) {
      await messenger.reply(
        `◈ Fitur ${m.content} berhasil di aktifkan untuk grub ini_`,
        true
      );
    } else {
      await messenger.reply(
        `◦ *${m.content}* tidak di temukan di banfitur_`,
        false
      );
    }
  } catch (error) {
    console.log(error);
    await messenger.reply(
      `◦ Terjadi kesalahan saat mencoba membuka blokir fitur._`
    );
  }
}

export default {
  name: "Unban Feature",
  Description: "Membuka kembali fitur yang telah di-ban di grup ini.",
  handle,
  Commands: ["buka blokir fitur", "unbanfitur"],
  isAdmin: true,
  isGroup: true,
};
