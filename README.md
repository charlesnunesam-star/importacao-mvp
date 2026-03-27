# Importacao MVP

## Como rodar

1. Copie `.env.example` para `.env` e ajuste o PostgreSQL.
2. Instale dependências:

```bash
npm install
```

3. Gere Prisma e rode migration:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Rode o seed:

```bash
npx prisma db seed
```

5. Suba o projeto:

```bash
npm run dev
```

## Login inicial

- E-mail: `admin@empresa.com`
- Senha: `123456`

## Observações

- Este é um boilerplate inicial para uso interno.
- O `userId` em criação de simulação ainda está mockado e deve ser ligado à sessão real.
- A tela de nova simulação é propositalmente simples para facilitar o primeiro teste.
