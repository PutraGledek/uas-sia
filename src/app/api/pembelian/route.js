import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET all pesanan pembelian (include relasi opsional)
export async function GET() {
  try {
    const data = await prisma.pesananPembelian.findMany({
      orderBy: { created_at: 'desc' },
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

// CREATE pesanan pembelian
export async function POST(req) {
  try {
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

    // validasi basic (field wajib minimal)
    if (!invoice || !nama_pesanan || total === undefined || !tipe_pembayaran || !tanggal_jatuh_tempo) {
      return NextResponse.json(
        { error: 'invoice, nama_pesanan, total, tipe_pembayaran, tanggal_jatuh_tempo are required' },
        { status: 400 }
      );
    }

    // jika tanggal dikirim sebagai string, ubah menjadi Date
    const jatuhTempo = typeof tanggal_jatuh_tempo === 'string'
      ? new Date(tanggal_jatuh_tempo)
      : tanggal_jatuh_tempo;

    const data = await prisma.pesananPembelian.create({
      data: {
        id_akun: id_akun || null,
        id_supplier: id_supplier || null,
        id_permintaan_pembelian: id_permintaan_pembelian || null,
        invoice,
        nama_pesanan,
        total: Number(total),
        tipe_pembayaran, // enum value harus sesuai schema Prisma
        nominal_pembayaran: nominal_pembayaran !== undefined ? Number(nominal_pembayaran) : 0,
        tanggal_jatuh_tempo: jatuhTempo,
      },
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
