import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';


export async function GET() {
  try {
    const data = await prisma.akun.findMany({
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
    const body = await req.json();

    if (Array.isArray(body?.bulk)) {
      const items = body.bulk.filter((x) => x && x.kode && x.nama);
      const results = [];
      for (const it of items) {
        const exists = await prisma.akun.findUnique({ where: { kode: it.kode } });
        if (exists) {
          const updated = await prisma.akun.update({
            where: { kode: it.kode },
            data: { nama: it.nama },
          });
          results.push({ kode: it.kode, action: 'updated', id: updated.id });
        } else {
          const created = await prisma.akun.create({
            data: { kode: it.kode, nama: it.nama, total: it.total ?? 0 },
          });
          results.push({ kode: it.kode, action: 'created', id: created.id });
        }
      }
      return NextResponse.json({ ok: true, count: results.length, results });
    }

    const { kode, nama, total } = body;
    if (!kode || !nama || total === undefined) {
      return NextResponse.json({ error: 'kode, nama, total required' }, { status: 400 });
    }
    const exists = await prisma.akun.findUnique({ where: { kode } });
    if (exists) {
      return NextResponse.json({ error: 'kode already exists' }, { status: 400 });
    }
    const data = await prisma.akun.create({ data: { kode, nama, total } });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
