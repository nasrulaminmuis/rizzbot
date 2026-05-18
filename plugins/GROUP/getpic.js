import mess from "../../strings.js";
import { getProfilePictureUrl } from "../../lib/cache.js";

async function handle(sock, m, messenger) {
  try {
    let target;

    await sock.sendMessage(m.remoteJid, {
      react: { text: "⏰", key: m.message.key },
    });

    if (m.isQuoted) {
      target = m.isQuoted.sender;
    } else if (m.content && /^[0-9]{10,15}$/.test(m.content)) {
      target = `${m.content}@s.whatsapp.net`;
    } else {
      target =
        m.mentionedJid && m.mentionedJid.length > 0 ? m.mentionedJid[0] : m.sender;
    }

    // Dapatkan URL gambar profil
    const profilePictureUrl = await getProfilePictureUrl(sock, target);

    // Kirim pesan dengan gambar profil
    await messenger.sendImage(profilePictureUrl, mess.general.success);
  } catch (error) {
    console.error("Error handling profile picture request:", error.message);
    await messenger.reply("◦ Terjadi kesalahan saat menampilkan gambar profile._");
  }
}

export default {
  name: "Get Profile Picture",
  Description: "Mengambil foto profil pengguna atau grup.",
  Commands: ["ambil foto", "getpic"],
  handle,
};
