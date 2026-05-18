/*
PERINGATAN:
Script ini **TIDAK BOLEH DIPERJUALBELIKAN** dalam bentuk apa pun!

╔══════════════════════════════════════════════╗
║                INFORMASI SCRIPT           ║
╠══════════════════════════════════════════════╣
║ Version   : 0.0.1
║ Developer  : Rizzbot              ║
╚══════════════════════════════════════════════╝

*/

const mess = {
  game: {
    isPlaying: '🎮 *Game in Progress!* Selesaiin dulu atau ketik *nyerah* buat skip.',
    isGroup: '🎧 *Circle Only!* Game ini cuma bisa dimainin di dalam grup.',
    isStop: '🛑 *Game Offline!* Fitur game lagi dimatiin di grup ini.',
  },
  general: {
    isOwner: '🖤 *Akses Ditolak!* Fitur ini cuma buat Boss (Owner).',
    isPremium: '💎 *Premium Only!* Upgrade dulu buat nikmatin fitur ini.',
    isAdmin: '⚡ *Akses Ditolak!* Cuma Admin Base yang bisa pakai perintah ini.',
    isGroup: '🎧 *Circle Only!* Perintah ini khusus dipakai di dalam grup.',
    limit:
      '💸 *Oops! Limit Habis!* \n\nKetik *.klaim* buat dapet limit harian, atau upgrade Premium biar unlimited! ✨',
    success: '✨ *Done!* Perintah berhasil dieksekusi.',
    isBlocked: '🚫 *Akses Diblokir!* Lo lagi diblokir dari sistem Rizzbot.', // kalau block seluruhnya
    isBaned: '🛑 *Banned!* Lo lagi di-banned di grup ini.', // kalau ban hanya grub itu saja
    fiturBlocked: '🛑 *Fitur Dikunci!* Fitur ini lagi di-banned di grup ini.',
  },
  action: {
    grub_open: '🔓 *Grup Dibuka!* Semua member sekarang bisa ngobrol.',
    grub_close: '🔒 *Grup Ditutup!* Cuma admin yang bisa kirim pesan.',
    user_kick: '👢 *Kick Success!* Member berhasil dikeluarin dari grup.',
    mute: '🤫 *Grup Mode Senyap!* Semua perintah bot dimatiin. Ketik *.buka-senyap* buat normasin lagi.',
    unmute: '🔊 *Grup Aktif!* Sistem bot udah nyala lagi.',
    resetgc: '🔄 *Link Reset!* Tautan grup berhasil diperbarui.',
  },
  handler: {
    // kosongkan jika tidak menggunakan notif = ''
    badword_warning:
      '⚠️ *TOXIC ALERT!* (@detectword)\n\n@sender dapet peringatan! (@warning/@totalwarning)',
    badword_block:
      '🚫 *AUTO-BLOCK!* @sender didepak karena keseringan toxic (@detectword).',
    antiedit: '👀 *ANTI-EDIT DETECTED!*\n\n_Pesan Asli_ : @oldMessage',
    antidelete: '👻 *ANTI-DELETE DETECTED!*\n\n_Dari_ : @sender \n_Pesan Dihapus_ : @text',
    antispamchat: '⏳ *WOY JANGAN SPAM!* @sender ini peringatan ke-@warning dari @totalwarning.',
    antispamchat2:
      '🚫 *AUTO-BLOCK!* @sender didepak karena spam brutal.',
    antivirtex: '🛑 *VIRTEX DETECTED!* @sender ketahuan ngirim script berbahaya.',
    antitagsw: '⚠️ *TAG SW DETECTED!* @sender ketahuan ngetag Story WA.',
    antibot: '🤖 *BOT DETECTED!* @sender ketahuan pakai bot lain.',
    afk: '💤 *Sssht! Jangan tag dia!*\n\n@sender lagi AFK sejak *@durasi* ➔ @alasan',
    afk_message: '👋 *Welcome Back!* @sender udah gak AFK lagi (Selesai tidur *@durasi*).@alasan',
    sewa_notif: '⏳ *REMINDER SEWA!*\n\nMasa aktif Rizzbot abis pada: @date',
    sewa_out: `👋 *WAKTU HABIS!*\n\nMasa sewa Rizzbot di grup ini udah kelar. Bot pamit undur diri ya!\n\nMau perpanjang? Hubungi Owner: wa.me/@ownernumber`,
    notifultah: '🎉 *HAPPY BIRTHDAY!* 🎂🎈 @sender',
  },
  game_handler: {
    menyerah: '🏳️ *Nyerah Nih Ye~*\nJawaban yang bener: @answer\n\nMau main lagi? Ketik *@command*',
    waktu_habis: '⏳ *Time is Up!* Jawabannya: @answer',
    tebak_angka: '🎉 *Gacor!* Tebakan lo bener. Dapet hadiah @hadiah Money! 💸',
    tebak_bendera: '🎉 *Gacor!* Tebakan lo bener. Dapet hadiah @hadiah Money! 💸',
    tebak_gambar: '🎉 *Gacor!* Tebakan lo bener. Dapet hadiah @hadiah Money! 💸',
    tebak_hewan: '🎉 *Gacor!* Tebakan lo bener. Dapet hadiah @hadiah Money! 💸',
    tebak_kalimat: '🎉 *Gacor!* Tebakan lo bener. Dapet hadiah @hadiah Money! 💸',
    tebak_kata: '🎉 *Gacor!* Tebakan lo bener. Dapet hadiah @hadiah Money! 💸',
    tebak_lagu: '🎉 *Gacor!* Tebakan lo bener. Dapet hadiah @hadiah Money! 💸',
    tebak_lirik: '🎉 *Gacor!* Tebakan lo bener. Dapet hadiah @hadiah Money! 💸',
  },
};

// Variable
global.group = {};
global.group.variable = `
☍ @name
☍ @date
☍ @day
☍ @desc
☍ @group
☍ @greeting
☍ @size
☍ @time`;

export default mess;
