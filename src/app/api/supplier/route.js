// src/app/api/supplier/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const suppliers = await prisma.supplier.findMany({
      where: { deleted_at: null },
      orderBy: { created_at: 'desc' },
    });

    const enriched = await Promise.all(
      suppliers.map(async (s) => {
        const fakturAgg = await prisma.faktur.aggregate({
          _sum: { total_tagihan: true },
          where: { id_supplier: s.id },
        });

        const pembayaranAgg = await prisma.pembayaran.aggregate({
          _sum: { nominal_pembayaran_hutang: true },
          where: {
            OR: [
              { id_supplier: s.id },
              { pesanan_pembelian: { id_supplier: s.id } },
            ],
          },
        });

        const totalTagihan = Number(fakturAgg._sum.total_tagihan || 0);
        const totalBayar = Number(pembayaranAgg._sum.nominal_pembayaran_hutang || 0);
        const saldo = totalTagihan - totalBayar;

        return { ...s, saldo_hutang: saldo };
      })
    );

    return NextResponse.json(enriched);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { nama, telp } = await req.json();
    if (!nama || telp === undefined) {
      return NextResponse.json({ error: 'nama, telp required' }, { status: 400 });
    }
    const data = await prisma.supplier.create({ data: { nama, telp, saldo_hutang: 0 } });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
