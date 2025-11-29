import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * Get a role by id
 * @param {string} id - The id of the role
 * @returns {Promise<NextResponse>}
 */
export async function GET(req) {
    try {
        const { id } = req.params;

        if (!id) {
            return NextResponse.json({ error: 'ID is required' }, { status: 400 });
        }
        
        const data = await prisma.role.findUnique({
            where: {
                id: Number(id),
            },
        });
    
        if (!data) {
            return NextResponse.json({ error: 'Role not found' }, { status: 404 });
        }
        
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

/**
 * Update a role by id
 * @param {string} id - The id of the role
 * @returns {Promise<NextResponse>}
 */
export async function PUT(req) {
    try {
        const { id } = req.params;

        if (!id) {
            return NextResponse.json({ error: 'ID is required' }, { status: 400 });
        }
        
        const { name } = await req.json();
        
        if (!name) {
            return NextResponse.json({ error: 'Name is required' }, { status: 400 });
        }
        
        const checkRole = await prisma.role.findUnique({
            where: {
                id: Number(id),
            },
        });
        
        if (!checkRole) {
            return NextResponse.json({ error: 'Role not found' }, { status: 404 });
        }

        const checkName = await prisma.role.findUnique({
            where: {
                name: name,
            },
        });
        
        if (checkName) {
            return NextResponse.json({ error: 'Role name already exists' }, { status: 400 });
        }
        
        const data = await prisma.role.update({
            where: {
                id: Number(id),
            },
            data: {
                name: name,
            },
        });

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

/**
 * Delete a role by id
 * @param {string} id - The id of the role
 * @returns {Promise<NextResponse>}
 */
export async function DELETE(req) {
    try {
        const { id } = req.params;

        if (!id) {
            return NextResponse.json({ error: 'ID is required' }, { status: 400 });
        }

        // Cek akun ada atau tidak
        const checkAkun = await prisma.akun.findUnique({
            where: { id },
        });

        if (!checkAkun) {
            return NextResponse.json({ error: 'Akun not found' }, { status: 404 });
        }

        // Soft delete → isi deleted_at, bukan delete row
        const deletedAkun = await prisma.akun.update({
            where: { id },
            data: {
                deleted_at: new Date(),
            },
        });

        return NextResponse.json({
            message: 'Akun soft-deleted successfully',
            data: deletedAkun,
        });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
