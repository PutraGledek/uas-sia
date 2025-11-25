import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { id_permintaan, id_supplier, userId } = await req.json();

  try {
    // 1️⃣ Buat Pesanan Pembelian (PO) hasil approve
    const po = await prisma.pesananPembelian.create({
      data: {
        id_supplier: id_supplier,
        id_permintaan_pembelian: id_permintaan,
        invoice: `INV-${Date.now()}`,
        nama_pesanan: "Pesanan Pembelian",
        total: 0, // nanti hitung sesuai kebutuhan
        tipe_pembayaran: "KREDIT",
        nominal_pembayaran: 0,
        tanggal_jatuh_tempo: new Date(),
      },
    });

    if (po) {
      // 2️⃣ Insert otomatis ke penerimaan barang (status PENDING)
      await prisma.penerimaanBarang.create({
        data: {
          // id_pesanan_pembelian: po.id,
          tanggal_penerimaan: new Date(),
          invoice_no: po.invoice,
          nama_produk: po.nama_pesanan,
          kuantitas: 0,
          status_pembayaran: "KREDIT",
          pesanan_pembelian: {
            connect: { id: po.id }
          }
        },
      });

      // 3️⃣ Tambahkan ke Activity Log (riwayat)
      await prisma.activityLog.create({
        data: {
          module: "pembelian",
          reference_id: po.id,
          action: "APPROVED",
          description: `Pesanan pembelian berhasil di-approve dan diteruskan ke penerimaan barang.`,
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
