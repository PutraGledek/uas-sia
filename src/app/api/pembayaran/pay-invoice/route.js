import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req) {
  try {
    const { id_faktur } = await req.json();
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
    const id_akun = faktur.pesanan_pembelian?.id_akun || null;
    if (id_akun) {
      const akun = await prisma.akun.findUnique({ where: { id: id_akun } });
      const debet = 0;
      const kredit = Number(faktur.total_tagihan || 0);
      const saldoBaru = (akun?.total || 0) + debet - kredit;

      await prisma.jurnal.create({
        data: {
          id_akun,
          id_pesanan_pembelian: faktur.id_pesanan_pembelian || null,
          id_supplier: faktur.id_supplier || null,
          id_faktur: faktur.id,
          nama_jurnal_umum: `Pembayaran Faktur ${faktur.nomor_faktur}`,
          debet: debet,
          kredit: kredit,
        },
      });

      await prisma.akun.update({
        where: { id: id_akun },
        data: { total: saldoBaru },
      });

      await prisma.bukuBesar.create({
        data: {
          id_akun,
          id_pesanan_pembelian: faktur.id_pesanan_pembelian || null,
          id_supplier: faktur.id_supplier || null,
          id_faktur: faktur.id,
          nama_buku_besar: `Pembayaran Faktur ${faktur.nomor_faktur}`,
          debet: debet,
          kredit: kredit,
          saldo: saldoBaru,
        },
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
