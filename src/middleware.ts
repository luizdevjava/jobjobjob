import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'seu-secreto-super-seguro';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Verificar se a rota é de admin
  if (pathname.startsWith('/admin')) {
    // Permitir acesso à página de login
    if (pathname === '/admin/login') {
      return NextResponse.next();
    }

    // Verificar token de autenticação
    const token = request.cookies.get('admin-token')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    try {
      jwt.verify(token, JWT_SECRET);
      return NextResponse.next();
    } catch (error) {
      // Token inválido, redirecionar para login
      const response = NextResponse.redirect(new URL('/admin/login', request.url));
      response.cookies.delete('admin-token');
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};