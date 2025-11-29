import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { id_penerimaan } = await req.json();

    // Ambil data penerimaan barang
    const penerimaan = await prisma.penerimaanBarang.findUnique({
      where: { id: id_penerimaan },
      include: {
        pesanan_pembelian: {
          include: { supplier: true, permintaan_pembelian: true }
        },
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

    // Generate nomor faktur dari inisial supplier + angka sederhana
    const supplierName = penerimaan.pesanan_pembelian?.supplier?.nama || "SUP";
    const initials = supplierName
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 3);
    const seq = String(Date.now()).slice(-6);
    const nomorFaktur = `${initials}-${seq}`;

    // Buat faktur
    const price = penerimaan.pesanan_pembelian?.permintaan_pembelian?.harga || 0;
    const qty = penerimaan.kuantitas || penerimaan.pesanan_pembelian?.permintaan_pembelian?.qty || 0;
    const totalTagihan = price * qty;

    const faktur = await prisma.faktur.create({
      data: {
        nomor_faktur: nomorFaktur,
        id_pesanan_pembelian: penerimaan.id_pesanan_pembelian,
        id_penerimaan_barang: penerimaan.id,
        id_supplier: penerimaan.pesanan_pembelian.id_supplier,
        total_tagihan: totalTagihan,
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

    const fakturFull = await prisma.faktur.findUnique({
      where: { id: faktur.id },
      include: {
        supplier: true,
        pesanan_pembelian: { include: { permintaan_pembelian: true } },
        penerimaan_barang: true,
      },
    });

    return NextResponse.json(fakturFull);

  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
