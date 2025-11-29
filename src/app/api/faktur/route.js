import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const faktur = await prisma.faktur.findMany({
    orderBy: { created_at: "desc" },
    include: {
      supplier: true,
      pesanan_pembelian: { include: { permintaan_pembelian: true } },
      penerimaan_barang: true
    }
  });

  const enriched = faktur.map((f) => {
    const harga = Number(f?.pesanan_pembelian?.permintaan_pembelian?.harga ?? 0);
    const qty = Number(f?.penerimaan_barang?.kuantitas ?? f?.pesanan_pembelian?.permintaan_pembelian?.qty ?? 0);
    const total = Number((f?.total_tagihan ?? harga * qty) || 0);
    return { ...f, total_tagihan: total };
  });

  return NextResponse.json(enriched);
}
