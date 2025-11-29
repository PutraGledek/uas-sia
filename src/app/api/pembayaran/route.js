import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET all pembayaran
export async function GET() {
  try {
    const data = await prisma.pembayaran.findMany({
      orderBy: { created_at: 'desc' },
      include: {
        pesanan_pembelian: true,
        supplier: true,
        faktur: true,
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
      invoice_pembayaran_hutang,
      nama_pembayaran_hutang,
      nominal_pembayaran_hutang,
    } = await req.json();

    // Validation
    if (
      !invoice_pembayaran_hutang ||
      !nama_pembayaran_hutang ||
      nominal_pembayaran_hutang === undefined
    ) {
      return NextResponse.json(
        { error: 'invoice_pembayaran_hutang, nama_pembayaran_hutang, nominal_pembayaran_hutang required' },
        { status: 400 }
      );
    }

    const data = await prisma.pembayaran.create({
      data: {
        id_pesanan_pembelian: id_pesanan_pembelian || null,
        invoice_pembayaran_hutang,
        nama_pembayaran_hutang,
        nominal_pembayaran_hutang: Number(nominal_pembayaran_hutang),
      },
      include: {
        pesanan_pembelian: true,
      },
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
