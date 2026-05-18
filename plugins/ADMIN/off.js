import { findGroup, updateGroup } from '../../lib/group.js';
import { updateSocket } from '../../lib/scheduled.js';

const icon_on = 'On';
const icon_off = 'Off';

// Membantu untuk memformat status fitur
const formatFeatureStatus = (status) => (status ? icon_on : icon_off);

// Daftar fitur yang ada dalam group
const featureList = [
  { name: 'antilink', label: 'ᴀɴᴛɪʟɪɴᴋ' },
  { name: 'antilinkv2', label: 'ᴀɴᴛɪʟɪɴᴋᴠ2' },
  { name: 'antilinkwa', label: 'ᴀɴᴛɪʟɪɴᴋᴡᴀ' },
  { name: 'antilinkwav2', label: 'ᴀɴᴛɪʟɪɴᴋᴡᴀᴠ2' },
  { name: 'antilinkch', label: 'ᴀɴᴛɪʟɪɴᴋᴄʜ' },
  { name: 'antilinkchv2', label: 'ᴀɴᴛɪʟɪɴᴋᴄʜᴠ2' },
  { name: 'antidelete', label: 'ᴀɴᴛɪᴅᴇʟᴇᴛᴇ' },
  { name: 'antiedit', label: 'ᴀɴᴛɪᴇᴅɪᴛ' },
  { name: 'antigame', label: 'ᴀɴᴛɪɢᴀᴍᴇ' },
  { name: 'antifoto', label: 'ᴀɴᴛɪғᴏᴛᴏ' },
  { name: 'antivideo', label: 'ᴀɴᴛɪᴠɪᴅᴇᴏ' },
  { name: 'antiaudio', label: 'ᴀɴᴛɪᴀᴜᴅɪᴏ' },
  { name: 'antidocument', label: 'ᴀɴᴛɪᴅᴏᴄᴜᴍᴇɴᴛ' },
  { name: 'antikontak', label: 'ᴀɴᴛɪᴋᴏɴᴛᴀᴋ' },
  { name: 'antisticker', label: 'ᴀɴᴛɪsᴛɪᴄᴋᴇʀ' },
  { name: 'antipolling', label: 'ᴀɴᴛɪᴘᴏʟʟɪɴɢ' },
  { name: 'antispamchat', label: 'ᴀɴᴛɪsᴘᴀᴍᴄʜᴀᴛ' },
  { name: 'antivirtex', label: 'ᴀɴᴛɪᴠɪʀᴛᴇx' },
  { name: 'autoai', label: 'ᴀᴜᴛᴏᴀɪ' },
  { name: 'autosimi', label: 'ᴀᴜᴛᴏsɪᴍɪ' },
  { name: 'autorusuh', label: 'ᴀᴜᴛᴏʀᴜsᴜʜ' },
  { name: 'badword', label: 'ʙᴀᴅᴡᴏʀᴅ' },
  { name: 'badwordv2', label: 'ʙᴀᴅᴡᴏʀᴅv2' },
  { name: 'badwordv3', label: 'ʙᴀᴅᴡᴏʀᴅv3' },
  { name: 'detectblacklist', label: 'ᴅᴇᴛᴇᴄᴛʙʟᴀᴄᴋʟɪꜱᴛ' },
  { name: 'detectblacklist2', label: 'ᴅᴇᴛᴇᴄᴛʙʟᴀᴄᴋʟɪꜱᴛ2' },
  { name: 'demote', label: 'demote' },
  { name: 'left', label: 'ʟᴇғᴛ' },
  { name: 'promote', label: 'promote' },
  { name: 'welcome', label: 'ᴡᴇʟᴄᴏᴍᴇ' },
  { name: 'waktusholat', label: 'ᴡᴀᴋᴛᴜꜱʜᴏʟᴀᴛ' },
  { name: 'onlyadmin', label: 'ᴏɴʟʏᴀᴅᴍɪɴ' },
  { name: 'antibot', label: 'ᴀɴᴛɪʙᴏᴛ' },
  { name: 'antitagsw', label: 'ᴀɴᴛɪᴛᴀɢꜱᴡ' },
  { name: 'antitagsw2', label: 'ᴀɴᴛɪᴛᴀɢꜱᴡ2' },
  { name: 'antitagswgc', label: 'ᴀɴᴛɪᴛᴀɢꜱᴡɢᴄ' },
  { name: 'antitagswgc2', label: 'ᴀɴᴛɪᴛᴀɢꜱᴡɢᴄ2' },
  { name: 'antitagmeta', label: 'ᴀɴᴛɪᴛᴀɢᴍᴇᴛᴀ' },
  { name: 'antitagmeta2', label: 'ᴀɴᴛɪᴛᴀɢᴍᴇᴛᴀ2' },
  { name: 'antiforward', label: 'ᴀɴᴛɪꜰᴏʀᴡᴀʀᴅ' },
  { name: 'antiforward2', label: 'ᴀɴᴛɪꜰᴏʀᴡᴀʀᴅ2' },
  { name: 'antihidetag', label: 'ᴀɴᴛɪʜɪᴅᴇᴛᴀɢ' },
  { name: 'antihidetag2', label: 'ᴀɴᴛɪʜɪᴅᴇᴛᴀɢ2' },
  { name: 'notifultah', label: 'ɴᴏᴛɪꜰᴜʟᴛᴀʜ' },
];

