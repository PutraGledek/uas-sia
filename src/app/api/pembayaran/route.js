import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { postJournalEntry, COA } from '@/lib/accounts';

// GET all pembayaran
export async function GET() {
  try {
    const data = await prisma.pembayaran.findMany({
      orderBy: { created_at: 'desc' },
      include: {
        pesanan_pembelian: true,
        faktur: true,
        supplier: true,
      },
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// CREATE pembayaran
export async function POST(req) {
  try {
    const {
      id_pesanan_pembelian,
      nama_pembayaran_hutang,
      nominal_pembayaran_hutang,
      account_code,
    } = await req.json();

    if (!nama_pembayaran_hutang || nominal_pembayaran_hutang === undefined || !account_code) {
      return NextResponse.json(
        { error: 'nama_pembayaran_hutang, nominal_pembayaran_hutang, account_code required' },
        { status: 400 }
      );
    }

    // Buat Faktur OPEN dari pengeluaran lainnya
    const now = new Date();
    const y = String(now.getFullYear());
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const prefix = `EXP-${y}${m}${d}`;
    const todayCount = await prisma.faktur.count({ where: { nomor_faktur: { startsWith: prefix } } });
    const nomor_faktur = `${prefix}-${String(todayCount + 1).padStart(3, '0')}`;

    const faktur = await prisma.faktur.create({
      data: {
        nomor_faktur,
        id_pesanan_pembelian: id_pesanan_pembelian || null,
        id_penerimaan_barang: null,
        id_supplier: null,
        total_tagihan: Number(nominal_pembayaran_hutang),
        status_faktur: 'OPEN',
      },
    });

    // Jurnal akrual: Debit Beban (account_code), Kredit Utang Usaha
    await postJournalEntry(prisma, {
      kodeAkun: account_code,
      namaJurnal: nama_pembayaran_hutang,
      debet: Number(nominal_pembayaran_hutang || 0),
      kredit: 0,
      id_pesanan_pembelian: id_pesanan_pembelian || null,
      id_faktur: faktur.id,
    });
    await postJournalEntry(prisma, {
      kodeAkun: COA.UTANG_USAHA,
      namaJurnal: nama_pembayaran_hutang,
      debet: 0,
      kredit: Number(nominal_pembayaran_hutang || 0),
      id_pesanan_pembelian: id_pesanan_pembelian || null,
      id_faktur: faktur.id,
    });

    return NextResponse.json({ ok: true, faktur });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
