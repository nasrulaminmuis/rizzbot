import { addBadword, updateBadword, findBadword } from "../../lib/badword.js";

async function handle(sock, m, messenger) {
  try {
    // Pastikan data grup tersedia
    let dataGrub = await ensureGroupData(m.remoteJid);

    // Ambil argumen dari pesan
    const args = m.fullText.trim().split(" ").slice(1);
    let responseMessage = await removeBadwordFromList(
      m.remoteJid,
      dataGrub,
      args
    );

    // Kirim respons ke grup
    await messenger.reply(responseMessage, responseMessage.startsWith("◈"));
  } catch (error) {
    await messenger.reply("Terjadi kesalahan saat memproses perintah.");
  }
}

// Fungsi tambahan untuk memastikan data grup tersedia
async function ensureGroupData(remoteJid) {
  let dataGrub = await findBadword(remoteJid);
  if (!dataGrub) {
    await addBadword(remoteJid, { listBadword: [] });
    dataGrub = { listBadword: [] };
  }
  return dataGrub;
}

// Fungsi untuk menghapus kata dari daftar badword
async function removeBadwordFromList(remoteJid, dataGrub, words) {
  if (words.length === 0) {
    return "◦ Mohon berikan kata yang ingin dihapus._";
  }

  const deletedWords = [];
  dataGrub.listBadword = dataGrub.listBadword.filter((word) => {
    // Ubah semua kata menjadi huruf kecil untuk perbandingan
    const lowerCaseWord = word.toLowerCase();
    const lowerCaseWords = words.map((w) => w.toLowerCase());

    if (lowerCaseWords.includes(lowerCaseWord)) {
      deletedWords.push(word);
      return false;
    }
    return true;
  });

  if (deletedWords.length === 0) {
    return "◦ Tidak ada kata yang ditemukan di dalam daftar badword._";
  }

  await updateBadword(remoteJid, { listBadword: dataGrub.listBadword });
  return `◈ Kata berikut berhasil dihapus dari daftar badword:_ ${deletedWords.join(
    ", "
  )}`;
}

export default {
  name: "Delete Badword",
  Description: "Menghapus kata dari daftar kata kasar (badword).",
  Commands: ["hapus kata kasar", "delbadword"],
  handle,
  isAdmin: true,
  isGroup: true,
};
