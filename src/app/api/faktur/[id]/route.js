import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const { id } = params;

  const faktur = await prisma.faktur.findUnique({
    where: { id },
    include: {
      supplier: true,
      pesanan_pembelian: true,
      penerimaan_barang: true,
      pembayaran: true,
      jurnal: true
    }
  });

  if (!faktur)
    return NextResponse.json({ message: "Not found" }, { status: 404 });

  return NextResponse.json(faktur);
}
