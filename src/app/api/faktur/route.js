import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const faktur = await prisma.faktur.findMany({
    orderBy: { created_at: "desc" },
    include: {
      supplier: true,
      pesanan_pembelian: true,
      penerimaan_barang: true
    }
  });

  return NextResponse.json(faktur);
}
