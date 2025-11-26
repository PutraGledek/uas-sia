import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { id_penerimaan } = await req.json();

    const accepted = await prisma.activityLog.findFirst({
      where: { module: 'penerimaan', action: 'ACCEPTED', reference_id: id_penerimaan },
    });

    if (!accepted) {
      return NextResponse.json(
        { message: 'Penerimaan belum di-accept' },
        { status: 400 }
      );
    }

    // Ambil data penerimaan barang
    const penerimaan = await prisma.penerimaanBarang.findUnique({
      where: { id: id_penerimaan },
      include: {
        pesanan_pembelian: true,
      }
    });

    if (!penerimaan) {
      return NextResponse.json(
        { message: "Penerimaan tidak ditemukan" },
        { status: 404 }
      );
    }

    // Cek apakah faktur sudah dibuat
    const existing = await prisma.faktur.findFirst({
      where: { id_penerimaan_barang: id_penerimaan }
    });

    if (existing) {
      return NextResponse.json(
        { message: "Faktur sudah dibuat sebelumnya" },
        { status: 400 }
      );
    }

    // Generate nomor faktur
    const nomorFaktur = `FK-${Date.now()}`;

    // Buat faktur
    const faktur = await prisma.faktur.create({
      data: {
        nomor_faktur: nomorFaktur,
        id_pesanan_pembelian: penerimaan.id_pesanan_pembelian,
        id_penerimaan_barang: penerimaan.id,
        id_supplier: penerimaan.pesanan_pembelian.id_supplier,
        total_tagihan: penerimaan.pesanan_pembelian.total,
        status_faktur: "OPEN",
      }
    });

    // Activity Log
    await prisma.activityLog.create({
      data: {
        module: "faktur",
        reference_id: faktur.id,
        action: "CREATED",
        description: `Faktur dibuat dari penerimaan ${penerimaan.id}`,
        created_by: "system"
      }
    });

    return NextResponse.json(faktur);

  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
