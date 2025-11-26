import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET pembayaran by id
export async function GET(req, { params }) {
  try {
    const { id } = params;
    const data = await prisma.pembayaran.findUnique({
      where: { id },
      include: {
        pesanan_pembelian: true,
        faktur: true,
        supplier: true,
      },
    });

    if (!data) {
      return NextResponse.json({ error: 'Pembayaran not found' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// UPDATE pembayaran
export async function PUT(req, { params }) {
  try {
    const { id } = params;

    const { 
      id_pesanan_pembelian,
      invoice_pembayaran_hutang,
      nama_pembayaran_hutang,
      nominal_pembayaran_hutang,
    } = await req.json();

    const existing = await prisma.pembayaran.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Pembayaran not found' }, { status: 404 });
    }

    const updateData = {};
    if (id_pesanan_pembelian !== undefined)
      updateData.id_pesanan_pembelian = id_pesanan_pembelian;
    if (invoice_pembayaran_hutang !== undefined)
      updateData.invoice_pembayaran_hutang = invoice_pembayaran_hutang;
    if (nama_pembayaran_hutang !== undefined)
      updateData.nama_pembayaran_hutang = nama_pembayaran_hutang;
    if (nominal_pembayaran_hutang !== undefined)
      updateData.nominal_pembayaran_hutang = Number(nominal_pembayaran_hutang);

    const data = await prisma.pembayaran.update({
      where: { id },
      data: updateData,
      include: {
        pesanan_pembelian: true,
      },
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}



// DELETE pembayaran
export async function DELETE(req, { params }) {
  try {
    const { id } = params;

    const existing = await prisma.pembayaran.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Pembayaran not found' }, { status: 404 });
    }

    await prisma.pembayaran.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Pembayaran deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
