import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET DETAIL
export async function GET(_, { params }) {
    try {
        const {id} = await params;

        const data = await prisma.permintaanPembelian.findUnique({
            where: { id },
        });

        if (!data || data.deleted_at) {
            return NextResponse.json({ error: "Permintaan not found" }, { status: 404 });
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// UPDATE
export async function PUT(req, { params }) {
    try {
        const {id} = await params;
        const { nama_produk, harga } = await req.json();

        const data = await prisma.permintaanPembelian.update({
            where: { id },
            data: { nama_produk, harga },
        });

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// SOFT DELETE
export async function DELETE(_, { params }) {
    try {
        const {id} = await params;

        const data = await prisma.permintaanPembelian.update({
            where: { id },
            data: { deleted_at: new Date() },
        });

        return NextResponse.json({
            message: "Permintaan soft-deleted successfully",
            data,
        });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
