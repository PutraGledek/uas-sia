export const COA = {
  KAS_BESAR: '1101',
  KAS_KECIL: '1102',
  BANK: '1110',
  PIUTANG: '1201',
  CKP: '1202',
  PERSEDIAAN: '1301',
  PERLENGKAPAN: '1401',
  TANAH: '1501',
  BANGUNAN: '1502',
  AKUM_BANGUNAN: '1503',
  KENDARAAN: '1601',
  AKUM_KENDARAAN: '1602',
  UTANG_USAHA: '2101',
  UTANG_PEMBELIAN: '2102',
  UTANG_BANK: '2201',
  UTANG_PAJAK: '2202',
  PEND_MUKA: '2301',
  MODAL: '3101',
  PRIVE: '3201',
  LABA_DITAHAN: '3301',
  PENJUALAN: '4101',
  RETUR_PENJUALAN: '4102',
  PENDAPATAN_JASA: '4201',
  HPP: '5101',
  BEBAN_GAJI: '5201',
  BEBAN_LISTRIK: '5202',
  BEBAN_AIR: '5203',
  BEBAN_SEWA: '5204',
  BEBAN_PENYUSUTAN: '5205',
};

export async function resolveAkunId(prisma, kode, defaultNama = '') {
  const exists = await prisma.akun.findUnique({ where: { kode } });
  if (exists) return exists.id;
  const created = await prisma.akun.create({ data: { kode, nama: defaultNama || `Akun ${kode}`, total: 0 } });
  return created.id;
}

export async function postJournalEntry(prisma, {
  kodeAkun,
  namaJurnal,
  debet = 0,
  kredit = 0,
  id_pesanan_pembelian = null,
  id_supplier = null,
  id_faktur = null,
}) {
  return await prisma.$transaction(async (tx) => {
    const akun = await tx.akun.findUnique({ where: { kode: kodeAkun } });
    const akunId = akun ? akun.id : await resolveAkunId(tx, kodeAkun);
    const jurnal = await tx.jurnal.create({
      data: {
        akun: { connect: { id: akunId } },
        ...(id_pesanan_pembelian ? { pesanan_pembelian: { connect: { id: id_pesanan_pembelian } } } : {}),
        ...(id_supplier ? { suppliers: { connect: { id: id_supplier } } } : {}),
        ...(id_faktur ? { faktur: { connect: { id: id_faktur } } } : {}),
        nama_jurnal_umum: namaJurnal,
        debet: Number(debet || 0),
        kredit: Number(kredit || 0),
      },
    });
    const saldoBaru = (akun?.total || 0) + Number(debet || 0) - Number(kredit || 0);
    await tx.akun.update({ where: { id: akunId }, data: { total: saldoBaru } });
    await tx.bukuBesar.create({
      data: {
        akun: { connect: { id: akunId } },
        ...(id_pesanan_pembelian ? { pesanan_pembelian: { connect: { id: id_pesanan_pembelian } } } : {}),
        ...(id_supplier ? { suppliers: { connect: { id: id_supplier } } } : {}),
        ...(id_faktur ? { faktur: { connect: { id: id_faktur } } } : {}),
        nama_buku_besar: namaJurnal,
        debet: Number(debet || 0),
        kredit: Number(kredit || 0),
        saldo: saldoBaru,
      },
    });
    return jurnal;
  });
}
