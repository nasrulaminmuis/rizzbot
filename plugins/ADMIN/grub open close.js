import mess from "../../strings.js";

async function handle(sock, m, messenger) {
  try {
    if (!m.content.trim()) {
      return messenger.reply(
        `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${m.prefix + m.command} open*_`
      );
    }

    const [action] = m.content.split(" ");

    if (!["open", "close"].includes(action)) {
      return messenger.reply(
        `◦ Format tidak valid!\n_Silahkan Ketik:_\n_${m.command} open_\n_${m.command} close_`
      );
    }

    const responseText = `${
      action === "open" ? mess.action.grub_open : mess.action.grub_close
    }`;

    await sock.groupSettingUpdate(
      m.remoteJid,
      action === "open" ? "not_announcement" : "announcement"
    );

    return messenger.reply(responseText, true);
  } catch (error) {
    console.error("Error in group open/close command:", error);
    return messenger.reply("◦ Terjadi kesalahan. Pastikan bot memiliki izin admin untuk mengelola grup._");
  }
}

export default {
  name: "Group Open/Close",
  Description: "Membuka atau menutup grup untuk member biasa.",
  Commands: ["buka tutup grup", "grub", "group", "grup", "groub", "gc"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
