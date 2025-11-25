import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * Get all permintaan
 * @returns {Promise<NextResponse>}
 */
export async function GET() {
    try {
        const data = await prisma.permintaanPembelian.findMany({
            where: { deleted_at: null },
            orderBy: { created_at: 'desc' },
            include: { supplier: true },
        });

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

/**
 * Create a new permintaan
 * @returns {Promise<NextResponse>}
 */
export async function POST(req) {
  try {
    const { nama_produk, harga, id_supplier, qty } = await req.json();

    const hargaInt = Number(harga);
    const qtyInt = Number(qty);
    const total = hargaInt * qtyInt;

    const data = await prisma.permintaanPembelian.create({
      data: { nama_produk, harga: hargaInt, id_supplier, qty: qtyInt, total },
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
