import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * Get a permintaan by id
 * @param {string} id - The id of the permintaan
 * @returns {Promise<NextResponse>}
 */
export async function GET(req) {
    const { id } = req.params;
    const data = await prisma.jurnal.findUnique({
        where: {
            id: Number(id),
        },
    });
    if (!data) {
        return NextResponse.json({ error: 'Permintaan not found' }, { status: 404 });
    }
    return NextResponse.json(data);
}

/**
 * Update a permintaan by id
 * @param {string} id - The id of the permintaan
 * @returns {Promise<NextResponse>}
 */
export async function PUT(req) {
    const { id } = req.params;
    const { permintaan } = await req.json();
    const data = await prisma.jurnal.update({
        where: {
            id: Number(id),
        },
        data: {
            ...permintaan,
        },
    });
    return NextResponse.json(data);
}

/**
 * Delete a permintaan by id
 * @param {string} id - The id of the permintaan
 * @returns {Promise<NextResponse>}
 */
export async function DELETE(req) {
    const { id } = req.params;
    const data = await prisma.jurnal.delete({
        where: {
            id: Number(id),
        },
    });
    return NextResponse.json(data);
}
