import { jwtDecode } from 'jwt-decode';
import { NextRequest, NextResponse } from 'next/server';

export async function middleware(request) {
    const token = request.cookies.get('token')?.value;
    const path = request.nextUrl.pathname;

    const allowPaths = ['/unauthorized'];
    if (allowPaths.some(p => path.startsWith(p))) {
        return NextResponse.next();
    }

    const authPaths = ['/auth/login', '/auth/register'];
    if (authPaths.some(p => path.startsWith(p))) {
        if (token) {
            try {
                jwtDecode(token);
                return NextResponse.redirect(new URL('/dashboard', request.url));
            } catch {
                return NextResponse.next();
            }
        }
        return NextResponse.next();
    }

    if (!token) {
        return NextResponse.redirect(new URL('/auth/login', request.url));
    }

    let decoded;
    try {
        decoded = jwtDecode(token);
    } catch {
        return NextResponse.redirect(new URL('/auth/login', request.url));
    }

    const role = decoded.role; // expects 'OWNER' | 'MANAGER' | 'OPERATIONAL'

    const accessMap = [
        { prefix: '/dashboard', allowed: ['OWNER', 'OPERATIONAL'] },
        { prefix: '/permintaan-pembelian', allowed: ['OWNER', 'OPERATIONAL'] },
        { prefix: '/pembelian', allowed: ['OWNER', 'OPERATIONAL'] },
        { prefix: '/penerimaan-barang', allowed: ['OWNER', 'OPERATIONAL'] },
        { prefix: '/faktur', allowed: ['OWNER', 'OPERATIONAL'] },
        { prefix: '/hutang-usaha', allowed: ['OWNER', 'OPERATIONAL'] },
        { prefix: '/pembayaran', allowed: ['OWNER', 'OPERATIONAL'] },
        { prefix: '/laporan', allowed: ['OWNER'] },
    ];

    for (const entry of accessMap) {
        if (path.startsWith(entry.prefix) && !entry.allowed.includes(role)) {
            return NextResponse.redirect(new URL('/unauthorized', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/permintaan-pembelian/:path*',
        '/pembelian/:path*',
        '/penerimaan-barang/:path*',
        '/faktur/:path*',
        '/hutang-usaha/:path*',
        '/pembayaran/:path*',
        '/laporan/:path*',
        '/auth/login',
        '/auth/register',
    ],
};
