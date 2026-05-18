import { addBadword, findBadword } from "../../lib/badword.js";

async function handle(sock, m, messenger) {
  try {
    // Ambil data badword grup tertentu dan daftar global
    const dataGrub = await ensureGroupData(m.remoteJid);
    const dataGrub2 = await ensureGroupData("global-badword");

    // Format daftar badword grup
    const badwordList =
      dataGrub.listBadword.length > 0
        ? dataGrub.listBadword.map((item) => `◧ ${item}`).join("\n")
        : "_(Tidak ada badword di grup ini)_";

    // Format daftar badword global
    const globalBadwordList =
      dataGrub2.listBadword.length > 0
        ? dataGrub2.listBadword.map((item) => `◧ ${item}`).join("\n")
        : "_(Tidak ada badword global)_";

    // Format pesan akhir
    const responseMessage =
      `*▧ 「 LIST BADWORDS 」*\n\n` +
      `*📌 List Badword Grup:*\n${badwordList}\n\n` +
      `*🌍 List Global Badword:*\n${globalBadwordList}
            
◦ Noted_ ◦
.on badword (hapus)
.on badwordv2 (kick)
.on badwordv3 (peringatan (4x) lalu kick)`;

    // Kirim respons ke grup
    return await messenger.reply(responseMessage, true);
  } catch (error) {
    console.error('Error in Badword command:', error);
    return await messenger.reply("Terjadi kesalahan saat memproses perintah.");
  }
}

async function ensureGroupData(remoteJid) {
  let dataGrub = await findBadword(remoteJid);
  if (!dataGrub) {
    await addBadword(remoteJid, { listBadword: [] });
    dataGrub = { listBadword: [] };
  }
  return dataGrub;
}

export default {
  name: "Badword List",
  Description: "Mengelola filter kata kasar (badword) di grup.",
  Commands: ["kata kasar", "badword", "listbadword"],
  isGroup: true,
  handle,
};
