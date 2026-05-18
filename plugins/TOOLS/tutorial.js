import { style, reply } from '../../lib/utils.js';

const tutorials = [
  {
    id: 'keamanan',
    title: 'Setup Keamanan Grup (Anti-Toxic)',
    steps: [
      '1. Masukkan kata terlarang: `.tambah-kata-kasar anjing` (lakukan berulang untuk kata lain).',
      '2. Aktifkan sistem peringatan: `.hidupkan badwordv3`.',
      '3. Aktifkan anti-link agar grup bersih: `.hidupkan antilinkv2`.',
      '4. Gunakan `.peringatan @tag` untuk melihat status pelanggaran member.'
    ]
  },
  {
    id: 'sewa',
    title: 'Cara Sewa Bot untuk Grup',
    steps: [
      '1. Cek harga sewa ke Owner: hubungi nomor di `.info-grup`.',
      '2. Owner akan menambah masa sewa: `.tambah-sewa 628xxx 30` (untuk 30 hari).',
      '3. Cek sisa masa sewa di grup: `.cek-sewa`.',
      '4. Bot akan otomatis keluar jika masa sewa habis.'
    ]
  },
  {
    id: 'toko',
    title: 'Manajemen Toko & List Produk',
    steps: [
      '1. Buat daftar baru: `.tambah-daftar NamaProduk|Harga/Deskripsi`.',
      '2. Lihat semua produk: `.daftar`.',
      '3. Update jika ada perubahan: `.perbarui-daftar NamaProduk|DeskripsiBaru`.',
      '4. Tandai pesanan selesai: balas chat pembeli dengan `.selesai`.'
    ]
  },
  {
    id: 'ekonomi',
    title: 'Sistem Level & Uang',
    steps: [
      '1. Dapatkan uang gratis setiap hari: `.klaim`.',
      '2. Cek saldo dan level Anda di `.menu`.',
      '3. Kirim uang ke teman: `.kirim-uang 628xxx 1000`.',
      '4. Gunakan uang untuk membeli limit: `.beli-limit 5`.'
    ]
  },
  {
    id: 'broadcast',
    title: 'Push Kontak & Broadcast (Owner)',
    steps: [
      '1. Simpan semua nomor dari grup: `.simpan-kontak`.',
      '2. Lihat total grup yang ada: `.total-grup`.',
      '3. Kirim pesan ke semua kontak tersimpan: `.kirim-pesan-kontak Halo Kak!`.'
    ]
  },
  {
    id: 'alat',
    title: 'Penggunaan Alat Utility',
    steps: [
      '1. Ubah suara (VN): balas VN dengan `.ubah-suara robot`.',
      '2. Buat QR Code: `.buat-qr Teks/Link Anda`.',
      '3. Lihat pesan sekali lihat: balas pesan RVO dengan `.lihat-sekali`.',
      '4. Ubah video ke GIF/Audio: balas video dengan `.ke-mp3`.'
    ]
  }
];

async function handle(sock, messageInfo) {
  const { m, content, prefix, command } = messageInfo;

  if (!content) {
    let listText = `┏━━〔 *📖 DAFTAR TUTORIAL* 〕━━┓\n┃\n`;
    tutorials.forEach((t, i) => {
      listText += `┃ ${i + 1}. *${t.title}*\n┃    └─ \`${prefix}${command} ${t.id}\`\n`;
    });
    listText += `┃\n┗━━━━━━━━━━━━━━━━━━━━━━━┛\n\n_💡 Tip: Ketik \`${prefix}${command} <id>\` untuk melihat detail instruksi._`;
    return await reply(m, style(listText));
  }

  const selected = tutorials.find(t => t.id === content.toLowerCase().trim());
  if (!selected) {
    return await reply(m, style(`◦ Tutorial dengan ID *${content}* tidak ditemukan.\n\nKetik \`${prefix}${command}\` untuk melihat daftar.`));
  }

  let detailText = `┏━━〔 *TUTORIAL: ${selected.title.toUpperCase()}* 〕━━┓\n┃\n`;
  selected.steps.forEach(step => {
    detailText += `┃ ${step}\n`;
  });
  detailText += `┃\n┗━━━━━━━━━━━━━━━━━━━━━━━┛`;

  await reply(m, style(detailText));
}

export default {
  Commands: ["list tutorial", "tutorial", "cara pakai"],
  Description: "Menampilkan panduan penggunaan fitur bot secara lengkap.",
  handle,
};
