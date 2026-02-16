import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
    // Simple check for auth token cookie or simulated logic
    // In a real app with Firebase, we'd verify the session cookie here.
    // For now, we'll just allow access or redirect based on simple logic if needed.
    // Since verifying Firebase ID tokens requires edge-compatible libraries or session cookies,
    // we will keep it open for this scaffold but mark where logic goes.

    const token = req.cookies.get('session');

    // Example protection logic:
    // if (!token && req.nextUrl.pathname.startsWith('/dashboard')) {
    //   return NextResponse.redirect(new URL('/login', req.url));
    // }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
