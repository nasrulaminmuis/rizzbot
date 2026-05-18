import { getDataByGroupId } from "../lib/list.js";
import fs from "fs/promises";
import config from "../config.js";
import chalk from "chalk";
import { logTracking } from "../lib/utils.js";
import path from "path";
import { fileURLToPath } from "url";
import Messenger from "../lib/messenger.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const lastMessageTime = {};

async function process(sock, messageInfo) {
  const { remoteJid, fullText } = messageInfo;
  const messenger = new Messenger(sock, messageInfo);

  try {
    const keyword = fullText?.trim(); // Menghapus spasi di awal/akhir
    if (!keyword) return;
    let currentList = await getDataByGroupId("owner");
    if (!currentList) return;

    const searchResult = Object.keys(currentList.list).filter(
      (item) => item.toLowerCase().trim() === keyword.toLowerCase().trim()
    );

    if (searchResult.length === 0) return;
    const { text, media } = currentList.list[searchResult[0]].content;

    // RATE LIMIT
    const now = Date.now();
    if (lastMessageTime[remoteJid]) {
      if (now - lastMessageTime[remoteJid] < config.rate_limit) {
        console.log(chalk.redBright(`Rate limit respon : ${keyword}`));
        return false;
      }
    }
    lastMessageTime[remoteJid] = now;

    if (media) {
      const buffer = await getMediaBuffer(media);
      if (buffer) {
        const ext = media.split(".").pop().toLowerCase();

        if (ext === "webp") {
          await messenger.sendSticker(buffer);
        } else if (ext === "mp3" || ext === "opus") {
          await messenger.sendAudio(buffer);
        } else if (["jpg", "jpeg", "png"].includes(ext)) {
          await messenger.sendImage(buffer, text);
        } else if (["mp4", "mkv", "mov"].includes(ext)) {
          await messenger.sendVideo(buffer, text);
        } else {
          await messenger.sendDocument(buffer, media);
        }
      } else {
        console.error(`Media not found or failed to read: ${media}`);
      }
    } else {
      await messenger.sendText(text);
    }

    logTracking(`Respon Handler - ${remoteJid}`);
    return false;
  } catch (error) {
    console.error("Error processing message:", error);
  }
}

async function getMediaBuffer(mediaFileName) {
  const filePath = path.join(__dirname, "../database/media", mediaFileName);
  try {
    return await fs.readFile(filePath);
  } catch (error) {
    console.error(`Failed to read media file: ${filePath}`, error);
    return null;
  }
}

export default {
  name: "List Response",
  priority: 9,
  process,
};
