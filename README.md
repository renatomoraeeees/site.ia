# MORUS — Operations Intelligence Platform

Plataforma de inteligência operacional: dashboards, workflows, contratos, métricas e integrações (Tiflux, SAP) em uma interface unificada.

**Stack:** Next.js 16 · React 19 · Tailwind CSS 4 · shadcn/ui · Zustand · Framer Motion · Recharts

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000

## Deploy (Vercel)

1. Suba este repositório para o GitHub
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório
3. A Vercel detecta Next.js automaticamente — clique em **Deploy**

Nenhuma variável de ambiente é necessária. O Prisma/SQLite (`prisma/`, `.env.example`) está incluído para uso futuro, mas não é utilizado em produção.
