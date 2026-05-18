import config from '../config.js';
import { getMessageType, removeSpace } from './utils.js';
import { getContentType } from 'baileys';

export default function serializeMessage(m, sock) {
  const msg = m.messages[0];
  if (!msg?.message) return null;

  const type = getContentType(msg.message);
  let content = removeSpace(
    msg.message.conversation ||
    msg.message.extendedTextMessage?.text ||
    msg.message[type]?.caption ||
    msg.message.listResponseMessage?.singleSelectReply?.selectedRowId ||
    msg.message.buttonsResponseMessage?.selectedButtonId ||
    msg.message.templateButtonReplyMessage?.selectedId ||
    (msg.message.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson ? JSON.parse(msg.message.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson).id : null) ||
    msg.message.interactiveResponseMessage?.bodyText ||
    ''
  );

  const remoteJid = msg.key.remoteJid;
  const isGroup = remoteJid.endsWith('@g.us');
  const fromMe = msg.key.fromMe;
  const rawSender = fromMe
    ? (sock.user?.id || remoteJid)
    : (isGroup ? msg.key.participant : remoteJid);

  // Fungsi pembantu untuk membersihkan JID dari indeks perangkat (:1, :2, dst.)
  const cleanJid = (jid) => {
    if (!jid) return jid;
    const [user, domain] = jid.split('@');
    return user.split(':')[0] + '@' + domain;
  };

  const sender = cleanJid(rawSender) || cleanJid(remoteJid);
  const senderLid = cleanJid(rawSender);
  const normalizedRemoteJid = cleanJid(remoteJid);

  const usedPrefix = config.prefix.find(p => content.startsWith(p));
  const commandFull = usedPrefix ? content.slice(usedPrefix.length).trim() : false;
  const command = commandFull ? commandFull.split(' ')[0].toLowerCase() : false;
  const text = commandFull ? commandFull.slice(command.length).trim() : content;

  const isQuoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage ? {
    type: Object.keys(msg.message.extendedTextMessage.contextInfo.quotedMessage)[0].replace('Message', ''),
    sender: msg.message.extendedTextMessage.contextInfo.participant || msg.message.extendedTextMessage.contextInfo.remoteJid,
    content: msg.message.extendedTextMessage.contextInfo.quotedMessage,
    text: msg.message.extendedTextMessage.contextInfo.quotedMessage.conversation ||
          msg.message.extendedTextMessage.contextInfo.quotedMessage.extendedTextMessage?.text ||
          msg.message.extendedTextMessage.contextInfo.quotedMessage[Object.keys(msg.message.extendedTextMessage.contextInfo.quotedMessage)[0]]?.caption || ''
  } : false;

  return {
    id: msg.key.id,
    remoteJid: normalizedRemoteJid,
    sender,
    senderLid: sender, // Simplified
    pushName: msg.pushName || 'User',
    isGroup,
    isNewsletter: remoteJid.endsWith('@newsletter'),
    fromMe,
    type: getMessageType(type),
    content: text,
    fullContent: content,
    prefix: usedPrefix || '',
    command,
    commandFull,
    message: msg,
    isQuoted,
    mentionedJid: msg.message[type]?.contextInfo?.mentionedJid || [],
    isBot: msg.key.id.startsWith('BAE5') || msg.key.id.length === 16,
    m: { ...msg, sock }
  };
}
