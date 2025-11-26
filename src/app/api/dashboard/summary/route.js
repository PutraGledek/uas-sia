import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const [totalPO, totalSupplier, totalPembayaranAgg, openFaktur] = await Promise.all([
      prisma.pesananPembelian.count(),
      prisma.supplier.count({ where: { deleted_at: null } }),
      prisma.pembayaran.aggregate({ _sum: { nominal_pembayaran_hutang: true } }),
      prisma.faktur.findMany({ where: { status_faktur: 'OPEN' }, select: { total_tagihan: true } }),
    ]);

    const totalPembayaran = Number(totalPembayaranAgg._sum.nominal_pembayaran_hutang || 0);
    const totalHutang = openFaktur.reduce((acc, f) => acc + Number(f.total_tagihan || 0), 0);

    const monthly = await prisma.pesananPembelian.groupBy({
      by: ['created_at'],
      _sum: { total: true },
    });

    const chart = monthly
      .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
      .map((m) => ({
        month: new Date(m.created_at).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }),
        total: Number(m._sum.total || 0),
      }));

    return NextResponse.json({
      summary: {
        totalPO,
        totalHutang,
        totalPembayaran,
        totalSupplier,
      },
      chart,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
