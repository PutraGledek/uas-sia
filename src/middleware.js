import { jwtDecode } from 'jwt-decode';
import { NextResponse } from 'next/server';

export async function middleware(request) {
    const token = request.cookies.get('token')?.value;
    const path = request.nextUrl.pathname;

    const allowPaths = ['/unauthorized'];
    if (allowPaths.some(p => path.startsWith(p))) {
        return NextResponse.next();
    }

    const authPaths = ['/login', '/register'];
    if (authPaths.some(p => path.startsWith(p))) {
        if (token) {
            try {
                jwtDecode(token);
                return NextResponse.redirect(new URL('/owner/dashboard', request.url));
            } catch {
                return NextResponse.next();
            }
        }
        return NextResponse.next();
    }

    if (!token) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    let decoded;
    try {
        decoded = jwtDecode(token);
    } catch {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    const role = decoded.role;

    const accessMap = [
        { prefix: '/owner/dashboard', allowed: ['Owner'] },
        { prefix: '/owner/permintaan-pembelian', allowed: ['Owner'] },
        { prefix: '/owner/pembelian', allowed: ['Owner'] },
        { prefix: '/owner/penerimaan-barang', allowed: ['Owner'] },
        { prefix: '/owner/faktur', allowed: ['Owner'] },
        { prefix: '/owner/pembayaran', allowed: ['Owner'] },
        { prefix: '/owner/laporan', allowed: ['Owner'] },
        { prefix: '/owner/supplier', allowed: ['Owner'] },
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
        '/owner/:path*',
        '/login',
        '/register',
    ],
};
