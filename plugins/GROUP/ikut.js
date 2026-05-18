async function handle(sock, m, messenger) {
  try {
    // Pastikan global.giveawayParticipants terinisialisasi
    if (!global.giveawayParticipants) global.giveawayParticipants = {};
    if (!global.giveawayParticipants[m.remoteJid]) {
      return await messenger.reply(`⚠ Giveaway belum dimulai! Admin dapat memulai dengan perintah *.giveaway*`);
    }

    // Pastikan set ada
    if (!(global.giveawayParticipants[m.remoteJid] instanceof Set)) {
      global.giveawayParticipants[m.remoteJid] = new Set();
    }

    if (global.giveawayParticipants[m.remoteJid].has(m.sender)) {
      return await messenger.sendText(`⚠ @${m.sender.split("@")[0]}, kamu sudah bergabung dalam giveaway!`);
    }

    global.giveawayParticipants[m.remoteJid].add(m.sender);
    await messenger.sendText(`◈ @${m.sender.split("@")[0]} telah bergabung dalam giveaway!`);
  } catch (err) {
    console.error("Error in ikut.js handle:", err);
    await messenger.reply("Terjadi kesalahan saat mencoba bergabung giveaway.");
  }
}

export default {
  name: "Join Giveaway",
  Description: "Mengikuti giveaway yang sedang berjalan di grup.",
  Commands: ["ikut serta", "ikut"],
  isGroup: true,
  handle,
};
