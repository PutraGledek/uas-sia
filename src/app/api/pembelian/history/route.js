import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const history = await prisma.activityLog.findMany({
      where: { module: "pembelian" },
      orderBy: { created_at: "desc" },
    });

    const enriched = await Promise.all(
      history.map(async (h) => {
        let supplier = null;
        let nama_produk = null;
        let total = null;

        if (h.action === "APPROVED") {
          const po = await prisma.pesananPembelian.findFirst({
            where: { id_permintaan_pembelian: h.reference_id },
            include: { supplier: true, permintaan_pembelian: true },
          });
          if (po) {
            supplier = po.supplier?.nama ?? null;
            nama_produk = po.permintaan_pembelian?.nama_produk ?? po.nama_pesanan ?? null;
            total = po.permintaan_pembelian?.total ?? po.total ?? null;
          } else {
            const req = await prisma.permintaanPembelian.findUnique({
              where: { id: h.reference_id },
              include: { supplier: true },
            });
            supplier = req?.supplier?.nama ?? null;
            nama_produk = req?.nama_produk ?? null;
            total = req?.total ?? null;
          }
        } else if (h.action === "REJECTED") {
          const req = await prisma.permintaanPembelian.findUnique({
            where: { id: h.reference_id },
            include: { supplier: true },
          });
          supplier = req?.supplier?.nama ?? null;
          nama_produk = req?.nama_produk ?? null;
          total = req?.total ?? null;
        }

        return { ...h, supplier, nama_produk, total };
      })
    );

    return NextResponse.json(enriched);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Failed to load history" }, { status: 500 });
  }
}
