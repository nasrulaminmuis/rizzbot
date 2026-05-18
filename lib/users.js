import config from '../config.js';
import { getDb, safeJsonParse, toJson, initDatabase } from './database.js';
import moment from 'moment-timezone';
import crypto from 'crypto';

initDatabase();

const getStmt = (sql) => getDb().prepare(sql);

function rowToUser(row) {
  if (!row) return null;
  return {
    ...row,
    aliases: safeJsonParse(row.aliases, []),
    afk: safeJsonParse(row.afk, { lastchat: 0, alasan: null }),
    limit: row.limit_count,
  };
}

function findUser(id) {
  if (!id) return null;
  const num = id.replace(/\D/g, '');

  // 1. By ID/JID in aliases
  const rows = getStmt('SELECT * FROM users').all();
  for (const row of rows) {
    const aliases = safeJsonParse(row.aliases, []);
    if (aliases.includes(id) || (num && aliases.some(a => a.replace(/\D/g, '') === num))) {
      return [row.id, rowToUser(row)];
    }
  }

  // 2. Auto-register
  const userId = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(16);
  const newUser = {
    id: userId,
    username: `user_${num || userId}`,
    aliases: toJson([id]),
    money: 0,
    limit_count: 25,
    level: 1,
    status: 'aktif',
    created_at: new Date().toISOString()
  };

  try {
    getStmt('INSERT INTO users (id, username, aliases, money, limit_count, level, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(
      newUser.id, newUser.username, newUser.aliases, newUser.money, newUser.limit_count, newUser.level, newUser.status, newUser.created_at
    );
    return [newUser.id, rowToUser(newUser)];
  } catch (e) {
    return null;
  }
}

function updateUser(id, data) {
  const user = findUser(id);
  if (!user) return false;

  const allowedColumns = ['username', 'aliases', 'money', 'limit_count', 'level_cache', 'level', 'role', 'achievement', 'status', 'premium', 'afk', 'birthday', 'birthYear', 'lastBirthdayWish', 'last_claim', 'created_at'];

  const validData = {};
  for (const key in data) {
    const dbKey = key === 'limit' ? 'limit_count' : key;
    if (allowedColumns.includes(dbKey)) {
      validData[dbKey] = data[key];
    }
  }

  if (Object.keys(validData).length === 0) return true;

  const fields = Object.keys(validData).map(k => `${k} = ?`).join(', ');
  const values = Object.values(validData).map(v => typeof v === 'object' ? toJson(v) : v);

  getStmt(`UPDATE users SET ${fields}, updated_at = ? WHERE id = ?`).run(...values, new Date().toISOString(), user[0]);
  return true;
}

const isOwner = (jid) => {
  if (!jid) return false;

  // Ambil nomor pengirim bersih (tanpa :index atau @suffix)
  const senderNumber = jid.split(':')[0].split('@')[0].replace(/\D/g, '');

  // 1. Cek terhadap Nomor Bot (Global atau Config)
  // Nomor bot dari global (set di connection.js) atau config (manual)
  const botNumber = (global.phone_number_bot || config.phone_number_bot || '').toString().replace(/\D/g, '');

  if (botNumber && senderNumber === botNumber) return true;

  // JID Bot biasanya punya format :index@s.whatsapp.net
  if (jid.includes(':') && jid.includes('@s.whatsapp.net')) {
     // Jika ini pesan 'fromMe' dan nomornya cocok dengan botNumber, atau kita yakin ini bot
     if (botNumber && jid.startsWith(botNumber)) return true;
  }

  // 2. Cek terhadap Daftar Owner di Config
  const configOwners = (config.owner_number || []).map(o => o.toString().replace(/\D/g, ''));
  if (configOwners.includes(senderNumber)) return true;

  // 3. Cek terhadap Database (User yang di-promote manual)
  try {
    const user = findUser(jid);
    if (user && user[1] && user[1].status === 'owner') return true;
  } catch (e) {
    // Ignore
  }
  return false;
};

const isPremiumUser = (jid) => {
  const user = findUser(jid);
  return user && user[1].premium && moment(user[1].premium).isAfter(moment());
};

function registerUser(id) {
  return findUser(id);
}

function addUser(id, data = {}) {
  const user = findUser(id);
  if (user) {
    updateUser(id, data);
    return user;
  }
  return findUser(id);
}

function deleteUser(id) {
  const user = findUser(id);
  if (!user) return false;
  getStmt('DELETE FROM users WHERE id = ?').run(user[0]);
  return true;
}

function readUsers() {
  const rows = getStmt('SELECT * FROM users').all();
  return rows.map(rowToUser);
}

function getActiveUsers() {
  const rows = getStmt("SELECT * FROM users WHERE status = 'aktif'").all();
  return rows.map(rowToUser);
}

function getAllUsersWithBirthday() {
  const rows = getStmt('SELECT * FROM users WHERE birthday IS NOT NULL').all();
  return rows.map(rowToUser);
}

function addOwner(id) {
  return updateUser(id, { status: 'owner' });
}

function delOwner(id) {
  return updateUser(id, { status: 'aktif' });
}

function listOwner() {
  const rows = getStmt("SELECT * FROM users WHERE status = 'owner'").all();
  return rows.map(rowToUser);
}

function resetUsers() {
  return getStmt('DELETE FROM users').run();
}

function resetOwners() {
  return getStmt("UPDATE users SET status = 'aktif' WHERE status = 'owner'").run();
}

function resetLevel() {
  return getStmt('UPDATE users SET level = 1, level_cache = 0').run();
}

function resetLimit() {
  return getStmt('UPDATE users SET limit_count = 25').run();
}

function resetMoney() {
  return getStmt('UPDATE users SET money = 0').run();
}

function resetMemberOld() {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  return getStmt('DELETE FROM users WHERE updated_at < ?').run(thirtyDaysAgo);
}

export {
  findUser,
  updateUser,
  isOwner,
  isPremiumUser,
  registerUser,
  addUser,
  deleteUser,
  readUsers,
  getActiveUsers,
  getAllUsersWithBirthday,
  addOwner,
  delOwner,
  listOwner,
  resetUsers,
  resetOwners,
  resetLevel,
  resetLimit,
  resetMoney,
  resetMemberOld
};

export default {
  findUser,
  updateUser,
  isOwner,
  isPremiumUser,
  registerUser,
  addUser,
  deleteUser,
  readUsers,
  getActiveUsers,
  getAllUsersWithBirthday,
  addOwner,
  delOwner,
  listOwner,
  resetUsers,
  resetOwners,
  resetLevel,
  resetLimit,
  resetMoney,
  resetMemberOld
};
