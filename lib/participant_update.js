import { checkMessage } from './participants.js';
import {
  logWithTime,
  getCurrentDate,
  sendMessageWithMentionNotQuoted,
  getCurrentTime,
  getGreeting,
  getHari,
  logTracking,
  getSenderType,
} from './utils.js';
import { getGroupMetadata } from './cache.js';
import { findGroup } from './group.js';
import { findUser } from './users.js';

async function handleDetectBlackList(sock, remoteJid, senderLid) {
  try {
    const statusJid = getSenderType(senderLid);
    // Ambil data grup dari database
    const dataGroupSettings = await findGroup(remoteJid);
    if (!dataGroupSettings) return true;

    const { fitur } = dataGroupSettings;
    if (!fitur.detectblacklist && !fitur.detectblacklist2) return true;

    const user = await findUser(senderLid);
    if (!user) return true;

    const [, userData] = user;

    if (userData.status === 'blacklist') {
      if (fitur.detectblacklist) {
        const warningMessage = `⚠️ _Peringatan Blacklist_\n\n@${
          senderLid.split('@')[0]
        } telah di blacklist.`;
        logTracking(`Participant Update - Peringatan Blacklist (${senderLid})`);
        await sendMessageWithMentionNotQuoted(sock, remoteJid, warningMessage, statusJid);
      }

      if (fitur.detectblacklist2) {
        logTracking(`Participant Update - Peringatan Blacklist2 di kick (${senderLid})`);
        await sock.groupParticipantsUpdate(remoteJid, [senderLid], 'remove');
        return false;
      }
    }
    return true;
  } catch (error) {
    console.error('Error handling blacklist detection:', error);
    return true;
  }
}

async function handleActiveFeatures(sock, messageInfo, settingGroups) {
  const { id, action, participants } = messageInfo;

  if (!id || !action || !participants || participants.length === 0) {
    console.error('Invalid message information provided');
    return;
  }

  const { promote = false, demote = false, welcome = false, left = false } = settingGroups;

  // ✅ Ambil targetNumber secara aman dari object participant
  const participant = participants[0];
  const targetNumber = participant?.phoneNumber || participant?.id || participant;
  const cleanNumber = typeof targetNumber === 'string' ? targetNumber.split('@')[0] : 'unknown';
  const targetMention = `@${cleanNumber}`;

  const statusJid = getSenderType(targetNumber);

  // ✅ Pastikan blacklist dicek pakai ID yang benar
  const isBlacklist = await handleDetectBlackList(sock, id, targetNumber);
  if (!isBlacklist) return false;

  // ✅ Cek setting grup
  const actions = {
    promote: promote,
    demote: demote,
    remove: left,
    add: welcome,
  };

  if (!actions[action]) {
    logWithTime('SYSTEM', `Fitur ${action} tidak aktif`);
    return;
  }

  const result = await checkMessage(id, action);
  if (!result) return;

  const groupMetadata = await getGroupMetadata(sock, id);
  if (!groupMetadata) {
    console.error('Failed to fetch group metadata');
    return;
  }

  const { subject, desc, size } = groupMetadata;
  const date = getCurrentDate();
  const time = getCurrentTime();
  const greeting = getGreeting();
  const day = getHari();

  // ✅ Ganti placeholder di template
  const replacements = {
    '@name': targetMention,
    '@date': date,
    '@day': day,
    '@desc': desc,
    '@group': subject,
    '@greeting': greeting,
    '@size': size,
    '@time': time,
  };

  let customizedMessage = result;
  for (const [key, value] of Object.entries(replacements)) {
    const regex = new RegExp(key.replace(/@/, '@'), 'gi');
    customizedMessage = customizedMessage.replace(regex, value);
  }

  // ✅ Kirim pesan untuk promote/demote/remove/add
  if (actions[action]) {
    logTracking(`Participant Update - Send text ke (${id})`);
    await sendMessageWithMentionNotQuoted(sock, id, customizedMessage, statusJid);
  }
}

export { handleActiveFeatures };
