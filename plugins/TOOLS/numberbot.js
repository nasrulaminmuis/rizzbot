import { reply } from "../../lib/utils.js";

async function handle(sock, messageInfo) {
  const { m, remoteJid, message } = messageInfo;

  try {
    return reply(m, `_NUMBER BOT :_ *${global.phone_number_bot}*`);
  } catch (error) {
    console.error("Error saat memproses grup:", error);

    // Kirim pesan kesalahan
    await sock.sendMessage(
      remoteJid,
      { text: "◦ Terjadi kesalahan" },
      { quoted: message }
    );
  }
}

export default {
  Description: "Melihat nomor kontak resmi bot.",
  handle,
  Commands: ["nomor bot", "numberbot"],
  OnlyPremium: false,
  OnlyOwner: false,
};
