async function handle(sock, m, messenger) {
  const responseText = `
_Mode ${m.command}_

*Ketik: .on ${m.command}*

_Noted!_
Antilink: hapus pesan
Antilinkv2: hapus pesan + kick member

Antilinkwa: hapus pesan (link WA)
Antilinkwav2: hapus pesan + kick (link WA)
`;
  await messenger.reply(responseText.trim(), true);
}

export default {
  name: "Antilink Info",
  Description: "Menampilkan info konfigurasi anti-link grup.",
  Commands: ["anti tautan", "antilink"],
  isAdmin: true,
  isGroup: true,
  handle,
};
