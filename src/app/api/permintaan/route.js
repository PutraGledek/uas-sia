import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * Get all permintaan
 * @returns {Promise<NextResponse>}
 */
export async function GET() {
    //    const data = await prisma.jurnal.findMany({ orderBy: { tanggal: 'desc' } }); 
    return NextResponse.json(data);
}

/**
 * Create a new permintaan
 * @returns {Promise<NextResponse>}
 */
export async function POST(req) {
    const { permintaan } = await req.json();
    const data = await prisma.jurnal.create({
        data: {
            ...permintaan,
        },
    });
    return NextResponse.json(data);
}