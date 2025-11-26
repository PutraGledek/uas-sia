import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req, { params }) {
  try {
    const { id } = params;
    if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    const data = await prisma.akun.findUnique({ where: { id } });
    if (!data || data.deleted_at) return NextResponse.json({ error: 'Akun not found' }, { status: 404 });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    const { id } = params;
    if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    const { kode, nama, total } = await req.json();
    if (!kode || !nama || total === undefined) {
      return NextResponse.json({ error: 'kode, nama, total required' }, { status: 400 });
    }
    const exists = await prisma.akun.findUnique({ where: { id } });
    if (!exists) return NextResponse.json({ error: 'Akun not found' }, { status: 404 });
    const kodeTaken = await prisma.akun.findUnique({ where: { kode } });
    if (kodeTaken && kodeTaken.id !== id) {
      return NextResponse.json({ error: 'kode already exists' }, { status: 400 });
    }
    const data = await prisma.akun.update({ where: { id }, data: { kode, nama, total } });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = params;
    if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    const checkAkun = await prisma.akun.findUnique({ where: { id } });
    if (!checkAkun) return NextResponse.json({ error: 'Akun not found' }, { status: 404 });
    const deletedAkun = await prisma.akun.update({ where: { id }, data: { deleted_at: new Date() } });
    return NextResponse.json({ message: 'Akun soft-deleted successfully', data: deletedAkun });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
