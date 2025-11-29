import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req, { params }) {
  try {
    let id = params?.id;
    if (!id) {
      const url = new URL(req.url);
      const m = url.pathname.match(/\/api\/penerimaan\/([^/]+)/);
      if (m) id = m[1];
    }
    if (!id) {
      return NextResponse.json({ error: "Invalid penerimaan id" }, { status: 400 });
    }
    const { status, alasan, userId } = await req.json();

    const penerimaan = await prisma.penerimaanBarang.findUnique({
      where: { id },
      include: { pesanan_pembelian: { include: { supplier: true, permintaan_pembelian: true } } },
    });

    if (!penerimaan) {
      return NextResponse.json({ error: "Penerimaan not found" }, { status: 404 });
    }

    if (status === "ACCEPT") {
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

      const faktur = await prisma.faktur.create({
        data: {
          nomor_faktur: nomorFaktur,
          id_pesanan_pembelian: penerimaan.id_pesanan_pembelian,
          id_penerimaan_barang: penerimaan.id,
          id_supplier: penerimaan.pesanan_pembelian?.id_supplier || null,
          total_tagihan: penerimaan.pesanan_pembelian?.total || 0,
          status_faktur: "OPEN",
        },
      });

      await prisma.activityLog.create({
        data: {
          module: "penerimaan",
          reference_id: penerimaan.id,
          action: "ACCEPTED",
          description: `Diterima & dibuat faktur ${faktur.nomor_faktur}`,
          created_by: userId || "system",
        },
      });

      const akunTarget = await prisma.akun.findFirst({ where: { deleted_at: null } });
      if (akunTarget) {
        const price = penerimaan.pesanan_pembelian?.permintaan_pembelian?.harga || 0;
        const qty = penerimaan.kuantitas || penerimaan.pesanan_pembelian?.permintaan_pembelian?.qty || 0;
        const debet = price * qty;
        await prisma.jurnal.create({
          data: {
            nama_jurnal_umum: "Penerimaan Barang",
            debet,
            kredit: 0,
            akun: { connect: { id: akunTarget.id } },
            pesanan_pembelian: penerimaan.id_pesanan_pembelian
              ? { connect: { id: penerimaan.id_pesanan_pembelian } }
              : undefined,
            suppliers: penerimaan.pesanan_pembelian?.id_supplier
              ? { connect: { id: penerimaan.pesanan_pembelian.id_supplier } }
              : undefined,
            faktur: { connect: { id: faktur.id } },
          },
        });

        const akun = await prisma.akun.findUnique({ where: { id: akunTarget.id } });
        const saldoBaru = (akun?.total || 0) + debet;
        await prisma.akun.update({ where: { id: akunTarget.id }, data: { total: saldoBaru } });
        await prisma.bukuBesar.create({
          data: {
            nama_buku_besar: "Penerimaan Barang",
            debet,
            kredit: 0,
            saldo: saldoBaru,
            akun: { connect: { id: akunTarget.id } },
            pesanan_pembelian: penerimaan.id_pesanan_pembelian
              ? { connect: { id: penerimaan.id_pesanan_pembelian } }
              : undefined,
            suppliers: penerimaan.pesanan_pembelian?.id_supplier
              ? { connect: { id: penerimaan.pesanan_pembelian.id_supplier } }
              : undefined,
            faktur: { connect: { id: faktur.id } },
          },
        });
      }

      return NextResponse.json({ success: true });
    }

    if (status === "REJECT") {
      await prisma.activityLog.create({
        data: {
          module: "penerimaan",
          reference_id: penerimaan.id,
          action: "REJECTED",
          description: alasan || "",
          created_by: userId || "system",
        },
      });

      await prisma.penerimaanBarang.delete({ where: { id } });

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
