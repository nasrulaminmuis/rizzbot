import { addBadword, updateBadword, findBadword } from "../../lib/badword.js";

async function handle(sock, m, messenger) {
  const { prefix, command, content, fullText } = m;

  try {
    if (!content || !content.trim()) {
      return await messenger.reply(
        `✧ *FORMAT SALAH* ✧ \n\n◦ Contoh: _*${
          prefix + command
        } tolol*_`,
        true
      );
    }

    const args = fullText.trim().split(" ").slice(1);
    const dataGrub = await ensureGroupData("global-badword");
    const responseMessage = await addBadwordToList(
      "global-badword",
      dataGrub,
      args
    );

    // Kirim respons
    await messenger.reply(responseMessage, true);
  } catch (error) {
    await messenger.reply(
      "Terjadi kesalahan saat memproses perintah.",
      true
    );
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

// Fungsi untuk menambahkan kata ke daftar badword
async function addBadwordToList(remoteJid, dataGrub, words) {
  if (words.length === 0) {
    return "◦ Mohon berikan kata yang ingin ditambahkan. Contoh: .addbadword tolol_";
  }

  const newWords = words.filter((word) => !dataGrub.listBadword.includes(word));
  if (newWords.length === 0) {
    return "◦ Semua kata sudah ada dalam daftar badword._";
  }

  dataGrub.listBadword.push(...newWords);
  await updateBadword(remoteJid, { listBadword: dataGrub.listBadword });
  return `◈ Berhasil menambahkan kata:_ ${newWords.join(", ")}`;
}

export default {
  Description: "Menambahkan kata kasar ke filter global.",
  handle,
  Commands: ["tambah kata kasar global", "addglobalbadword"],
  isOwner: true,
};
