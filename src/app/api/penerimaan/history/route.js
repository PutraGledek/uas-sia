import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const history = await prisma.activityLog.findMany({
      where: { module: 'penerimaan' },
      orderBy: { created_at: 'desc' },
    });

    const enriched = await Promise.all(
      history.map(async (h) => {
        const penerimaan = await prisma.penerimaanBarang.findUnique({
          where: { id: h.reference_id },
          include: {
            pesanan_pembelian: { include: { supplier: true, permintaan_pembelian: true } },
          },
        });
        const supplier = penerimaan?.pesanan_pembelian?.supplier?.nama ?? null;
        const nama_produk = penerimaan?.nama_produk ?? penerimaan?.pesanan_pembelian?.permintaan_pembelian?.nama_produk ?? null;
        const total = penerimaan?.pesanan_pembelian?.permintaan_pembelian?.total ?? penerimaan?.pesanan_pembelian?.total ?? null;
        return { ...h, supplier, nama_produk, total };
      })
    );

    return NextResponse.json(enriched);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
