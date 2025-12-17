import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'seu-secreto-super-seguro';

// Middleware para verificar autenticação
async function verifyAuth(request: NextRequest) {
  const token = request.cookies.get('admin-token')?.value;

  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { adminId: string };
    return decoded;
  } catch (error) {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const auth = await verifyAuth(request);
  
  if (!auth) {
    return NextResponse.json(
      { error: 'Não autorizado' },
      { status: 401 }
    );
  }

  try {
    const anuncios = await db.anuncio.findMany({
      orderBy: [
        { destaque: 'desc' },
        { createdAt: 'desc' }
      ],
    });

    return NextResponse.json(anuncios);
  } catch (error) {
    console.error('Erro ao buscar anúncios:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = await verifyAuth(request);
  
  if (!auth) {
    return NextResponse.json(
      { error: 'Não autorizado' },
      { status: 401 }
    );
  }

  try {
    const { titulo, descricao, cidade, destaque, estrelas } = await request.json();

    if (!titulo || !descricao || !cidade) {
      return NextResponse.json(
        { error: 'Título, descrição e cidade são obrigatórios' },
        { status: 400 }
      );
    }

    const anuncio = await db.anuncio.create({
      data: {
        titulo,
        descricao,
        cidade,
        destaque: destaque || false,
        estrelas: estrelas || 0,
      },
    });

    return NextResponse.json(anuncio, { status: 201 });
  } catch (error) {
    console.error('Erro ao criar anúncio:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}