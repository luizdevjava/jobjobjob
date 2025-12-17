import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const anuncios = await db.anuncio.findMany({
      where: { ativo: true },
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