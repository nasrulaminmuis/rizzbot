async function handle(sock, messageInfo) {
  const { remoteJid, message } = messageInfo;

  try {
    await sock.sendMessage(remoteJid, {
      react: { text: "◈", key: message.key },
    });
  } catch (error) {
    await sock.sendMessage(remoteJid, {
      react: { text: "◦", key: message.key },
    });
  }
}

export default {
  Description: "Mengecek kecepatan respon (ping) bot dengan metode alternatif.",
  handle,
  Commands: ["cek kecepatan", "ping2"],
  OnlyPremium: false,
  OnlyOwner: false,
};
