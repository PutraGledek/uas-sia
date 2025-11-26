import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');

    // Kumpulkan ID yang sudah ACCEPTED/REJECTED dari ActivityLog
    const acceptedLogs = await prisma.activityLog.findMany({
      where: { module: 'penerimaan', action: 'ACCEPTED' },
      select: { reference_id: true },
    });
    const rejectedLogs = await prisma.activityLog.findMany({
      where: { module: 'penerimaan', action: 'REJECTED' },
      select: { reference_id: true },
    });

    const acceptedIds = acceptedLogs.map(l => l.reference_id);
    const rejectedIds = rejectedLogs.map(l => l.reference_id);

    let where = { faktur: { none: {} } };

    if (status === 'accepted') {
      // Tampilkan hanya penerimaan yang sudah accepted dan belum punya faktur
      where = { id: { in: acceptedIds }, faktur: { none: {} } };
    } else {
      // Tampilkan pending saja: belum accepted/rejected dan belum punya faktur
      const exclude = [...acceptedIds, ...rejectedIds];
      where = exclude.length > 0 ? { id: { notIn: exclude }, faktur: { none: {} } } : { faktur: { none: {} } };
    }

    const data = await prisma.penerimaanBarang.findMany({
      where,
      include: {
        pesanan_pembelian: { include: { supplier: true } },
      },
      orderBy: { created_at: 'desc' },
    });

    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed fetch penerimaan' }, { status: 500 });
  }
}


export async function POST(req) {
  try {
    const {
      id_pesanan_pembelian,
      invoice_no,
      nama_produk,
      kuantitas,
      status_pembayaran,
      tanggal_penerimaan,
    } = await req.json();

    if (!invoice_no || !nama_produk || typeof kuantitas !== 'number') {
      return NextResponse.json(
        { error: 'Missing required fields: invoice_no, nama_produk, kuantitas' },
        { status: 400 }
      );
    }

    const created = await prisma.penerimaanBarang.create({
      data: {
        id_pesanan_pembelian,
        invoice_no,
        nama_produk,
        kuantitas,
        status_pembayaran: status_pembayaran ?? "KREDIT",
        tanggal_penerimaan: tanggal_penerimaan ? new Date(tanggal_penerimaan) : new Date(),
      },
    });

    return NextResponse.json(created);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
