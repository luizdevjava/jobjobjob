# 🚀 INSTRUÇÕES DEPLOY NA VERCEL

## 📋 Pré-requisitos

1. **Conta Vercel**: Crie uma conta em [vercel.com](https://vercel.com)
2. **GitHub**: Repositório com o código do projeto
3. **Neon Database**: Conta PostgreSQL serverless ([neon.tech](https://neon.tech))

## 🔧 Configuração do Projeto

### 1. Variáveis de Ambiente

Configure estas variáveis na Vercel:

```
DATABASE_URL=postgresql://usuario:senha@ep-nome-regiao.us-east-2.aws.neon.tech/dbname?sslmode=require
JWT_SECRET=seu-jwt-secret-super-seguro-use-gerador-de-senhas
NODE_ENV=production
```

**Como obter DATABASE_URL:**
1. Acesse [neon.tech](https://neon.tech)
2. Crie um novo projeto
3. Copie a string de conexão
4. Substitua `senha` pela senha gerada

**Como gerar JWT_SECRET:**
```bash
# Usar gerador online ou comando:
openssl rand -base64 32
```

### 2. Build Settings

Na Vercel, configure:
- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### 3. Deploy Automático

**Opção A: GitHub Integration**
1. Conecte seu repositório GitHub à Vercel
2. Faça push das mudanças
3. Deploy automático iniciará

**Opção B: Vercel CLI**
```bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer deploy
vercel

# Deploy para produção
vercel --prod
```

## 🗄️ Configuração do Banco de Dados

### 1. Após Deploy

1. Acesse o painel Neon
2. Abra o **Neon Console**
3. Execute o schema Prisma:

```sql
-- Criar tabelas manualmente se necessário
CREATE TABLE IF NOT EXISTS "Admin" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "Anuncio" (
    "id" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "cidade" TEXT NOT NULL,
    "destaque" BOOLEAN NOT NULL DEFAULT false,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "estrelas" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Anuncio_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Admin_email_key" ON "Admin"("email");
```

### 2. Criar Admin

Use a API diretamente ou crie um script:

```bash
# Via curl (substitua URL e dados)
curl -X POST https://seu-app.vercel.app/api/admin/anuncios \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@admin.com","password":"admin123"}'
```

## 🧪 Testes Pós-Deploy

### 1. Verificar Funcionalidades

- [ ] Site público carrega: `https://seu-app.vercel.app`
- [ ] Painel admin acessível: `https://seu-app.vercel.app/admin/login`
- [ ] Login funciona com credenciais
- [ ] CRUD de anúncios operacional
- [ ] Filtros e busca funcionando

### 2. Debug

Se houver problemas:
1. Verifique **Logs** na Vercel
2. Confirme variáveis de ambiente
3. Teste conexão com banco Neon
4. Verifique se as tabelas foram criadas

## 📊 Monitoramento

### 1. Vercel Analytics
- Ative na dashboard Vercel
- Monitore performance e tráfego

### 2. Neon Monitoring
- Acompanhe uso do banco
- Configure alertas se necessário

## 🔄 Atualizações

### Automatic Deploy
- Push para branch `main` → Deploy automático
- Configure branches de staging se desejar

### Manual Updates
```bash
vercel --prod
```

## 🚨 Troubleshooting Comum

### Build Errors
- Verifique versão do Node.js (>=18)
- Confirme todas dependências no package.json
- Remova `output: "standalone"` do next.config.ts

### Database Connection
- Teste DATABASE_URL no console Neon
- Verifique se SSL está habilitado
- Confirme se as tabelas existem

### Auth Issues
- Verifique JWT_SECRET configurado
- Confirme cookies httpOnly funcionando
- Teste middleware de proteção

## ✅ Checklist Final de Deploy

- [ ] Repositório no GitHub
- [ ] Variáveis de ambiente configuradas
- [ ] Build settings corretos
- [ ] Banco Neon criado e conectado
- [ ] Tabelas criadas no banco
- [ ] Admin user criado
- [ ] Testes funcionais passando
- [ ] Domínio customizado (opcional)
- [ ] SSL configurado (automático na Vercel)

---

🎉 **Parabéns!** Sua plataforma de anúncios está no ar!

### URLs Importantes:
- **Site Público**: `https://seu-app.vercel.app`
- **Painel Admin**: `https://seu-app.vercel.app/admin/login`
- **Dashboard Vercel**: `https://vercel.com/dashboard`
- **Console Neon**: `https://console.neon.tech`

### Suporte:
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Neon Docs**: [neon.tech/docs](https://neon.tech/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)