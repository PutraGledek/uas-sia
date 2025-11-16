import { NextResponse } from 'next/server'; 
 import prisma from '../../../lib/prisma'; 
 
 export async function GET() { 
   const data = await prisma.jurnal.findMany({ orderBy: { tanggal: 'desc' } }); 
   return NextResponse.json(data); 
 }