import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * Get a role by id
 * @param {string} id - The id of the role
 * @returns {Promise<NextResponse>}
 */
export async function GET(req, { params }) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const data = await prisma.supplier.findUnique({
      where: { id },
    });

    if (!data || data.deleted_at !== null) {
      return NextResponse.json({ error: 'Supplier not found' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * Update a role by id
 * @param {string} id - The id of the role
 * @returns {Promise<NextResponse>}
 */
export async function PUT(req, { params }) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const { nama, telp, saldo_hutang } = await req.json();

    if (!nama || telp === undefined || saldo_hutang === undefined) {
      return NextResponse.json(
        { error: 'nama, telp, saldo_hutang are required' },
        { status: 400 }
      );
    }

    const supplier = await prisma.supplier.findUnique({
      where: { id },
    });

    if (!supplier || supplier.deleted_at !== null) {
      return NextResponse.json({ error: 'Supplier not found' }, { status: 404 });
    }

    const data = await prisma.supplier.update({
      where: { id },
      data: { nama, telp, saldo_hutang },
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


/**
 * Delete a role by id
 * @param {string} id - The id of the role
 * @returns {Promise<NextResponse>}
 */
export async function DELETE(req, { params }) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const supplier = await prisma.supplier.findUnique({
      where: { id },
    });

    if (!supplier || supplier.deleted_at !== null) {
      return NextResponse.json({ error: 'Supplier not found or already deleted' }, { status: 404 });
    }

    const data = await prisma.supplier.update({
      where: { id },
      data: { deleted_at: new Date() },
    });

    return NextResponse.json({
      message: 'Supplier deleted successfully (soft delete)',
      data,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

