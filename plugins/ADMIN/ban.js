import { addUserBlock } from "../../lib/group.js";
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
    await addUserBlock(m.remoteJid, whatsappJid);
    await messenger.reply(
      `◈ @${whatsappJid.split("@")[0]} _Berhasil di ban untuk grub ini_`,
      true,
      { mentions: [whatsappJid] }
    );
  } catch (error) {
    console.log(error);
    await messenger.reply(
      `◦ Tidak dapat ban nomor_ @${whatsappJid.split("@")[0]}`,
      false,
      { mentions: [whatsappJid] }
    );
  }
}

export default {
  name: "Ban User",
  Description: "Melarang pengguna menggunakan fitur bot di grup ini.",
  Commands: ["blokir", "ban"],
  handle,
  isAdmin: true,
  isGroup: true,
};
