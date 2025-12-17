import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed do banco de dados...');

  // Criar admin padrão
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.admin.upsert({
    where: { email: 'admin@admin.com' },
    update: {},
    create: {
      email: 'admin@admin.com',
      password: hashedPassword,
    },
  });

  console.log('Admin criado:', admin);

  // Criar alguns anúncios de exemplo
  const anuncios = [
    {
      titulo: 'Casa de praia luxuosa',
      descricao: 'Linda casa de praia com 4 quartos, piscina e vista para o mar. Perfeita para férias em família.',
      cidade: 'Rio de Janeiro',
      destaque: true,
      estrelas: 5,
    },
    {
      titulo: 'Apartamento moderno no centro',
      descricao: 'Apartamento com 2 quartos, varanda gourmet e academia. Localização privilegiada.',
      cidade: 'São Paulo',
      destaque: true,
      estrelas: 4,
    },
    {
      titulo: 'Chácara com lago',
      descricao: 'Chácara com 10.000m², lago para pesca, quiosque e muito espaço para lazer.',
      cidade: 'Belo Horizonte',
      destaque: false,
      estrelas: 3,
    },
    {
      titulo: 'Cobertura com vista panorâmica',
      descricao: 'Cobertura de luxo com 3 suítes, sauna, piscina privativa e vista 360° da cidade.',
      cidade: 'São Paulo',
      destaque: true,
      estrelas: 5,
    },
    {
      titulo: 'Casa de campo aconchegante',
      descricao: 'Casa rústica com lareira, jardim grande e ambiente familiar perfeito.',
      cidade: 'Campos do Jordão',
      destaque: false,
      estrelas: 4,
    },
  ];

  for (const anuncio of anuncios) {
    await prisma.anuncio.create({
      data: anuncio,
    });
  }

  console.log('Anúncios de exemplo criados!');
  console.log('Seed concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error('Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });