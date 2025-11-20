import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * Get all permintaan
 * @returns {Promise<NextResponse>}
 */
export async function GET() {
    try {
        const data = await prisma.permintaanPembelian.findMany({
            where: { deleted_at: null },
            orderBy: { created_at: 'desc' },
        });

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

/**
 * Create a new permintaan
 * @returns {Promise<NextResponse>}
 */
export async function POST(req) {
    try {
        const { nama_produk, harga } = await req.json();

        const data = await prisma.permintaanPembelian.create({
            data: {
                nama_produk,
                harga,
            },
        });

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
