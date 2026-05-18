import { getGroupMetadata } from "../../lib/cache.js";

async function handle(sock, m, messenger) {
  try {
    // Mendapatkan metadata grup
    await getGroupMetadata(sock, m.remoteJid);
    const groupInviteCode = await sock.groupInviteCode(m.remoteJid);

    // Membuat teks balasan
    const text = `https://chat.whatsapp.com/${groupInviteCode}`;

    // Mengirimkan balasan
    return await messenger.reply(text);
  } catch (error) {
    console.error("Error in link grub:", error);
    await messenger.reply("◦ Terjadi kesalahan saat menampilkan tautan grup._ \n\n_Pastikan Bot sudah menjadi admin_");
  }
}

export default {
  name: "Group Link",
  Description: "Mendapatkan tautan undangan grup.",
  Commands: ["tautan grup", "linkgrup", "linkgroup", "linkgc", "linkgrub", "linkgroub"],
  isGroup: true,
  handle,
};
