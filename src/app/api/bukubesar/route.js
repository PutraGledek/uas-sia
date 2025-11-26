import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * GET – Buku Besar (filter akun optional)
 */
export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const id_akun = searchParams.get("id_akun");

        const where = {};
        if (id_akun) where.id_akun = id_akun;

        const data = await prisma.bukuBesar.findMany({
            where,
            orderBy: { created_at: 'asc' },
            include: { akun: true, suppliers: true }
        });

        return NextResponse.json(data);

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
