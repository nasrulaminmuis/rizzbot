import { loadMenuOnce } from '../database/menu.js';
import { readFileAsBuffer } from '../lib/fileHelper.js';
import { getCurrentDate, getGreeting } from '../lib/utils.js';
import { isOwner, findUser } from '../lib/users.js';
import { getGroupMetadata } from '../lib/cache.js';
import config from '../config.js';

const MENU_MEDIA_FILE = null;

const CATEGORIES = {
  owner: { name: 'OWNER MENU', icon: '✦', id: 'menu owner' },
  admin: { name: 'ADMIN MENU', icon: '🛡️', id: 'menu admin' },
  group: { name: 'GROUP MENU', icon: '👥', id: 'menu group' },
  tools: { name: 'TOOLS MENU', icon: '🛠️', id: 'menu tools' },
  fun: { name: 'FUN MENU', icon: '⭐', id: 'menu fun' },
  store: { name: 'MARKET MENU', icon: '💰', id: 'menu store' },
  info: { name: 'INFO MENU', icon: 'ℹ️', id: 'menu info' }
};

const CATEGORIZATION_RULES = [
  { group: 'owner', keywords: ['owner', 'restart', 'backup', 'self', 'public', 'reset', 'viewcode', 'migrasi'] },
  { group: 'admin', keywords: ['kick', 'promote', 'demote', 'mute', 'on', 'off', 'hidetag', 'tagall', 'giveaway', 'set'] },
  { group: 'group', keywords: ['absen', 'afk', 'profil', 'info', 'link', 'rank', 'total chat'] },
  { group: 'store', keywords: ['list', 'addlist', 'dellist', 'proses', 'selesai'] },
  { group: 'tools', keywords: ['ke', 'to', 'qr', 'cek', 'ping', 'runtime', 'sticker'] },
  { group: 'fun', keywords: ['cek', 'kapan', 'apakah', 'jodoh'] },
  { group: 'info', keywords: ['status', 'version', 'owner'] }
];

function getLogicalGroup(item) {
  const cmd = item.commands[0].toLowerCase();
  for (const rule of CATEGORIZATION_RULES) {
    if (rule.keywords.some(k => cmd.includes(k))) {
      return rule.group;
    }
  }
  return item.originalCategory?.toLowerCase() || 'info';
}

async function handle(sock, messageInfo, messenger) {
  const { remoteJid, pushName, command, isGroup, sender, content } = messageInfo;

  const menuDataRaw = await loadMenuOnce();

  // Tentukan role user
  const userIsOwner = await isOwner(sender);
  let userIsAdmin = false;
  if (isGroup) {
    const groupMetadata = await getGroupMetadata(sock, remoteJid);
    userIsAdmin = groupMetadata?.participants?.some(p => (p.id === sender || p.phoneNumber === sender) && p.admin) || false;
  }

  // Flatten and Recategorize
  const regroupedMenu = {};
  for (const originalCat in menuDataRaw) {
    for (const item of menuDataRaw[originalCat]) {
      const logicalKey = getLogicalGroup({ ...item, originalCategory: originalCat });

      if (!regroupedMenu[logicalKey]) regroupedMenu[logicalKey] = [];
      regroupedMenu[logicalKey].push(item);
    }
  }

  // Handle Sub-menu request via text (e.g. .menu admin)
  const targetCategory = content?.toLowerCase().trim();
  if (command === 'menu' && targetCategory && CATEGORIES[targetCategory]) {
    const cat = CATEGORIES[targetCategory];
    const items = regroupedMenu[targetCategory] || [];
    
    let text = `✧ *${cat.name}* ✧\n\n`;
    text += items.map(item => `◦ .${item.commands[0].replace(/-/g, ' ')}`).join('\n');
    text += `\n\n_💡 Tip: Ketik .menu untuk kembali ke Menu Utama atau .bantuan <perintah> untuk detail._`;

    return await messenger.reply(text);
  }

  // Main Menu Logic
  const userDataRaw = await findUser(sender);
  const userData = userDataRaw ? userDataRaw[1] : { level: 1, money: 0 };
  const date = getCurrentDate();
  const greeting = getGreeting();

  let body = `✧ *${greeting.toUpperCase()}, ${pushName.toUpperCase()}* ✧

◈ *INFO PENGGUNA*
◦ Nama: ${pushName}
◦ Level: ${userData.level}
◦ Uang: Rp${userData.money.toLocaleString('id-ID')}
◦ Peran: ${userIsOwner ? 'Owner' : (userIsAdmin ? 'Admin' : 'User')}

◈ *INFO SISTEM*
◦ Tanggal: ${date}
◦ Versi: 0.0.1
◦ Prefix: .

Ketik perintah di bawah untuk melihat daftar kategori:

`;

  if (userIsOwner) {
    body += `◦ *.menu owner* : ✦ Owner Menu\n`;
  }
  body += `◦ *.menu admin* : 🛡️ Admin Menu
◦ *.menu group* : 👥 Group Menu
◦ *.menu tools* : 🛠️ Tools Menu
◦ *.menu fun* : ⭐ Fun Menu
◦ *.menu store* : 💰 Market Menu
◦ *.menu info* : ℹ️ Info Menu

_💡 Tip: Ketik kategori di atas (misal: .menu admin) untuk melihat daftar perintah._`;

  return await messenger.reply(body);
}

export default {
  Commands: ["menu", "help", "tolong", "bantuan"],
  Description: "Menampilkan menu utama bot dengan kategori interaktif.",
  handle,
};
