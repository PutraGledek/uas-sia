import { jwtDecode } from 'jwt-decode';
import { NextRequest, NextResponse } from 'next/server';

export async function middleware(request) {
    const token = request.cookies.get('token')?.value;
    const path = request.nextUrl.pathname;

    const allowPaths = ['/unauthorized'];
    if (allowPaths.some(p => path.startsWith(p))) {
        return NextResponse.next();
    }

    // Izinkan akses ke /register selalu (tanpa redirect)
    if (path.startsWith('/register')) {
        return NextResponse.next();
    }
    // Untuk /login: jika sudah login, arahkan ke dashboard owner
    if (path.startsWith('/login')) {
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

    if (path.startsWith('/owner')) {
        if (!token) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        try {
            jwtDecode(token);
        } catch {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/owner/:path*',
        '/login',
        '/register',
        '/unauthorized',
    ],
};
