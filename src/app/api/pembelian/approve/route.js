import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { id_permintaan, id_supplier, userId, tipe_pembayaran = 'KREDIT', approved_role = 'Owner' } = await req.json();

  try {
    const permintaan = await prisma.permintaanPembelian.findUnique({
      where: { id: id_permintaan },
    });

    if (!permintaan) {
      return NextResponse.json({ error: 'Permintaan tidak ditemukan' }, { status: 404 });
    }

    // 1️⃣ Buat Pesanan Pembelian (PO) hasil approve
    const po = await prisma.pesananPembelian.create({
      data: {
        id_supplier: id_supplier,
        id_permintaan_pembelian: id_permintaan,
        invoice: `INV-${Date.now()}`,
        nama_pesanan: permintaan.nama_produk,
        total: permintaan.total,
        tipe_pembayaran: tipe_pembayaran === 'TUNAI' ? 'TUNAI' : 'KREDIT',
        nominal_pembayaran: 0,
        tanggal_jatuh_tempo: new Date(),
      },
    });

    if (po) {
      // 2️⃣ Insert otomatis ke penerimaan barang (status PENDING)
      await prisma.penerimaanBarang.create({
        data: {
          tanggal_penerimaan: new Date(),
          invoice_no: po.invoice,
          nama_produk: permintaan.nama_produk,
          kuantitas: permintaan.qty,
          status_pembayaran: tipe_pembayaran === 'TUNAI' ? 'TUNAI' : 'KREDIT',
          pesanan_pembelian: { connect: { id: po.id } },
        },
      });

      // 3️⃣ Tambahkan ke Activity Log (riwayat)
    await prisma.activityLog.create({
      data: {
        module: "pembelian",
        reference_id: id_permintaan,
        action: "APPROVED",
        description: `Approved by ${approved_role} - ${userId}; tipe ${tipe_pembayaran}`,
        created_by: userId,
      },
    });

      return NextResponse.json({ success: true, po });
    }
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Approval failed" }, { status: 500 });
  }
}
