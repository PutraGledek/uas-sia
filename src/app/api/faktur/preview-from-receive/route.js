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

    const penerimaan = await prisma.penerimaanBarang.findUnique({
      where: { id: id_penerimaan },
      include: {
        pesanan_pembelian: { include: { supplier: true, permintaan_pembelian: true } },
      }
    });
    if (!penerimaan) {
      return NextResponse.json({ message: 'Penerimaan tidak ditemukan' }, { status: 404 });
    }

    let approvedLog = null;
    if (penerimaan.pesanan_pembelian?.id_permintaan_pembelian) {
      approvedLog = await prisma.activityLog.findFirst({
        where: {
          module: 'pembelian',
          action: 'APPROVED',
          reference_id: penerimaan.pesanan_pembelian.id_permintaan_pembelian,
        },
        orderBy: { created_at: 'desc' },
      });
    }

    const details = {
      nomor_faktur: null,
      no_penerimaan: penerimaan.id,
      nama_supplier: penerimaan.pesanan_pembelian?.supplier?.nama || null,
      approved_by: approvedLog?.created_by || null,
      approved_desc: approvedLog?.description || null,
      tanggal_faktur: new Date(),
      id_pesanan_pembelian: penerimaan.pesanan_pembelian?.id || null,
      nama_produk: penerimaan.pesanan_pembelian?.permintaan_pembelian?.nama_produk || penerimaan.nama_produk,
      harga_satuan: penerimaan.pesanan_pembelian?.permintaan_pembelian?.harga || null,
      qty: penerimaan.pesanan_pembelian?.permintaan_pembelian?.qty || penerimaan.kuantitas,
      total_harga: penerimaan.pesanan_pembelian?.total || null,
      tipe_pembayaran: penerimaan.status_pembayaran,
    };

    return NextResponse.json({ preview: true, details });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}
