import { PrismaClient } from '../generated/prisma/index.js'

const prisma = new PrismaClient()

async function main() {
  await prisma.role.createMany({
    data: [
      { name: 'Owner' },
      { name: 'User' }
    ],
  })

  await prisma.akun.createMany({
    data: [
      // 1 – ASET
      { kode: '1101', nama: 'Kas Besar', total: 0 },
      { kode: '1102', nama: 'Kas Kecil', total: 0 },
      { kode: '1110', nama: 'Bank', total: 0 },
      { kode: '1201', nama: 'Piutang Usaha', total: 0 },
      { kode: '1202', nama: 'Cadangan Kerugian Piutang', total: 0 },
      { kode: '1301', nama: 'Persediaan Barang Dagang', total: 0 },
      { kode: '1401', nama: 'Perlengkapan', total: 0 },
      { kode: '1501', nama: 'Tanah', total: 0 },
      { kode: '1502', nama: 'Bangunan', total: 0 },
      { kode: '1503', nama: 'Akumulasi Penyusutan Bangunan', total: 0 },
      { kode: '1601', nama: 'Kendaraan', total: 0 },
      { kode: '1602', nama: 'Akumulasi Penyusutan Kendaraan', total: 0 },

      // 2 – KEWAJIBAN
      { kode: '2101', nama: 'Utang Usaha', total: 0 },
      { kode: '2102', nama: 'Utang Pembelian', total: 0 },
      { kode: '2201', nama: 'Utang Bank', total: 0 },
      { kode: '2202', nama: 'Utang Pajak', total: 0 },
      { kode: '2301', nama: 'Pendapatan Diterima di Muka', total: 0 },

      // 3 – EKUITAS
      { kode: '3101', nama: 'Modal Pemilik', total: 0 },
      { kode: '3201', nama: 'Prive', total: 0 },
      { kode: '3301', nama: 'Laba Ditahan', total: 0 },

      // 4 – PENDAPATAN
      { kode: '4101', nama: 'Penjualan', total: 0 },
      { kode: '4102', nama: 'Retur Penjualan', total: 0 },
      { kode: '4201', nama: 'Pendapatan Jasa', total: 0 },

      // 5 – HPP & BEBAN
      { kode: '5101', nama: 'Harga Pokok Penjualan', total: 0 },
      { kode: '5201', nama: 'Beban Gaji', total: 0 },
      { kode: '5202', nama: 'Beban Listrik', total: 0 },
      { kode: '5203', nama: 'Beban Air', total: 0 },
      { kode: '5204', nama: 'Beban Sewa', total: 0 },
      { kode: '5205', nama: 'Beban Penyusutan', total: 0 },
    ],
    skipDuplicates: true,
  })
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e)
    prisma.$disconnect()
  })
