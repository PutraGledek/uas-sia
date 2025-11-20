import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * GET /api/penerimaan
 * Query params:
 *  - start  (YYYY-MM-DD) optional
 *  - end    (YYYY-MM-DD) optional
 *  - supplier (supplier id) optional
 *  - page, limit (optional pagination)
 */

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const start = url.searchParams.get('start');
    const end = url.searchParams.get('end');
    const supplier = url.searchParams.get('supplier');
    const page = Number(url.searchParams.get('page') || 1);
    const limit = Number(url.searchParams.get('limit') || 50);
    const skip = (page - 1) * limit;

    // Build where clause
    const where = {};

    // tanggal_penerimaan filter
    if (start || end) {
      where.tanggal_penerimaan = {};
      if (start) where.tanggal_penerimaan.gte = new Date(start);
      if (end) where.tanggal_penerimaan.lte = new Date(end);
    }

    // supplier filter via relation pesanan_pembelian
    if (supplier) {
      where.pesanan_pembelian = {
        is: {
          id_supplier: supplier,
        },
      };
    }

    const [data, total] = await Promise.all([
      prisma.penerimaanBarang.findMany({
        where,
        include: { pesanan_pembelian: true },
        orderBy: { created_at: 'desc' },
        skip,
        take: limit,
      }),
      prisma.penerimaanBarang.count({ where }),
    ]);

    return NextResponse.json({
      data,
      meta: { total, page, limit },
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


/**
 * POST /api/penerimaan
 * Body (JSON) - top-level fields:
 * {
 *   "id_pesanan_pembelian":"...", // optional
 *   "invoice_no":"INV-001",
 *   "nama_produk":"Produk A",
 *   "kuantitas": 10,
 *   "status_pembayaran":"Kredit"
 * }
 */
export async function POST(req) {
  try {
    const {
      id_pesanan_pembelian,
      invoice_no,
      nama_produk,
      kuantitas,
      status_pembayaran,
      tanggal_penerimaan, // optional if frontend sends specific tanggal
    } = await req.json();

    // Basic validation
    if (!invoice_no || !nama_produk || typeof kuantitas !== 'number') {
      return NextResponse.json(
        { error: 'Missing required fields: invoice_no, nama_produk, kuantitas (number)' },
        { status: 400 }
      );
    }

    const data = await prisma.penerimaanBarang.create({
      data: {
        id_pesanan_pembelian: id_pesanan_pembelian ?? null,
        invoice_no,
        nama_produk,
        kuantitas,
        status_pembayaran,
        tanggal_penerimaan: tanggal_penerimaan ? new Date(tanggal_penerimaan) : new Date(),
      },
      include: { pesanan_pembelian: true },
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
