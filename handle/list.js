import { getDataByGroupId } from '../lib/list.js';
import fs from 'fs/promises';
import {
  getCurrentDate,
  getCurrentTime,
  getGreeting,
  getHari,
  logTracking,
} from '../lib/utils.js';
import { getGroupMetadata } from '../lib/cache.js';
import config from '../config.js';
import Messenger from '../lib/messenger.js';
import chalk from 'chalk';

const lastMessageTime = {};

async function process(sock, messageInfo) {
  const { remoteJid, sender, isGroup, fullText } = messageInfo;

  if (!isGroup || !fullText) return true;

  const messenger = new Messenger(sock, messageInfo);

  try {
    const keyword = fullText.trim();
    if (!keyword) return;

    const currentList = await getDataByGroupId(remoteJid);
    if (!currentList) return;

    const searchResult = Object.keys(currentList.list).filter(
      (item) => item.toLowerCase().trim() === keyword.toLowerCase().trim(),
    );

    if (searchResult.length === 0) return;

    // RATE LIMIT
    const now = Date.now();
    if (lastMessageTime[remoteJid]) {
      if (now - lastMessageTime[remoteJid] < config.rate_limit) {
        console.log(chalk.redBright(`Rate limit list : ${keyword}`));
        return false;
      }
    }
    lastMessageTime[remoteJid] = now;

    const { text, media } = currentList.list[searchResult[0]].content;

    const groupMetadata = await getGroupMetadata(sock, remoteJid);
    if (!groupMetadata) {
      console.error('Failed to fetch group metadata');
      return;
    }

    const { subject, desc, size } = groupMetadata;
    const date = getCurrentDate();
    const time = getCurrentTime();
    const greeting = getGreeting();
    const day = getHari();
    const targetMention = `@${sender.split('@')[0]}`;

    const replacements = {
      '@name': targetMention,
      '@date': date,
      '@day': day,
      '@desc': desc,
      '@group': subject,
      '@greeting': greeting,
      '@size': size,
      '@time': time,
      '@sender': targetMention,
    };

    let customizedMessage = text || '';
    for (const [key, value] of Object.entries(replacements)) {
      const regex = new RegExp(key, 'gi');
      customizedMessage = customizedMessage.replace(regex, value);
    }

    if (media) {
      const buffer = await getMediaBuffer(media);
      if (buffer) {
        if (media.includes('webp')) {
          await messenger.sendSticker(buffer);
        } else if (media.includes('mp4')) {
          await messenger.sendVideo(buffer, customizedMessage);
        } else if (media.includes('audio')) {
          await messenger.sendAudio(buffer);
        } else if (media.includes('jpg') || media.includes('jpeg') || media.includes('png')) {
          await messenger.sendImage(buffer, customizedMessage);
        } else {
          await messenger.sendDocument(buffer, media);
        }
        logTracking(`List Handler - ${sender}`);
      } else {
        console.error(`Media not found or failed to read: ${media}`);
      }
      return false;
    } else {
      await messenger.sendText(customizedMessage);
      return false;
    }
  } catch (error) {
    console.error('Error processing message:', error);
  }
}

async function getMediaBuffer(mediaFileName) {
  const filePath = `./database/media/${mediaFileName}`;
  try {
    return await fs.readFile(filePath);
  } catch (error) {
    console.error(`Failed to read media file: ${filePath}`, error);
    return null;
  }
}

export default {
  name: 'List Handle',
  priority: 1,
  process,
};
