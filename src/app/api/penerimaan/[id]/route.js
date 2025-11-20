import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * GET /api/penerimaan/:id
 */
export async function GET(req) {
  try {
    const { id } = req.params;

    const data = await prisma.penerimaanBarang.findUnique({
      where: { id },
      include: { pesanan_pembelian: true },
    });

    if (!data) {
      return NextResponse.json({ error: 'Penerimaan not found' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * PUT /api/penerimaan/:id
 * Body: same shape as POST (top-level)
 */
export async function PUT(req) {
  try {
    const { id } = req.params;  
    const {
      id_pesanan_pembelian,
      invoice_no,
      nama_produk,
      kuantitas,
      status_pembayaran,
      tanggal_penerimaan,
    } = await req.json();

    // Basic validation
    if (!invoice_no || !nama_produk || typeof kuantitas !== 'number') {
      return NextResponse.json(
        { error: 'Missing required fields: invoice_no, nama_produk, kuantitas (number)' },
        { status: 400 }
      );
    }

    // Ensure record exists
    const exists = await prisma.penerimaanBarang.findUnique({ where: { id } });
    if (!exists) {
      return NextResponse.json({ error: 'Penerimaan not found' }, { status: 404 });
    }

    const data = await prisma.penerimaanBarang.update({
      where: { id },
      data: {
        id_pesanan_pembelian: id_pesanan_pembelian ?? null,
        invoice_no,
        nama_produk,
        kuantitas,
        status_pembayaran,
        tanggal_penerimaan: tanggal_penerimaan ? new Date(tanggal_penerimaan) : exists.tanggal_penerimaan,
      },
      include: { pesanan_pembelian: true },
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * DELETE /api/penerimaan/:id
 */
export async function DELETE(req) {
  try {
    const { id } = req.params;

    const exists = await prisma.penerimaanBarang.findUnique({ where: { id } });
    if (!exists) {
      return NextResponse.json({ error: 'Penerimaan not found' }, { status: 404 });
    }

    await prisma.penerimaanBarang.delete({
      where: { id },
    });

    return NextResponse.json({
      message: 'Penerimaan deleted successfully',
      deleted_id: id,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


