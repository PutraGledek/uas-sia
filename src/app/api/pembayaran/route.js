import { NextResponse } from 'next/server'; 
 import prisma from '../../../lib/prisma'; 
 
 export async function GET() { 
   const data = await prisma.pembelian.findMany({ where: { status: 'Lunas' }, orderBy: { createdAt: 'desc' } }); 
   return NextResponse.json(data); 
 }