import { addList, getDataByGroupId } from "../../lib/list.js";
import { downloadQuotedMedia, downloadMedia } from "../../lib/utils.js";
import { deleteCache } from "../../lib/globalCache.js";

async function handle(sock, m, messenger) {
  const { remoteJid, content, command, prefix } = m;

  try {
    // Validasi isi pesan
    if (!content.trim()) {
      return messenger.reply(
        `_Masukkan Perintah dan Pesannya_\n\nContoh : ${
          prefix + command
        } donasi | Berikut link donasi...\n\n_Apabila ingin menambah respon dengan gambar, silakan kirim/reply gambarnya dengan caption_ *${
          prefix + command
        }*`,
        true
      );
    }

    // Pisahkan keyword dan teks
    const [keyword, text] = content.split("|").map((item) => item.trim());
    const lowercaseKeyword = keyword.trim().toLowerCase();

    if (!keyword || !text) {
      return messenger.reply(
        `◦ Format tidak valid!_\n\nContoh : *${
          prefix + command
        } donasi | Berikut link donasi...*\n\n_Apabila ingin menambah respon dengan gambar, silakan kirim/reply gambarnya dengan caption_ *${
          prefix + command
        }*`,
        true
      );
    }

    // Cek apakah keyword sudah ada
    const currentList = await getDataByGroupId(remoteJid);

    if (currentList?.list?.[lowercaseKeyword]) {
      return messenger.reply(
        `◦ Keyword *${lowercaseKeyword}* sudah ada sebelumnya!_\n_Silakan gunakan keyword lain atau *.updaterespon*_`,
        true
      );
    }

    // Tangani media jika ada
    const mediaUrl = await handleMedia(m);

    // Tambahkan ke database
    const result = await addList("owner", lowercaseKeyword, {
      text,
      media: mediaUrl,
    });
    if (result.success) {
      deleteCache(`list-owner`); // reset cache
      return messenger.reply(
        `${lowercaseKeyword} _sudah ditambahkan ke daftar respon_\n\n_Ketik *listrespon* untuk melihat daftar respon._`,
        true
      );
    }

    return messenger.reply(`◦ ${result.message}`, true);
  } catch (error) {
    console.error("Error processing command:", error);
    return messenger.reply(
      "◦ Maaf, terjadi kesalahan saat memproses data._",
      true
    );
  }
}

// Fungsi untuk menangani unduhan media
async function handleMedia({ isQuoted, type, message }) {
  const supportedMediaTypes = [
    "image",
    "audio",
    "sticker",
    "video",
    "document",
  ];

  if (isQuoted && supportedMediaTypes.includes(isQuoted.type)) {
    return await downloadQuotedMedia(message, true);
  } else if (supportedMediaTypes.includes(type)) {
    return await downloadMedia(message, true);
  }
  return null;
}

export default {
  Description: "Menambahkan respon otomatis (auto-reply).",
  handle,
  Commands: ["tambah respon", "addrespon"],
  isOwner: true,
};
