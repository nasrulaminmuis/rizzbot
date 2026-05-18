import { getGroupMetadata } from "../../lib/cache.js";

async function handle(sock, m, messenger) {
  try {
    const groupMetadata = await getGroupMetadata(sock, m.remoteJid);
    const participants = groupMetadata.participants;

    const adminList = participants
      .filter((p) => p.admin !== null)
      .map((admin) => {
        const jid = admin.phoneNumber || admin.id;
        const cleanNumber = typeof jid === "string" ? jid.split("@")[0] : "unknown";
        return `◧ @${cleanNumber}`;
      })
      .join("\n");

    if (!adminList || adminList.trim() === "") {
      return await messenger.reply("◦ Tidak ada admin dalam grup ini._");
    }

    const textNotif = `📋 *Daftar Admin Grup:*\n\n${adminList}`;
    await messenger.sendText(textNotif);
  } catch (error) {
    console.error("Error handling listadmin:", error);
    await messenger.reply("◦ Terjadi kesalahan saat menampilkan daftar admin.");
  }
}

export default {
  Description: "Melihat daftar admin di dalam grup.",
  handle,
  Commands: ["daftar admin", "listadmin"],
  isAdmin: true,
  isGroup: true,
};
