import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { id_penerimaan } = await req.json();

    const accepted = await prisma.activityLog.findFirst({
      where: { module: 'penerimaan', action: 'ACCEPTED', reference_id: id_penerimaan },
    });

    if (!accepted) {
      return NextResponse.json(
        { message: 'Penerimaan belum di-accept' },
        { status: 400 }
      );
    }

    // Ambil data penerimaan barang
    const penerimaan = await prisma.penerimaanBarang.findUnique({
      where: { id: id_penerimaan },
      include: {
        pesanan_pembelian: { include: { supplier: true, permintaan_pembelian: true } },
      }
    });

    if (!penerimaan) {
      return NextResponse.json(
        { message: "Penerimaan tidak ditemukan" },
        { status: 404 }
      );
    }

    // Cek apakah faktur sudah dibuat
    const existing = await prisma.faktur.findFirst({
      where: { id_penerimaan_barang: id_penerimaan }
    });

    if (existing) {
      return NextResponse.json(
        { message: "Faktur sudah dibuat sebelumnya" },
        { status: 400 }
      );
    }

    const supplier = penerimaan.pesanan_pembelian?.supplier;
    const rawName = supplier?.nama?.trim() || '';
    const clean = rawName.replace(/[^a-zA-Z0-9\s]/g, '').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    let initials = 'X';
    if (parts.length === 1) {
      const w = parts[0] || '';
      initials = (w.slice(0, Math.min(2, w.length)) || 'X').toUpperCase();
    } else if (parts.length > 1) {
      initials = parts.map(p => (p[0] || ''))
        .join('')
        .toUpperCase() || 'X';
    }

    const last = await prisma.faktur.findMany({
      where: { id_supplier: supplier?.id || undefined, nomor_faktur: { startsWith: initials } },
      orderBy: { created_at: 'desc' },
      take: 1,
    });
    let nextSeq = 1;
    if (last.length > 0) {
      const match = (last[0].nomor_faktur || '').match(new RegExp(`^${initials}(\\d{3})$`));
      if (match) {
        nextSeq = parseInt(match[1], 10) + 1;
      } else {
        const count = await prisma.faktur.count({ where: { id_supplier: supplier?.id || undefined, nomor_faktur: { startsWith: initials } } });
        nextSeq = count + 1;
      }
    }
    const nomorFaktur = `${initials}${String(nextSeq).padStart(3, '0')}`;

    // Buat faktur
    const faktur = await prisma.faktur.create({
      data: {
        nomor_faktur: nomorFaktur,
        id_pesanan_pembelian: penerimaan.id_pesanan_pembelian,
        id_penerimaan_barang: penerimaan.id,
        id_supplier: penerimaan.pesanan_pembelian.id_supplier,
        total_tagihan: penerimaan.pesanan_pembelian.total,
        status_faktur: "OPEN",
      }
    });

    // Activity Log
    await prisma.activityLog.create({
      data: {
        module: "faktur",
        reference_id: faktur.id,
        action: "CREATED",
        description: `Faktur dibuat dari penerimaan ${penerimaan.id}`,
        created_by: "system"
      }
    });

    // Ambil approver dari riwayat pembelian (APPROVED di permintaan terkait)
    let approvedLog = null;
    if (penerimaan.pesanan_pembelian?.id_permintaan_pembelian) {
      approvedLog = await prisma.activityLog.findFirst({
        where: {
          module: 'pembelian',
          action: 'APPROVED',
          reference_id: penerimaan.pesanan_pembelian.id_permintaan_pembelian,
        },
        orderBy: { created_at: 'desc' },
      });
    }

    const details = {
      nomor_faktur: faktur.nomor_faktur,
      no_penerimaan: penerimaan.invoice_no || penerimaan.id,
      penerimaan_id: penerimaan.id,
      nama_supplier: penerimaan.pesanan_pembelian?.supplier?.nama || null,
      approved_by: approvedLog?.created_by || null,
      approved_desc: approvedLog?.description || null,
      tanggal_faktur: faktur.created_at,
      tanggal_jatuh_tempo: penerimaan.pesanan_pembelian?.tanggal_jatuh_tempo || null,
      jumlah_cicilan:
        (penerimaan.pesanan_pembelian?.nominal_pembayaran && penerimaan.pesanan_pembelian?.nominal_pembayaran > 0)
          ? Math.max(1, Math.floor((penerimaan.pesanan_pembelian?.total || 0) / penerimaan.pesanan_pembelian?.nominal_pembayaran))
          : null,
      id_pesanan_pembelian: penerimaan.pesanan_pembelian?.id || null,
      nama_produk: penerimaan.pesanan_pembelian?.permintaan_pembelian?.nama_produk || penerimaan.nama_produk,
      harga_satuan: penerimaan.pesanan_pembelian?.permintaan_pembelian?.harga || null,
      qty: penerimaan.pesanan_pembelian?.permintaan_pembelian?.qty || penerimaan.kuantitas,
      total_harga: faktur.total_tagihan,
      tipe_pembayaran: penerimaan.status_pembayaran,
    };

    return NextResponse.json({ ...faktur, details });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
