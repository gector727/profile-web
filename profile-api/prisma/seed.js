import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const jadwalKuliah = [
  { hari: 'Senin', jam: '07.30–10.30', mataKuliah: 'Penjaminan Mutu Perangkat Lunak', ruangan: 'B-CLS-101', dosen: 'NIE' },
  { hari: 'Senin', jam: '10.30–13.30', mataKuliah: 'Manajemen Proyek', ruangan: 'KTT 1.17', dosen: 'PDM' },
  { hari: 'Senin', jam: '15.30–18.30', mataKuliah: 'Perancangan dan Pemrograman Web', ruangan: 'SWENG LAB', dosen: 'AJS' },
  { hari: 'Selasa', jam: '10.30–13.30', mataKuliah: 'Pemrograman Perangkat Bergerak', ruangan: 'DATA-AI LAB', dosen: 'PDM' },
  { hari: 'Selasa', jam: '14.30–17.30', mataKuliah: 'Perancangan dan Pemrograman Web', ruangan: 'KTT 1.17', dosen: 'AJS' },
  { hari: 'Rabu', jam: '08.30–10.30', mataKuliah: 'Wawasan Global TIK', ruangan: 'KTT 1.16', dosen: 'AJS' },
  { hari: 'Rabu', jam: '15.30–17.30', mataKuliah: 'Kewirausahaan', ruangan: 'KTT A-1.06', dosen: 'AFC' },
  { hari: 'Kamis', jam: '07.30–10.30', mataKuliah: 'Pengalaman Pengguna (UX)', ruangan: 'KTT 1.17', dosen: 'AJS' },
  { hari: 'Kamis', jam: '12.30–15.30', mataKuliah: 'Pemrograman Perangkat Bergerak', ruangan: 'KTT 1.09', dosen: 'PDM' },
  { hari: 'Jumat', jam: '09.30–11.30', mataKuliah: 'Kewarganegaraan (PKN)', ruangan: 'KTT 1.08', dosen: 'MSC' },
];

try {
  for (const jadwal of jadwalKuliah) {
    await prisma.jadwal.upsert({
      where: { hari_jam: { hari: jadwal.hari, jam: jadwal.jam } },
      update: {},
      create: jadwal,
    });
  }
  console.log(`${jadwalKuliah.length} jadwal awal berhasil disimpan.`);
} finally {
  await prisma.$disconnect();
}
