import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password } = body;
    
    if (!name || !email || !password) return NextResponse.json({ error: "Invalid" }, { status: 400 });
    
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return NextResponse.json({ error: "Email exists" }, { status: 409 });
    
    const hashed = await hashPassword(password);
    
    const user = await prisma.user.create({ data: { name, email, password: hashed, role: "User" } });
    
    return NextResponse.json({ id: user.id, email: user.email });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}