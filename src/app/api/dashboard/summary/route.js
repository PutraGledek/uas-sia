import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const [totalPO, totalSupplier, pembayaranAgg, hutangAgg, pos] = await Promise.all([
      prisma.pesananPembelian.count(),
      prisma.supplier.count({ where: { deleted_at: null } }),
      prisma.pembayaran.aggregate({ _sum: { nominal_pembayaran_hutang: true } }),
      prisma.supplier.aggregate({ where: { deleted_at: null }, _sum: { saldo_hutang: true } }),
      prisma.pesananPembelian.findMany({ select: { created_at: true, total: true } }),
    ]);

    const totalPembayaran = pembayaranAgg._sum.nominal_pembayaran_hutang || 0;
    const totalHutang = hutangAgg._sum.saldo_hutang || 0;

    const byMonth = new Map();
    for (const po of pos) {
      const d = new Date(po.created_at);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      byMonth.set(key, (byMonth.get(key) || 0) + (Number(po.total) || 0));
    }

    const chart = Array.from(byMonth.entries())
      .sort((a, b) => (a[0] < b[0] ? -1 : 1))
      .map(([month, total]) => ({ month, total }));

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
