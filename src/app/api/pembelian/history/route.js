import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const history = await prisma.activityLog.findMany({
      where: {
        module: "pembelian",
      },
      orderBy: { created_at: "desc" },
    });

    return NextResponse.json(history);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Failed to load history" }, { status: 500 });
  }
}
