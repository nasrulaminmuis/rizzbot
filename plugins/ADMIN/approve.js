async function handle(sock, m, messenger) {
  try {
    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const pendingRequests = await sock.groupRequestParticipantsList(m.remoteJid);
    if (!pendingRequests || !pendingRequests.length) {
      return await messenger.reply("◦ Tidak ada anggota yang meminta bergabung._");
    }

    for (const member of pendingRequests) {
      await delay(2000);
      await sock.groupRequestParticipantsUpdate(m.remoteJid, [member.jid], "approve");
    }

    await messenger.reply("◈ Berhasil menyetujui semua permintaan bergabung._", true);
  } catch (error) {
    console.error("Error in approve command:", error);
    await messenger.reply(
      "◦ Terjadi kesalahan saat mencoba menyetujui permintaan bergabung. Pastikan bot memiliki izin._"
    );
  }
}

export default {
  name: "Approve Join Requests",
  Description: "Menyetujui semua permintaan bergabung ke grup.",
  Commands: ["setujui", "approve"],
  isAdmin: true,
  isGroup: true,
  isBotAdmin: true,
  handle,
};
