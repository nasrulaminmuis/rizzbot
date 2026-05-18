import { removeUserFromBlock } from "../../lib/group.js";
import { determineUser } from "../../lib/utils.js";

async function handle(sock, m, messenger) {
  // Menentukan pengguna yang akan dikeluarkan
  const userToBan = determineUser(m.mentionedJid, m.isQuoted, m.content);
  if (!userToBan) {
    return await messenger.reply(
      `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${
        m.prefix + m.command
      } 6285246154386*_`
    );
  }
  const whatsappJid = userToBan;

  try {
    const result = await removeUserFromBlock(m.remoteJid, whatsappJid);
    if (result) {
      await messenger.reply(
        `◈ @${whatsappJid.split("@")[0]} _Berhasil di unban untuk grub ini_`,
        true,
        { mentions: [whatsappJid] }
      );
    } else {
      await messenger.reply(
        `◦ @${whatsappJid.split("@")[0]} _Tidak di temukan di list ban_`,
        false,
        { mentions: [whatsappJid] }
      );
    }
  } catch (error) {
    console.log(error);
    await messenger.reply(
      `◦ Tidak dapat unban nomor_ @${whatsappJid.split("@")[0]}`,
      false,
      { mentions: [whatsappJid] }
    );
  }
}

export default {
  name: "Unban User",
  Description: "Menghapus status ban pada member di grup ini.",
  handle,
  Commands: ["buka blokir", "unban"],
  isAdmin: true,
  isGroup: true,
};
