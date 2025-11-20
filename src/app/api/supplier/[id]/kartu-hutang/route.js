import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req) {
    try {
        const supplierId = req.params.id;

        // Ambil penerimaan barang (menambah hutang)
        const penerimaan = await prisma.penerimaanBarang.findMany({
            where: { pesanan_pembelian: { id_supplier: supplierId } },
            include: { pesanan_pembelian: true },
        });

        // Ambil pembayaran hutang (mengurangi hutang)
        const pembayaran = await prisma.pembayaran.findMany({
            where: { pesanan_pembelian: { id_supplier: supplierId } },
            include: { pesanan_pembelian: true },
        });

        // Susun ledger
        const ledger = [
            ...penerimaan.map((p) => ({
                tanggal: p.tanggal_penerimaan,
                jenis: "Penerimaan Barang",
                debit: p.nominal_pembayaran || 0,
                credit: 0,
            })),
            ...pembayaran.map((b) => ({
                tanggal: b.created_at,
                jenis: "Pembayaran Hutang",
                debit: 0,
                credit: b.nominal_pembayaran_hutang,
            })),
        ].sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));

        // Hitung saldo berjalan
        let saldo = 0;
        ledger.forEach((row) => {
            saldo += row.debit - row.credit;
            row.saldo = saldo;
        });

        return NextResponse.json({ supplierId, ledger, saldo_akhir: saldo });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
