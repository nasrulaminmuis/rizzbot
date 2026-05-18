import { findGroup, updateGroup } from "../../lib/group.js";
import mess from "../../strings.js";

async function handle(sock, m, messenger) {
  try {
    // Cari data grup berdasarkan ID
    const dataGroup = await findGroup(m.remoteJid);
    if (!dataGroup) {
      throw new Error("Data grup tidak ditemukan.");
    }

    // Respon berdasarkan perintah
    let responseText = "";
    let updateData = false;

    if (m.command === "mute" || m.command === "senyap") {
      updateData = { fitur: { ["mute"]: true } };
      responseText = mess.action.mute;
    } else if (m.command === "unmute" || m.command === "buka-senyap") {
      updateData = { fitur: { ["mute"]: false } };
      responseText = mess.action.unmute;
    } else {
      responseText = "_Perintah tidak dikenali._";
    }

    // Perbarui data grup jika perintah valid
    if (updateData) {
      await updateGroup(m.remoteJid, updateData);
    }

    // Kirim pesan ke grup
    await messenger.reply(responseText, !!updateData);
  } catch (error) {
    // Tangani kesalahan
    console.error(error.message);
    await messenger.reply("Terjadi kesalahan saat memproses perintah. Silakan coba lagi.");
  }
}

export default {
  name: "Mute Group",
  Description: "Membisukan (mute) bot di grup agar tidak merespon.",
  handle,
  Commands: ["senyap", "buka senyap", "mute", "unmute"],
  isAdmin: true,
  isGroup: true,
};
