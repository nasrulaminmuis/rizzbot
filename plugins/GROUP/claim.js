import { findUser, updateUser } from '../../lib/users.js';
import { formatRemainingTime } from '../../lib/utils.js';

const claimInProgressUsers = new Set();

async function handle(sock, m, messenger) {
  const CLAIM_COOLDOWN_MINUTES = 120; // 120 atau 2 jam
  const MIN_CLAIM = 1;
  const MAX_CLAIM = 10;
  const CLAIM_COOLDOWN = CLAIM_COOLDOWN_MINUTES * 60 * 1000;

  if (!m.senderLid) return;

  if (claimInProgressUsers.has(m.senderLid)) {
    return await messenger.reply('⏳ _Proses claim kamu masih berjalan. Tunggu sebentar ya._');
  }

  claimInProgressUsers.add(m.senderLid);

  try {
    const dataUsers = await findUser(m.senderLid);
    if (!dataUsers) return;

    const [, userData] = dataUsers;
    const currentTime = Date.now();
    const lastClaim = Number(userData.lastClaim) || 0;

    if (lastClaim && currentTime - lastClaim < CLAIM_COOLDOWN) {
      const remainingTime = Math.floor((CLAIM_COOLDOWN - (currentTime - lastClaim)) / 1000);
      const formattedTime = formatRemainingTime(remainingTime);

      return await messenger.reply(`🔒 _Kamu sudah klaim sebelumnya!_ Tunggu *${formattedTime}* lagi sebelum bisa claim lagi.`);
    }

    const moneyClaim = Math.floor(Math.random() * (MAX_CLAIM - MIN_CLAIM + 1)) + MIN_CLAIM;
    const limitClaim = Math.floor(Math.random() * (MAX_CLAIM - MIN_CLAIM + 1)) + MIN_CLAIM;

    await updateUser(m.senderLid, {
      money: (Number(userData.money) || 0) + moneyClaim,
      limit: (Number(userData.limit) || 0) + limitClaim,
      lastClaim: currentTime,
    });

    return await messenger.reply(`_Kamu dapat *${moneyClaim}* money dan *${limitClaim}* limit!_`, true);
  } catch (error) {
    console.error("Error in claim:", error);
    await messenger.reply("Terjadi kesalahan saat memproses klaim.");
  } finally {
    claimInProgressUsers.delete(m.senderLid);
  }
}

export default {
  name: "Claim Rewards",
  Description: "Mengklaim hadiah atau resource harian.",
  Commands: ["klaim", "claim"],
  handle,
};
