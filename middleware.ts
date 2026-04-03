import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Check if the path starts with /khuljasimsim/dashboard
    // We want to protect dashboard routes, but allow /khuljasimsim (login) and /khuljasimsim/register
    if (request.nextUrl.pathname.startsWith('/khuljasimsim/dashboard')) {
        const adminSession = request.cookies.get('admin_session');

        if (!adminSession) {
            // Redirect to login page if no cookie found
            return NextResponse.redirect(new URL('/khuljasimsim', request.url));
        }
    }

    // If visiting login page while already logged in, redirect to dashboard
    if (request.nextUrl.pathname === '/khuljasimsim') {
        const adminSession = request.cookies.get('admin_session');

        if (adminSession) {
            return NextResponse.redirect(new URL('/khuljasimsim/dashboard', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/khuljasimsim', '/khuljasimsim/:path*'],
};
