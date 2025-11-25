import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const data = await prisma.pesananPembelian.findMany({
      where: {
        permintaan_pembelian: {
          status: "APPROVED",
        },
      },
      orderBy: { created_at: "desc" },
      include: {
        supplier: true,
        permintaan_pembelian: true,
      },
    });

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
