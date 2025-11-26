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
        pesanan_pembelian: { include: { supplier: true, permintaan_pembelian: true } },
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

    // Ambil approver dari riwayat pembelian (APPROVED di permintaan terkait)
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
      nomor_faktur: faktur.nomor_faktur,
      no_penerimaan: penerimaan.id,
      nama_supplier: penerimaan.pesanan_pembelian?.supplier?.nama || null,
      approved_by: approvedLog?.created_by || null,
      approved_desc: approvedLog?.description || null,
      tanggal_faktur: faktur.created_at,
      id_pesanan_pembelian: penerimaan.pesanan_pembelian?.id || null,
      nama_produk: penerimaan.pesanan_pembelian?.permintaan_pembelian?.nama_produk || penerimaan.nama_produk,
      harga_satuan: penerimaan.pesanan_pembelian?.permintaan_pembelian?.harga || null,
      qty: penerimaan.pesanan_pembelian?.permintaan_pembelian?.qty || penerimaan.kuantitas,
      total_harga: faktur.total_tagihan,
      tipe_pembayaran: penerimaan.status_pembayaran,
    };

    return NextResponse.json({ ...faktur, details });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
