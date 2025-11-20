import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * GET – Jurnal by ID
 */
export async function GET(req) {
    try {
        const { id } = req.params;

        const data = await prisma.jurnal.findUnique({
            where: { id },
            include: {
                akun: true,
                supplier: true,
                pesanan_pembelian: true
            }
        });

        if (!data) {
            return NextResponse.json({ error: "Jurnal tidak ditemukan" }, { status: 404 });
        }

        return NextResponse.json(data);

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

/**
 * PUT – Update Jurnal (tidak mengubah buku besar)
 */
export async function PUT(req) {
    try {
        const { id } = req.params;
        const body = await req.json();

        const updateData = await prisma.jurnal.update({
            where: { id },
            data: body
        });

        return NextResponse.json(updateData);

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

/**
 * DELETE – Hard Delete Jurnal
 */
export async function DELETE(req) {
    try {
        const { id } = req.params;

        const deleted = await prisma.jurnal.delete({
            where: { id }
        });

        return NextResponse.json({
            message: "Jurnal berhasil dihapus permanen",
            deleted
        });

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
