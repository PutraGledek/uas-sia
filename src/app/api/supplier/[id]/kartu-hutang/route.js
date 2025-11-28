import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req, { params }) {
    try {
        const supplierId = params.id;

        const faktur = await prisma.faktur.findMany({
            where: { id_supplier: supplierId },
        });

        const pembayaran = await prisma.pembayaran.findMany({
            where: {
                OR: [
                    { id_supplier: supplierId },
                    { pesanan_pembelian: { id_supplier: supplierId } },
                ],
            },
            include: { pesanan_pembelian: true },
        });

        const ledger = [
            ...faktur.map((f) => ({
                tanggal: f.created_at,
                jenis: 'Faktur',
                debit: Number(f.total_tagihan || 0),
                credit: 0,
                ref: f.nomor_faktur,
                status: f.status_faktur,
            })),
            ...pembayaran.map((b) => ({
                tanggal: b.created_at,
                jenis: 'Pembayaran Hutang',
                debit: 0,
                credit: Number(b.nominal_pembayaran_hutang || 0),
                ref: b.invoice_pembayaran_hutang,
                status: 'PAID',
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
