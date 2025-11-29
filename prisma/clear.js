import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function clearAll() {
  // Hapus data dari tabel anak ke induk untuk hindari konflik FK
  await prisma.pembayaran.deleteMany({});
  await prisma.bukuBesar.deleteMany({});
  await prisma.jurnal.deleteMany({});
  await prisma.faktur.deleteMany({});
  await prisma.penerimaanBarang.deleteMany({});
  await prisma.pesananPembelian.deleteMany({});
  await prisma.permintaanPembelian.deleteMany({});
  await prisma.supplier.deleteMany({});
  await prisma.akun.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.role.deleteMany({});
}

async function main() {
  try {
    await clearAll();
    console.log("Selesai menghapus semua data pada tabel.");
  } catch (err) {
    console.error("Gagal menghapus data:", err);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();
