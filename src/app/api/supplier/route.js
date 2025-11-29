// src/app/api/supplier/route.js
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const data = await prisma.supplier.findMany({
      where: { deleted_at: null },
      orderBy: { created_at: 'desc' },
    });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { nama, telp, saldo_hutang } = await req.json();
   
    if (!nama || telp === undefined || saldo_hutang === undefined) {
      return NextResponse.json({ error: 'nama, telp, saldo_hutang required' }, { status: 400 });
    }
   
    const data = await prisma.supplier.create({ data: { nama, telp, saldo_hutang } });
  
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
