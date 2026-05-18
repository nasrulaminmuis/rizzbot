import schedule from 'node-schedule';
import mess from '../strings.js';
import config from '../config.js';
import { exec } from 'child_process';
import { logWithTime } from './utils.js';

const STATUS_SCHEDULED = config.scheduled || false;

async function updateSocket(newSock) {
  if (!STATUS_SCHEDULED) return;
  Object.keys(schedule.scheduledJobs).forEach((jobName) => {
    schedule.scheduledJobs[jobName].cancel();
  });
  await rescheduleGroups(newSock);
  if (config.midnight_restart) {
    await restaringServer();
  }
}

async function rescheduleGroups(sock) {
  let schedules = {};
  try {
    const { getDb, safeJsonParse } = await import('./database.js');
    const db = getDb();
    const rows = db.prepare('SELECT * FROM participants').all();
    for (const row of rows) {
      schedules[row.id] = safeJsonParse(row.data, {});
    }
  } catch (err) {
    return;
  }

  for (const [groupId, groupData] of Object.entries(schedules)) {
    if (groupData.openTime) {
      const [hour, minute] = groupData.openTime.split(':').map(Number);
      const schedulePattern = `${minute} ${hour} * * *`;
      schedule.scheduleJob(`open-\${groupId}`, schedulePattern, () => openGroup(sock, groupId));
    }
    if (groupData.closeTime) {
      const [hour, minute] = groupData.closeTime.split(':').map(Number);
      const schedulePattern = `${minute} ${hour} * * *`;
      schedule.scheduleJob(`close-\${groupId}`, schedulePattern, () => closeGroup(sock, groupId));
    }
  }
}

async function restaringServer() {
  schedule.scheduleJob('restart-server', '0 0 * * *', async () => {
    logWithTime('System', 'Memulai ulang sistem otomatis ...');
    exec('node index');
  });
}

async function closeGroup(sock, groupId) {
  try {
    await sock.groupSettingUpdate(groupId, 'announcement');
    await sock.sendMessage(groupId, { text: mess.action.grub_close });
  } catch (e) {
    // Ignore
  }

}

async function openGroup(sock, groupId) {
  try {
    await sock.groupSettingUpdate(groupId, 'not_announcement');
    await sock.sendMessage(groupId, { text: mess.action.grub_open });
  } catch (e) {
    // Ignore
  }

}

export { updateSocket, rescheduleGroups };
