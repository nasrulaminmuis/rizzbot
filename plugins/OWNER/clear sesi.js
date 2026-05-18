import fs from "fs";
import path from "path";

async function handle(sock, m, messenger) {
  try {
    const sessionPath = path.join(process.cwd(), "session");
    if (!fs.existsSync(sessionPath)) {
      return await messenger.reply(`◦ Folder sesi tidak ditemukan.`, true);
    }

    let sessions = fs
      .readdirSync(sessionPath)
      .filter((a) => a !== "creds.json");

    if (sessions.length === 0) {
      return await messenger.reply(`◈ Tidak ada sesi yang perlu dihapus.`, true);
    }

    sessions.forEach((file) => {
      const filePath = path.join(sessionPath, file);
      try {
        fs.rmSync(filePath, { recursive: true, force: true });
      } catch (error) {
        console.error(`Gagal menghapus ${filePath}:`, error);
      }
    });

    await messenger.reply(`◈ Semua sesi telah dihapus.`, true);
  } catch (error) {
    console.error("Terjadi kesalahan:", error);
    await messenger.reply(`◦ Terjadi kesalahan saat memproses perintah.`, true);
  }
}
export default {
  Description: "Menghapus file sesi untuk membebaskan penyimpanan.",
  handle,
  Commands: ["bersihkan sesi", "clearsesi"],
  OnlyPremium: false,
  isOwner: true,
};
