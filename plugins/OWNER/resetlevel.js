import { resetLevel } from "../../lib/users.js";

async function handle(sock, messageInfo) {
  const { remoteJid, message } = messageInfo;
  try {
    await sock.sendMessage(remoteJid, {
      react: { text: "⏰", key: message.key },
    });

    await resetLevel();

    await sock.sendMessage(
      remoteJid,
      { text: "◈ Semua Level Users telah direset_" },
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
  Description: "Mereset level (XP) semua pengguna.",
  handle,
  Commands: ["atur ulang level", "resetlevel"],
  OnlyPremium: false,
  OnlyOwner: true,
};
