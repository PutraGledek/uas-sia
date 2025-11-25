import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET all pesanan pembelian
export async function GET() {
  try {
    const data = await prisma.permintaanPembelian.findMany({
      where: {
        deleted_at: null, // ⬅ yang sudah di-reject tidak akan muncul
        pesanan_pembelian: { none: {} },
      },
      include: { supplier: true },
    });

    return NextResponse.json(data);
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Failed get pembelian list" },
      { status: 500 }
    );
  }
}
