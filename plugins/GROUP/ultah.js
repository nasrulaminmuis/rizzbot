import { findUser, updateUser, addUser } from '../../lib/users.js';

async function handle(sock, m, messenger) {
  if (!m.content) {
    return await messenger.reply(
      `🎂 *Set Tanggal Ulang Tahun*\n\nFormat:\n.ultah Tanggal-Bulan-Tahun\n\nContoh:\n.ultah 12-05-2000`
    );
  }

  const birthday = m.content.trim();

  // validasi format DD-MM-YYYY
  const regex = /^\d{1,2}-\d{1,2}-\d{4}$/;
  if (!regex.test(birthday)) {
    return await messenger.reply(
      `◦ Format salah!\nGunakan format *Tanggal-Bulan-Tahun*\nContoh: .ultah 12-05-2000`
    );
  }

  const [dayStr, monthStr, yearStr] = birthday.split('-');
  const day = parseInt(dayStr);
  const month = parseInt(monthStr);
  const year = parseInt(yearStr);

  // validasi tahun
  const currentYear = new Date().getFullYear();
  if (year < 1900 || year > currentYear) {
    return await messenger.reply(
      `◦ Tahun tidak valid!\nTahun harus antara *1900 - ${currentYear}*.`
    );
  }

  // validasi bulan
  if (month < 1 || month > 12) {
    return await messenger.reply(`◦ Bulan tidak valid!\nBulan harus antara *1 - 12*.`, true, 'INFO');
  }

  // validasi tanggal
  const maxDay = new Date(year, month, 0).getDate();
  if (day < 1 || day > maxDay) {
    return await messenger.reply(
      `◦ Tanggal tidak valid!\nTanggal harus antara *1 - ${maxDay}* untuk bulan ${month}.`
    );
  }

  const formattedBirthday = `${String(day).padStart(2, '0')}-${String(month).padStart(2, '0')}`;

  const dataUsers = await findUser(m.senderLid);

  if (dataUsers) {
    await updateUser(m.senderLid, {
      birthday: formattedBirthday,
      birthYear: year,
    });

    return await messenger.reply(
      `🎉 Tanggal ulang tahun kamu berhasil disimpan!\n📅 ${formattedBirthday}-${year}`
    );
  } else {
    await addUser(m.senderLid, {
      birthday: formattedBirthday,
      birthYear: year,
    });

    return await messenger.reply(
      `🎉 Data kamu berhasil dibuat!\n📅 Ulang tahun: ${formattedBirthday}-${year}`
    );
  }
}

export default {
  name: "Birthday",
  Description: "Menambahkan atau mengecek ulang tahun.",
  handle,
  Commands: ["ulang tahun", "ultah"],
  isGroup: true,
};
