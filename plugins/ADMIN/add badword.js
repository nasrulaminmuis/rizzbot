import { addBadword, updateBadword, findBadword } from '../../lib/badword.js';

async function handle(sock, m, messenger) {
  try {
    if (!m.content || !m.content.trim()) {
      return await messenger.reply(
        `✧ *FORMAT SALAH* ✧\n\n◦ Gunakan: *.${m.command} <kata>*\n◦ Contoh: *.${m.command} tolol*`,
        true,
        'PERINGATAN'
      );
    }

    const args = m.content.trim().split(' ');
    const dataGrub = await ensureGroupData(m.remoteJid);
    const responseMessage = await addBadwordToList(m.remoteJid, dataGrub, args);

    await messenger.reply(responseMessage, true, 'BADWORD');
  } catch (error) {
    await messenger.reply('Terjadi kesalahan internal saat memproses perintah.', true, 'ERROR');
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

async function addBadwordToList(remoteJid, dataGrub, words) {
  if (words.length === 0) {
    return '◦ Mohon berikan kata yang ingin ditambahkan.';
  }

  const newWords = words.filter((word) => !dataGrub.listBadword.includes(word));
  if (newWords.length === 0) {
    return '◦ Semua kata sudah ada dalam daftar badword.';
  }

  dataGrub.listBadword.push(...newWords);
  await updateBadword(remoteJid, { listBadword: dataGrub.listBadword });
  return `◈ *BERHASIL*\n\n◦ Menambahkan: ${newWords.join(', ')}`;
}

export default {
  name: "Add Badword",
  Description: "Menambah kata terlarang ke daftar badword grup.",
  Commands: ["tambah kata kasar", "addbadword"],
  isAdmin: true,
  isGroup: true,
  handle,
};
