import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * Get all user
 * @returns {Promise<NextResponse>}
 */
export async function GET() {
    try {
        const data = await prisma.user.findMany({ orderBy: { created_at: 'desc' } }); 
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

/**
 * Create a new user
 * @returns {Promise<NextResponse>}
 */
export async function POST(req) {
    try {
        const { name, email, password, id_role } = await req.json();

        if (!name || !email || !password || !id_role) {
            return NextResponse.json({ error: 'Name, email, password, and role are required' }, { status: 400 });
        }

        // Check if email already exists
        const existingEmail = await prisma.user.findUnique({
            where: {
                email: email,
            },
        });
        
        if (existingEmail) {
            return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
        }
        
        const data = await prisma.user.create({
            data: {
                name: name,
                email: email,
                password: password,
                id_role: id_role,
            },
        });
    
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
