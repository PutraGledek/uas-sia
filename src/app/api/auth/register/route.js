import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hashPassword} from "@/lib/auth";

export async function POST(req) {
  try {
    const body = await req.json();
    let { name, email, password } = body;

    name = String(name || "").trim();
    email = String(email || "").trim().toLowerCase();
    password = String(password || "");

    if (!name || !email || !password)
      return NextResponse.json({ error: "Nama, email, dan password wajib diisi" }, { status: 400 });

    if (password.length < 6)
      return NextResponse.json({ error: "Password minimal 6 karakter" }, { status: 400 });

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing)
      return NextResponse.json({ error: "Email sudah terdaftar" }, { status: 409 });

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

    const res = NextResponse.json({ ok: true, user: { id: user.id, email: user.email, name: user.name } }, { status: 201 });
    try {
      res.cookies.delete('token');
    } catch {}
    return res;
  } catch (error) {
    console.error("REGISTER ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
