import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req) {
  try {
    const { dryRun = false } = await req.json().catch(() => ({ dryRun: false }));

    const candidates = await prisma.penerimaanBarang.findMany({
      where: {
        OR: [
          { kuantitas: 0 },
          { nama_produk: 'Pesanan Pembelian' },
        ],
      },
      include: {
        pesanan_pembelian: true,
      },
      orderBy: { created_at: 'asc' },
    });

    let updated = 0;
    const results = [];

    for (const p of candidates) {
      const po = p.pesanan_pembelian;
      if (!po || !po.id_permintaan_pembelian) {
        results.push({ id: p.id, status: 'skipped', reason: 'missing_po_or_permintaan' });
        continue;
      }

      const permintaan = await prisma.permintaanPembelian.findUnique({
        where: { id: po.id_permintaan_pembelian },
      });

      if (!permintaan) {
        results.push({ id: p.id, status: 'skipped', reason: 'permintaan_not_found' });
        continue;
      }

      const targetNama = permintaan.nama_produk;
      const targetQty = permintaan.qty;

      if (!dryRun) {
        await prisma.penerimaanBarang.update({
          where: { id: p.id },
          data: {
            nama_produk: targetNama,
            kuantitas: targetQty,
          },
        });

        // Optional: sinkronkan nama_pesanan di PO bila default
        if (po.nama_pesanan === 'Pesanan Pembelian' || !po.nama_pesanan) {
          await prisma.pesananPembelian.update({
            where: { id: po.id },
            data: { nama_pesanan: targetNama },
          });
        }
      }

      updated += 1;
      results.push({ id: p.id, status: dryRun ? 'would_update' : 'updated', nama_produk: targetNama, kuantitas: targetQty });
    }

    return NextResponse.json({
      total_candidates: candidates.length,
      total_updated: updated,
      dryRun,
      results,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
