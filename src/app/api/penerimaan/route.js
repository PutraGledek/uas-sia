import { NextResponse } from 'next/server'; 
 import prisma from '../../../lib/prisma'; 
 
 export async function GET() { 
   const data = await prisma.pembelian?.findMany({ where: { status: 'Diterima' }, orderBy: { createdAt: 'desc' } }); 
   return NextResponse.json({
     message: 'Penerimaan berhasil diambil',
     data,
   }); 
 }