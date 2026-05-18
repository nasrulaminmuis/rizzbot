import moment from 'moment-timezone';

/**
 * Time formatting
 */
function formatDuration(lastChat) {
  const diff = moment().diff(moment(lastChat), 'seconds');
  if (diff < 60) return `${diff} detik yang lalu`;
  if (diff < 3600) return `${Math.floor(diff / 60)} menit yang lalu`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} jam yang lalu`;
  return moment(lastChat).format('DD MMM YYYY, HH:mm');
}

const getCurrentDate = () => moment().tz('Asia/Jakarta').format('DD MMMM YYYY');
const getCurrentTime = () => moment().tz('Asia/Jakarta').format('HH:mm:ss');

const getGreeting = () => {
  const h = moment().tz('Asia/Jakarta').hour();
  if (h < 11) return 'Pagi';
  if (h < 15) return 'Siang';
  if (h < 19) return 'Sore';
  return 'Malam';
};

const getHari = () => moment().locale('id').format('dddd');

const convertTime = (timeStr) => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  const now = moment().tz('Asia/Jakarta');
  let target = moment().tz('Asia/Jakarta').set({ hour: hours, minute: minutes, second: 0, millisecond: 0 });

  if (target.isBefore(now)) {
    target.add(1, 'day');
  }
  return target;
};

const getTimeRemaining = (targetTime) => {
  const now = moment().tz('Asia/Jakarta');
  const diff = targetTime.diff(now);
  const duration = moment.duration(diff);
  return {
    hours: Math.floor(duration.asHours()),
    minutes: duration.minutes(),
    seconds: duration.seconds()
  };
};

const formatRemainingTime = (ms) => {
  const duration = moment.duration(ms);
  const h = Math.floor(duration.asHours());
  const m = duration.minutes();
  const s = duration.seconds();
  return `${h > 0 ? h + 'j ' : ''}${m > 0 ? m + 'm ' : ''}${s}s`;
};

const selisihHari = (expiredTimestamp) => {
  const now = moment().tz('Asia/Jakarta');
  const expired = moment(expiredTimestamp).tz('Asia/Jakarta');
  const diff = expired.diff(now, 'days');
  const hours = expired.diff(now, 'hours') % 24;
  const minutes = expired.diff(now, 'minutes') % 60;

  if (diff > 0) {
    return `${diff} hari ${hours} jam ${minutes} menit lagi`;
  } else if (hours > 0 || minutes > 0) {
    return `${hours} jam ${minutes} menit lagi`;
  } else {
    return 'Sudah Habis';
  }
};

const hariini = () => moment().tz('Asia/Jakarta').format('YYYY-MM-DD');

export {
  formatDuration,
  getCurrentDate,
  getCurrentTime,
  getGreeting,
  getHari,
  convertTime,
  getTimeRemaining,
  formatRemainingTime,
  selisihHari,
  hariini
};
