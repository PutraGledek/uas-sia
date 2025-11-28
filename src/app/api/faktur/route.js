import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');

  const where = status ? { status_faktur: status.toUpperCase() } : {};

  const faktur = await prisma.faktur.findMany({
    where,
    orderBy: { created_at: "desc" },
    include: {
      supplier: true,
      pesanan_pembelian: { include: { permintaan_pembelian: true } },
      penerimaan_barang: true,
      jurnal: true,
    }
  });

  return NextResponse.json(faktur);
}
