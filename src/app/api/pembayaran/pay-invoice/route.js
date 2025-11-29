import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req) {
  try {
    const { id_faktur, beban_biaya } = await req.json();
    if (!id_faktur) {
      return NextResponse.json({ error: "id_faktur wajib diisi" }, { status: 400 });
    }

    const faktur = await prisma.faktur.findUnique({
      where: { id: id_faktur },
      include: {
        supplier: true,
        pesanan_pembelian: { include: { permintaan_pembelian: true } },
        penerimaan_barang: true,
      },
    });
    if (!faktur) {
      return NextResponse.json({ error: "Faktur tidak ditemukan" }, { status: 404 });
    }
    if (faktur.status_faktur === "PAID") {
      return NextResponse.json({ error: "Faktur sudah dibayar" }, { status: 400 });
    }

    const price = Number(faktur.pesanan_pembelian?.permintaan_pembelian?.harga ?? 0);
    const qty = Number(faktur.penerimaan_barang?.kuantitas ?? faktur.pesanan_pembelian?.permintaan_pembelian?.qty ?? 0);
    const extra = Number(beban_biaya ?? 0) || 0;
    const nominal = Number((faktur.total_tagihan ?? price * qty) || 0) + extra;

    // Create pembayaran record
    const payNo = `PAY-${String(Date.now()).slice(-6)}`;
    const pembayaran = await prisma.pembayaran.create({
      data: {
        invoice_pembayaran_hutang: payNo,
        nama_pembayaran_hutang: extra > 0 ? "Pembayaran Hutang + Beban Biaya" : "Pembayaran Hutang",
        nominal_pembayaran_hutang: nominal,
        faktur: { connect: { id: faktur.id } },
        supplier: faktur.id_supplier ? { connect: { id: faktur.id_supplier } } : undefined,
        pesanan_pembelian: faktur.id_pesanan_pembelian
          ? { connect: { id: faktur.id_pesanan_pembelian } }
          : undefined,
      },
    });

    // Update status faktur
    await prisma.faktur.update({ where: { id: faktur.id }, data: { status_faktur: "PAID" } });

    // Kurangi saldo hutang supplier
    if (faktur.id_supplier) {
      const currentSup = await prisma.supplier.findUnique({ where: { id: faktur.id_supplier } });
      const newSaldo = Math.max(0, (currentSup?.saldo_hutang || 0) - nominal);
      await prisma.supplier.update({ where: { id: faktur.id_supplier }, data: { saldo_hutang: newSaldo } });
    }

    // Jurnal & Buku Besar: kredit
    const akunTarget = await prisma.akun.findFirst({ where: { deleted_at: null } });
    if (akunTarget) {
      await prisma.jurnal.create({
        data: {
          nama_jurnal_umum: extra > 0 ? "Pembayaran Hutang + Beban Biaya" : "Pembayaran Hutang",
          debet: 0,
          kredit: nominal,
          akun: { connect: { id: akunTarget.id } },
          suppliers: faktur.id_supplier ? { connect: { id: faktur.id_supplier } } : undefined,
          pesanan_pembelian: faktur.id_pesanan_pembelian ? { connect: { id: faktur.id_pesanan_pembelian } } : undefined,
          faktur: { connect: { id: faktur.id } },
        },
      });

      const akun = await prisma.akun.findUnique({ where: { id: akunTarget.id } });
      const saldoBaru = Math.max(0, (akun?.total || 0) - nominal);
      await prisma.akun.update({ where: { id: akunTarget.id }, data: { total: saldoBaru } });
      await prisma.bukuBesar.create({
        data: {
          nama_buku_besar: "Pembayaran Hutang",
          debet: 0,
          kredit: nominal,
          saldo: saldoBaru,
          akun: { connect: { id: akunTarget.id } },
          suppliers: faktur.id_supplier ? { connect: { id: faktur.id_supplier } } : undefined,
          pesanan_pembelian: faktur.id_pesanan_pembelian ? { connect: { id: faktur.id_pesanan_pembelian } } : undefined,
          faktur: { connect: { id: faktur.id } },
        },
      });
    }

    return NextResponse.json({ ok: true, pembayaran });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
