import { jwtDecode } from 'jwt-decode';
import { NextRequest, NextResponse } from 'next/server';

export async function middleware(NextRequest) {
    const token = NextRequest.cookies.get('t')?.value;
    const path = NextRequest.nextUrl.pathname;

    const authPaths = ['/login', '/register'];

    // Jika path adalah halaman auth
    if (authPaths.some(p => path.startsWith(p))) {
        if (token) {
            try {
                jwtDecode(token); // valid token
                return NextResponse.redirect(new URL('/', NextRequest.url));
            } catch {
                // token invalid, biarkan user akses halaman auth
                return NextResponse.next();
            }
        }
        return NextResponse.next();
    }

    // Jika path adalah halaman proteksi
    if (!token) {
        return NextResponse.redirect(new URL('/', NextRequest.url));
    }

    if (token) {
        let decoded;
        try {
            decoded = jwtDecode(token);
        } catch {
            return NextResponse.redirect(new URL('/', NextRequest.url));
        }

        const role = decoded.role;

        if (path.startsWith('/owner') && role !== 'Owner') {
            return NextResponse.redirect(new URL('/', NextRequest.url));
        }

        if (path.startsWith('/operasional') && role !== 'User') {
            return NextResponse.redirect(new URL('/', NextRequest.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/owner/:path*',
        '/operasional/:path*',
        '/login',
        '/register',
    ],
};