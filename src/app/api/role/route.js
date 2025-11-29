import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * Get all role
 * @returns {Promise<NextResponse>}
 */
export async function GET() {
    try {
        const data = await prisma.role.findMany({ orderBy: { created_at: 'desc' } }); 
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

/**
 * Create a new role
 * @returns {Promise<NextResponse>}
 */
export async function POST(req) {
    try {
        const { name } = await req.json();

        if (!name) {
            return NextResponse.json({ error: 'Name is required' }, { status: 400 });
        }

        // Check if role already exists
        const existingRole = await prisma.role.findUnique({
            where: {
                name: name,
            },
        });
        
        if (existingRole) {
            return NextResponse.json({ error: 'Role already exists' }, { status: 400 });
        }
        
        const data = await prisma.role.create({
            data: {
                name: name,
            },
        });
    
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
