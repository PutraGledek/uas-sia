import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { COA, postJournalEntry } from '@/lib/accounts';

export async function POST(req) {
  try {
    const { id_faktur, account_code } = await req.json();
    if (!id_faktur) {
      return NextResponse.json({ error: 'id_faktur required' }, { status: 400 });
    }

    const faktur = await prisma.faktur.findUnique({
      where: { id: id_faktur },
      include: { pesanan_pembelian: true, supplier: true }
    });
    if (!faktur) return NextResponse.json({ error: 'Faktur not found' }, { status: 404 });
    if (faktur.status_faktur !== 'OPEN') {
      return NextResponse.json({ error: 'Faktur already paid or canceled' }, { status: 400 });
    }

    const invoiceCode = `PAY-${Date.now()}`;

    const payment = await prisma.pembayaran.create({
      data: {
        id_faktur: faktur.id,
        id_pesanan_pembelian: faktur.id_pesanan_pembelian || null,
        id_supplier: faktur.id_supplier || null,
        invoice_pembayaran_hutang: invoiceCode,
        nama_pembayaran_hutang: 'Pembayaran Faktur',
        nominal_pembayaran_hutang: Number(faktur.total_tagihan || 0),
      },
    });

    await prisma.faktur.update({
      where: { id: faktur.id },
      data: { status_faktur: 'PAID' },
    });

    await prisma.activityLog.create({
      data: {
        module: 'pembayaran',
        reference_id: payment.id,
        action: 'CREATED',
        description: `Pembayaran untuk faktur ${faktur.nomor_faktur}`,
        created_by: 'system',
      },
    });

    // Tambah Jurnal & Buku Besar untuk pembayaran
    await postJournalEntry(prisma, {
      kodeAkun: COA.UTANG_USAHA,
      namaJurnal: `Pelunasan hutang faktur ${faktur.nomor_faktur}`,
      debet: Number(faktur.total_tagihan || 0),
      kredit: 0,
      id_pesanan_pembelian: faktur.id_pesanan_pembelian || null,
      id_supplier: faktur.id_supplier || null,
      id_faktur: faktur.id,
    });

    await postJournalEntry(prisma, {
      kodeAkun: account_code === '1101' ? COA.KAS_BESAR : COA.BANK,
      namaJurnal: `Pembayaran faktur ${faktur.nomor_faktur}`,
      debet: 0,
      kredit: Number(faktur.total_tagihan || 0),
      id_pesanan_pembelian: faktur.id_pesanan_pembelian || null,
      id_supplier: faktur.id_supplier || null,
      id_faktur: faktur.id,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
