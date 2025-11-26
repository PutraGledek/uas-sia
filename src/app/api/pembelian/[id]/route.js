import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET by id
export async function GET(req, { params }) {
  try {
    const { id } = params;      
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const data = await prisma.pesananPembelian.findUnique({
      where: { id },
      include: {
        akun: true,
        supplier: true,
        permintaan_pembelian: true,
        penerimaan_barang: true,
        pembayaran: true,
        jurnal: true,
      },
    });

    if (!data) {
      return NextResponse.json({ error: 'PesananPembelian not found' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT (update)
export async function PUT(req, { params }) {
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const {
      id_akun,
      id_supplier,
      id_permintaan_pembelian,
      invoice,
      nama_pesanan,
      total,
      tipe_pembayaran,
      nominal_pembayaran,
      tanggal_jatuh_tempo,
    } = await req.json();

    // minimal satu field untuk update
    if (
      id_akun === undefined &&
      id_supplier === undefined &&
      id_permintaan_pembelian === undefined &&
      invoice === undefined &&
      nama_pesanan === undefined &&
      total === undefined &&
      tipe_pembayaran === undefined &&
      nominal_pembayaran === undefined &&
      tanggal_jatuh_tempo === undefined
    ) {
      return NextResponse.json({ error: 'At least one field required to update' }, { status: 400 });
    }

    const existing = await prisma.pesananPembelian.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'PesananPembelian not found' }, { status: 404 });
    }

    const updateData = {};
    if (id_akun !== undefined) updateData.id_akun = id_akun;
    if (id_supplier !== undefined) updateData.id_supplier = id_supplier;
    if (id_permintaan_pembelian !== undefined) updateData.id_permintaan_pembelian = id_permintaan_pembelian;
    if (invoice !== undefined) updateData.invoice = invoice;
    if (nama_pesanan !== undefined) updateData.nama_pesanan = nama_pesanan;
    if (total !== undefined) updateData.total = Number(total);
    if (tipe_pembayaran !== undefined) updateData.tipe_pembayaran = tipe_pembayaran;
    if (nominal_pembayaran !== undefined) updateData.nominal_pembayaran = Number(nominal_pembayaran);
    if (tanggal_jatuh_tempo !== undefined) updateData.tanggal_jatuh_tempo =
      typeof tanggal_jatuh_tempo === 'string' ? new Date(tanggal_jatuh_tempo) : tanggal_jatuh_tempo;

    const data = await prisma.pesananPembelian.update({
      where: { id },
      data: updateData,
      include: {
        akun: true,
        supplier: true,
        permintaan_pembelian: true,
      },
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE (hard delete karena schema tidak punya deleted_at)
export async function DELETE(req, { params }) {
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const existing = await prisma.pesananPembelian.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'PesananPembelian not found' }, { status: 404 });
    }

    const hasChildren = (await prisma.penerimaanBarang.count({ where: { id_pesanan_pembelian: id } })) > 0
      || (await prisma.pembayaran.count({ where: { id_pesanan_pembelian: id } })) > 0;
    if (hasChildren) return NextResponse.json({ error: 'Cannot delete: related records exist' }, { status: 400 });

    const data = await prisma.pesananPembelian.delete({ where: { id } });

    return NextResponse.json({ message: 'PesananPembelian deleted', data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
