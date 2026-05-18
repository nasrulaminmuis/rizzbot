import { downloadQuotedMedia, downloadMedia } from "../../lib/utils.js";
import path from "path";
import { fileURLToPath } from "url";

// Gantikan require.main.filename dengan cara ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const mainDir = path.resolve(__dirname, "../../");

async function handle(sock, m, messenger) {
  try {
    // Unduh media (gambar)
    const media = m.isQuoted
      ? await downloadQuotedMedia(m.message)
      : await downloadMedia(m.message);

    const mediaType = m.isQuoted ? `${m.isQuoted.type}Message` : `${m.type}Message`;

    if (media && mediaType === "imageMessage") {
      const mediaPath = path.join(mainDir, "tmp", media);

      // Update foto profil grup
      await sock.updateProfilePicture(m.remoteJid, { url: mediaPath });

      return await messenger.reply(`◈ Berhasil! Foto profil grup telah diganti._`, true);
    }

    // Jika media tidak valid
    return await messenger.reply(
      `◦ Kirim atau balas gambar dengan caption *${m.prefix + m.command}*`
    );
  } catch (error) {
    console.error("Error processing message:", error);
    await messenger.reply("◦ Terjadi kesalahan saat mengganti foto profil grup. Pastikan bot adalah admin._");
  }
}

export default {
  name: "Set Group Profile Picture",
  Description: "Mengubah foto profil (PP) grup.",
  Commands: ["atur foto grup", "setppgc", "setppgroub", "setppgrub", "setppgroup", "setppgrup"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
