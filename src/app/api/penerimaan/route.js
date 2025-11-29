import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const data = await prisma.penerimaanBarang.findMany({
      include: {
        pesanan_pembelian: {
          include: {
            supplier: true,
          },
        },
      },
      orderBy: { created_at: "desc" },
    });

    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed fetch penerimaan" }, { status: 500 });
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

    if (!invoice_no || !nama_produk || typeof kuantitas !== 'text') {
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
        status_pembayaran: status_pembayaran ?? "Belum Dibayar",
        tanggal_penerimaan: tanggal_penerimaan ? new Date(tanggal_penerimaan) : new Date(),
      },
    });

    // update status pembelian -> RECEIVED
    await prisma.pesananPembelian.update({
      where: { id: id_pesanan_pembelian },
      data: { status: "RECEIVED" },
    });

    return NextResponse.json(created);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
