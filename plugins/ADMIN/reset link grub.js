import mess from "../../strings.js";

async function handle(sock, m, messenger) {
  try {
    await sock.groupRevokeInvite(m.remoteJid);
    await messenger.reply(mess.action.resetgc, true);
  } catch (error) {
    console.error("Error in resetlinkgc command:", error);
    await messenger.reply("◦ Terjadi kesalahan saat mereset link grub. Pastikan bot adalah admin_");
  }
}

export default {
  name: "Reset Group Link",
  Description: "Mereset tautan (link) undangan grup.",
  Commands: [
    "atur ulang tautan", "resetlinkgc",
    "resetlinkgrup",
    "resetlinkgroup",
    "resetlinkgrub",
    "resetlinkgroub",
  ],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
