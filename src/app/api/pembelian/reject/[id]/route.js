// /api/pembelian/reject/[id]/route.js
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PUT(req, { params }) {
  try {
    const { id } = params;

    // Tandai sebagai dihapus
    await prisma.permintaanPembelian.update({
      where: { id },
      data: {
        deleted_at: new Date()
      }
    });

    // Masukkan ke ActivityLog
    await prisma.activityLog.create({
      data: {
        module: "pembelian",
        reference_id: id,
        action: "REJECTED",
        description: "Permintaan pembelian ditolak",
        created_by: "SYSTEM"
      }
    });

    return NextResponse.json({ message: "Rejected & removed" });

  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Reject failed" }, { status: 500 });
  }
}
