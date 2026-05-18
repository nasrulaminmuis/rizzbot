import { resetMoney } from "../../lib/users.js";

async function handle(sock, messageInfo) {
  const { remoteJid, message } = messageInfo;
  try {
    await sock.sendMessage(remoteJid, {
      react: { text: "⏰", key: message.key },
    });

    await resetMoney();

    await sock.sendMessage(
      remoteJid,
      { text: "◈ Semua Money Users telah direset_" },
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
  Description: "Mereset uang virtual semua pengguna.",
  handle,
  Commands: ["atur ulang uang", "resetmoney"],
  OnlyPremium: false,
  OnlyOwner: true,
};
