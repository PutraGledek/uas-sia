import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * GET – Semua Jurnal
 */
export async function GET() {
    try {
        const data = await prisma.jurnal.findMany({
            orderBy: { created_at: 'desc' },
            include: {
                akun: true,
                suppliers: true,
                pesanan_pembelian: true,
            }
        });

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

/**
 * POST – Insert Jurnal + Auto Buku Besar
 */
export async function POST(req) {
    try {
        const {
            id_akun,
            id_pesanan_pembelian,
            id_supplier,
            nama_jurnal_umum,
            debet,
            kredit
        } = await req.json();

        if (!id_akun) {
            return NextResponse.json({ error: "id_akun wajib diisi" }, { status: 400 });
        }

        // 1. Insert jurnal
        const jurnal = await prisma.jurnal.create({
            data: {
                id_akun,
                id_pesanan_pembelian,
                id_supplier,
                nama_jurnal_umum,
                debet,
                kredit
            }
        });

        // 2. Ambil saldo akun
        const akun = await prisma.akun.findUnique({ where: { id: id_akun } });

        const saldoBaru = akun.total + debet - kredit;

        // 3. Update saldo akun
        await prisma.akun.update({
            where: { id: id_akun },
            data: { total: saldoBaru }
        });

        // 4. Insert ke buku besar
        await prisma.bukuBesar.create({
            data: {
                id_akun,
                id_pesanan_pembelian,
                id_supplier,
                nama_buku_besar: nama_jurnal_umum,
                debet,
                kredit,
                saldo: saldoBaru
            }
        });

        return NextResponse.json({
            message: "Jurnal berhasil dibuat",
            jurnal
        });

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
