import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hashPassword} from "@/lib/auth";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!name || !email || !password)
      return NextResponse.json({ error: "Invalid" }, { status: 400 });

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing)
      return NextResponse.json({ error: "Email exists" }, { status: 409 });

    const hashed = await hashPassword(password);

    // Pastikan role User tersedia — auto create jika belum ada
    let defaultRole = await prisma.role.findFirst({ where: { name: "Owner" } });

    if (!defaultRole) {
      defaultRole = await prisma.role.create({
        data: { name: "Owner" }
      });
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
        id_role: defaultRole.id,
      },
    });

    return NextResponse.json({ id: user.id, email: user.email });
  } catch (error) {
    console.error("REGISTER ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
