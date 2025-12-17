# 📢 Plataforma de Anúncios

Uma plataforma moderna de anúncios com painel administrativo completo, construída com Next.js 16, TypeScript, Prisma e PostgreSQL.

## 🚀 Stack Tecnológica

### Core Framework
- **⚡ Next.js 16** - Framework React com App Router
- **📘 TypeScript 5** - Type-safe JavaScript
- **🎨 Tailwind CSS 4** - Framework CSS utility-first
- **🧩 shadcn/ui** - Componentes acessíveis e modernos

### Backend & Database
- **🗄️ Prisma ORM** - Next-generation TypeScript ORM
- **🐘 PostgreSQL** - Banco de dados robusto (compatível com Neon)
- **🔐 bcryptjs** - Hash de senhas seguro
- **🎫 JWT** - Autenticação stateless

### UI/UX
- **🎯 Lucide React** - Biblioteca de ícones
- **🌈 Dark Mode** - Suporte completo a temas claro/escuro
- **📱 Responsive Design** - Mobile-first design

## 📋 Funcionalidades

### 🔐 Área Administrativa
- Login seguro com senha criptografada
- CRUD completo de anúncios
- Sistema de destaques
- Classificação por estrelas (0-5)
- Ativar/Pausar anúncios
- Interface moderna com dark mode

### 🌍 Site Público
- Listagem de anúncios ativos
- Filtros por cidade e busca
- Ordenação (Destaques, Recentemente, Estrelas)
- Design responsivo
- Cards informativos com badges

## 🛠️ Configuração Rápida

### 1. Instalação
```bash
# Instalar dependências
npm install

# ou
yarn install
```

### 2. Configurar Banco de Dados
```bash
# Copiar arquivo de ambiente
cp .env.example .env.local

# Configurar DATABASE_URL no .env.local
# Exemplo com Neon:
# DATABASE_URL="postgresql://user:password@ep-name.us-east-2.aws.neon.tech/dbname?sslmode=require"

# Configurar JWT_SECRET
# JWT_SECRET="seu-secreto-super-seguro-para-producao"
```

### 3. Inicializar Banco de Dados
```bash
# Push do schema para o banco
npm run db:push

# Gerar Prisma Client
npm run db:generate

# Popular com dados iniciais
npm run seed
```

### 4. Executar Aplicação
```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar produção
npm run start
```

## 🔑 Credenciais de Acesso

Após executar o seed, use estas credenciais para acessar o painel:

- **Email**: admin@admin.com
- **Senha**: admin123
- **URL**: http://localhost:3000/admin/login

## 📁 Estrutura do Projeto

```
/app
 ├─ api
 │   ├─ auth
 │   │   ├─ login/route.ts      # Login de admin
 │   │   └─ logout/route.ts     # Logout de admin
 │   ├─ anuncios/route.ts       # API pública de anúncios
 │   └─ admin
 │       ├─ anuncios/route.ts   # CRUD admin (GET, POST)
 │       └─ anuncios/[id]/route.ts # CRUD admin (PUT, DELETE)
 ├─ admin
 │   ├─ login/page.tsx         # Página de login admin
 │   └─ anuncios/page.tsx      # Painel de gerenciamento
 ├─ page.tsx                   # Página pública inicial
 └─ layout.tsx                 # Layout principal

/lib
 └─ db.ts                      # Prisma Client singleton

/prisma
 ├─ schema.prisma              # Schema do banco
 └─ seed.ts                    # Dados iniciais

/middleware.ts                 # Proteção de rotas admin
```

## 🚀 Deploy na Vercel

### 1. Preparar para Deploy
```bash
# Build local para testar
npm run build

# Se não houver erros, está pronto para deploy
```

### 2. Configurar Variáveis de Ambiente na Vercel
- `DATABASE_URL`: String de conexão PostgreSQL (Neon recomendado)
- `JWT_SECRET`: Segredo JWT seguro (use gerador de senhas)
- `NODE_ENV`: production

### 3. Deploy Automático
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy para produção
vercel --prod
```

## 🗄️ Schema do Banco de Dados

### Admin
```typescript
model Admin {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String   // Hash bcryptjs
  createdAt DateTime @default(now())
}
```

### Anúncio
```typescript
model Anuncio {
  id        String   @id @default(uuid())
  titulo    String
  descricao String
  cidade    String
  destaque  Boolean  @default(false)
  ativo     Boolean  @default(true)
  estrelas  Int      @default(0)
  createdAt DateTime @default(now())
}
```

## 🔒 Segurança

- **Senhas**: Hash com bcryptjs (salt rounds: 10)
- **Autenticação**: JWT com httpOnly cookies
- **Proteção**: Middleware para rotas `/admin/*`
- **Variáveis de ambiente**: Configurações sensíveis no .env

## 🎨 UI Components Utilizados

- **Cards**: Exibição de anúncios
- **Tables**: Listagem no painel admin
- **Forms**: Criação/edição de anúncios
- **Dialogs**: Modais de confirmação
- **Badges**: Status e destaques
- **Switches**: Toggle de ativo/destaque
- **Selects**: Filtros e ordenação

## 🌟 Features Implementadas

### ✅ Painel Administrativo
- [x] Login seguro
- [x] Listagem de anúncios
- [x] Criar anúncio
- [x] Editar anúncio
- [x] Excluir anúncio
- [x] Ativar/Pausar
- [x] Marcar destaque
- [x] Definir estrelas
- [x] Dark mode

### ✅ Site Público
- [x] Listagem responsiva
- [x] Filtros (cidade, busca)
- [x] Ordenação (destaques, recentes, estrelas)
- [x] Cards informativos
- [x] Badges de destaque
- [x] Sistema de estrelas

### ✅ Deploy Ready
- [x] Build sem erros
- [x] Serverless compatible
- [x] Environment variables
- [x] PostgreSQL (Neon ready)

## 🤝 Contribuição

1. Fork o projeto
2. Crie sua feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

🚀 **Pronto para produção!** 

Siga os passos acima e terá uma plataforma de anúncios fully funcional em minutos.