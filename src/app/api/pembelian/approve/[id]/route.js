import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req) {
  const { id } = req.params; // id = id permintaan pembelian
  const { userId } = await req.json(); // id user yang melakukan approve (owner)

  try {
    const permintaan = await prisma.permintaanPembelian.findUnique({
      where: { id },
      include: { supplier: true },
    });

    if (!permintaan) {
      return NextResponse.json({ error: "Permintaan tidak ditemukan" }, { status: 404 });
    }

    // 🔹 INSERT ke PESANAN PEMBELIAN
    const pesanan = await prisma.pesananPembelian.create({
      data: {
        id_supplier: permintaan.id_supplier,
        id_permintaan_pembelian: permintaan.id,
        nama_pesanan: permintaan.nama_produk,
        invoice: `INV-PO-${Date.now()}`,
        total: permintaan.total,
        tipe_pembayaran: "KREDIT",
        nominal_pembayaran: 0,
        tanggal_jatuh_tempo: new Date(),
      },
    });

    // 🔹 INSERT OTOMATIS ke PENERIMAAN BARANG
    await prisma.penerimaanBarang.create({
      data: {
        id_pesanan_pembelian: pesanan.id,
        tanggal_penerimaan: new Date(),
        invoice_no: pesanan.invoice,
        nama_produk: permintaan.nama_produk,
        kuantitas: permintaan.kuantitas ?? 0,
        status_pembayaran: "KREDIT",
        status: "PENDING",   // ⭐ Default status menunggu barang datang
      },
    });

    // 🔹 INSERT ke HISTORY / RIWAYAT
    await prisma.history.create({
      data: {
        id_pesanan_pembelian: pesanan.id,
        aksi: "APPROVE",
        catatan: "Disetujui Owner",
        userId,  // opsional jika ingin menyimpan siapa yang menyetujui
      },
    });

    return NextResponse.json({
      message: "Pesanan pembelian berhasil disetujui",
      pesanan,
    });

  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Failed approve pembelian" }, { status: 500 });
  }
}
