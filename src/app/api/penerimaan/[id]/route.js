import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { COA, postJournalEntry } from '@/lib/accounts';

/**
 * GET /api/penerimaan/:id
 */
export async function GET(req, { params }) {
  try {
    const { id } = params;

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
export async function PUT(req, { params }) {
  try {
    const { id } = params;  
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
export async function DELETE(req, { params }) {
  try {
    const { id } = params;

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


export async function POST(req, { params }) {
  try {
    const url = new URL(req.url);
    const pathParts = url.pathname.split('/');
    const idFromPath = pathParts[pathParts.length - 1];
    const { id: idParam } = params || {};
    const id = idParam || idFromPath;
    const { status, alasan } = await req.json();

    if (!id || !status) {
      return NextResponse.json({ error: 'id and status required' }, { status: 400 });
    }

    const exists = await prisma.penerimaanBarang.findUnique({ where: { id } });
    if (!exists) {
      return NextResponse.json({ error: 'Penerimaan not found' }, { status: 404 });
    }

    await prisma.activityLog.create({
      data: {
        module: 'penerimaan',
        reference_id: id,
        action: status === 'ACCEPT' ? 'ACCEPTED' : status === 'REJECT' ? 'REJECTED' : 'PENDING',
        description: alasan || null,
        created_by: 'system',
      },
    });

    if (status === 'ACCEPT') {
      const penerimaan = await prisma.penerimaanBarang.findUnique({
        where: { id },
        include: { pesanan_pembelian: { include: { supplier: true, permintaan_pembelian: true } } },
      });
      if (penerimaan?.pesanan_pembelian) {
        const po = penerimaan.pesanan_pembelian;
        const supplierId = po.id_supplier || po.supplier?.id || null;
        const total = po.permintaan_pembelian?.total ?? po.total ?? 0;
        await postJournalEntry(prisma, {
          kodeAkun: COA.PERSEDIAAN,
          namaJurnal: `Penerimaan barang ${penerimaan.nama_produk}`,
          debet: total,
          kredit: 0,
          id_pesanan_pembelian: po.id,
          id_supplier: supplierId,
        });
        if (penerimaan.status_pembayaran === 'KREDIT') {
          await postJournalEntry(prisma, {
            kodeAkun: COA.UTANG_USAHA,
            namaJurnal: `Hutang usaha atas penerimaan ${penerimaan.nama_produk}`,
            debet: 0,
            kredit: total,
            id_pesanan_pembelian: po.id,
            id_supplier: supplierId,
          });
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
