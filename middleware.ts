import { NextResponse } from 'next/server';
import { auth } from '@/auth';

export default auth((req) => {
  const pathname = req.nextUrl.pathname;
  const isLogged = !!req.auth;

  if (!isLogged && pathname !== '/login') {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/dashboard/:path*', '/simulacoes/:path*'],
};
