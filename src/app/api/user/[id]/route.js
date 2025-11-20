import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * Get a user by id
 * @param {string} id - The id of the user
 * @returns {Promise<NextResponse>}
 */
export async function GET(req) {
    try {
        const { id } = req.params;

        if (!id) {
            return NextResponse.json({ error: 'ID is required' }, { status: 400 });
        }
        
        const data = await prisma.user.findUnique({
            where: {
                id: Number(id),
            },
        });
    
        if (!data) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }
        
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

/**
 * Update a user by id
 * @param {string} id - The id of the user
 * @returns {Promise<NextResponse>}
 */
export async function PUT(req) {
    try {
        const { id } = req.params;

        if (!id) {
            return NextResponse.json({ error: 'ID is required' }, { status: 400 });
        }
        
        const { name, email, password, id_role } = await req.json();
        
        if (!name || !id_role) {
            return NextResponse.json({ error: 'Name, and role are required' }, { status: 400 });
        }
        
        const checkUser = await prisma.user.findUnique({
            where: {
                id: Number(id),
            },
        });
        
        if (!checkUser) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const checkEmail = await prisma.user.findUnique({
            where: {
                email: email,
            },
        });
        
        if (checkEmail) {
            return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
        }
        
        const data = await prisma.user.update({
            where: {
                id: Number(id),
            },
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

/**
 * Delete a user by id
 * @param {string} id - The id of the user
 * @returns {Promise<NextResponse>}
 */
export async function DELETE(req) {
    try {
        const { id } = req.params;

        if (!id) {
            return NextResponse.json({ error: 'ID is required' }, { status: 400 });
        }

        const checkUser = await prisma.user.findUnique({
            where: {
                id: Number(id),
            },
        });
        
        if (!checkUser) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        await prisma.user.delete({
            where: {
                id: Number(id),
            },
        });
        
        return NextResponse.json({ message: 'User deleted successfully' });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
