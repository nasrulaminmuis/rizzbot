async function handle(sock, messageInfo) {
  const { remoteJid, message, senderLid } = messageInfo;

  try {
    const text = [`${senderLid || '-'}`].join('\n');

    await sock.sendMessage(remoteJid, { text }, { quoted: message });
  } catch (error) {
    console.error('[LID ERROR]', error);

    await sock.sendMessage(remoteJid, { text: 'Maaf, terjadi kesalahan' }, { quoted: message });
  }
}

export default {
  Description: "Mengecek Local ID dari suatu akun/pesan.",
  handle,
  Commands: ["id pengguna", "lid", "id"],
  OnlyPremium: false,
  OnlyOwner: false,
};
