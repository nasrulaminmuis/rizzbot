import { findUser } from '../../lib/users.js';
import { isOwner, isPremiumUser } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  try {
    // Ambil data pengguna
    const dataUsers = await findUser(m.senderLid);
    if (!dataUsers) return;

    const [, userData] = dataUsers;

    const role = (await isOwner(m.sender)) ? 'Owner' : (await isPremiumUser(m.sender)) ? 'Premium' : userData.role;

    let teks = `
╭─── _*MY PROFILE*_ 
├────
├──
│ Level : *${userData.level || 0}*
│ Limit : *${userData.limit || 0}*
│ Money : *${userData.money || 0}*
│ Role : *${role}*
│
├────
╰────────────────────────`;

    await messenger.reply(teks);
  } catch (error) {
    console.error("Error in me2.js:", error);
    await messenger.reply("Terjadi kesalahan saat mengambil profil.");
  }
}

export default {
  name: "My Profile",
  Description: "Menampilkan profil dan statistik diri sendiri.",
  Commands: ["profil", "me2", "limit2"],
  handle,
};
