import { resetLimit } from "../../lib/users.js";

async function handle(sock, messageInfo) {
  const { remoteJid, message } = messageInfo;
  try {
    await sock.sendMessage(remoteJid, {
      react: { text: "⏰", key: message.key },
    });

    await resetLimit();

    await sock.sendMessage(
      remoteJid,
      { text: "◈ Semua Limit Users telah direset_" },
      { quoted: message }
    );
  } catch (error) {
    console.error("Error during database reset:", error);
    await sock.sendMessage(
      remoteJid,
      { text: "◦ Maaf, terjadi kesalahan saat mereset data._" },
      { quoted: message }
    );
  }
}

export default {
  Description: "Mereset limit semua pengguna.",
  handle,
  Commands: ["atur ulang limit", "resetlimit"],
  OnlyPremium: false,
  OnlyOwner: true,
};
