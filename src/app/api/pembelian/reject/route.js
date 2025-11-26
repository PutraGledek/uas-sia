// app/api/pembelian/reject/route.js
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { id_permintaan, userId, alasan } = await req.json();

  try {
    await prisma.activityLog.create({
      data: {
        module: "pembelian",
        reference_id: id_permintaan,
        action: "REJECTED",
        description: alasan,
        created_by: userId,
      },
    });
    await prisma.permintaanPembelian.update({
      where: { id: id_permintaan },
      data: { deleted_at: new Date() },
    });
  
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to reject pembelian" }, { status: 500 });
  }
}
