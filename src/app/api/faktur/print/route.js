import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req) {
  try {
    const { id_faktur } = await req.json();
    if (!id_faktur) {
      return NextResponse.json({ error: "id_faktur wajib diisi" }, { status: 400 });
    }

    const faktur = await prisma.faktur.findUnique({ where: { id: id_faktur } });
    if (!faktur) {
      return NextResponse.json({ error: "Faktur tidak ditemukan" }, { status: 404 });
    }
    if (faktur.status_faktur === "PAID") {
      return NextResponse.json({ error: "Faktur sudah dibayar" }, { status: 400 });
    }
    if (faktur.status_faktur === "PRINTED") {
      return NextResponse.json({ ok: true, faktur }, { status: 200 });
    }

    const updated = await prisma.faktur.update({
      where: { id: id_faktur },
      data: { status_faktur: "PRINTED" },
    });

    await prisma.activityLog.create({
      data: {
        module: "faktur",
        reference_id: id_faktur,
        action: "PRINTED",
        description: `Faktur ${faktur.nomor_faktur} dicetak`,
        created_by: "system",
      },
    });

    return NextResponse.json({ ok: true, faktur: updated });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