// Membuat template dengan memeriksa status setiap fitur
const createTemplate = (fitur) => {
  let template = `ɢᴜɴᴀᴋᴀɴ *.off ᴄᴏᴍᴍᴀɴᴅ*\n\n`;

  featureList.forEach(({ name, label }) => {
    template += `[${formatFeatureStatus(fitur[name])}] ${label}\n`;
  });

  template += `\n\nᴄᴏɴᴛᴏʜ : *.ᴏff antilink*\n\nKᴇᴛᴇʀᴀɴɢᴀɴ\n${icon_on} = Fɪᴛᴜʀ ᴀᴋᴛɪꜰ\n${icon_off} = Fɪᴛᴜʀ ᴛɪᴅᴀᴋ ᴀᴋᴛɪꜰ`;

  return template;
};

// Fungsi untuk menonaktifkan fitur secara dinamis
const deactivateFeature = async (remoteJid, featureName, currentStatus) => {
  if (!currentStatus) {
    return `◦ Fitur *${featureName}* sudah Nonaktifkan sebelumnya._`;
  }

  const updateData = { fitur: { [featureName]: false } };
  await updateGroup(remoteJid, updateData);
  return `_Berhasil Menonaktifkan Fitur *${featureName}*._`;
};

async function handle(sock, m, messenger) {
  try {
    const dataGrub = await findGroup(m.remoteJid);
    if (!dataGrub) {
      throw new Error('Group data not found');
    }

    // Cek jika konten cocok dengan fitur yang ada
    const feature = featureList.find(({ name }) => m.content.toLowerCase() === name.toLowerCase());

    if (feature) {
      const currentStatus = dataGrub.fitur[feature.name] || false;
      const result = await deactivateFeature(m.remoteJid, feature.name, currentStatus);

      if (m.content.toLowerCase() == 'waktusholat') {
        updateSocket(sock);
      }

      return await messenger.reply(result, true);
    }

    // Jika tidak ada fitur yang cocok, kirim template status fitur
    const template_onchat = createTemplate(dataGrub.fitur);
    await messenger.reply(template_onchat);
  } catch (error) {
    console.error('Error handling the message:', error);
    await messenger.reply('Terjadi kesalahan saat memproses perintah.');
  }
}

export default {
  name: "Turn Off Feature",
  Description: "Mematikan fitur tertentu di dalam grup.",
  handle,
  Commands: ["matikan", "off"],
  isAdmin: true,
  isGroup: true,
};
