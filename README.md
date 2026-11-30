# Magos Animais (Desafio Mágico)

Jogo educativo de digitação para crianças que ainda estão aprendendo a ler. A criança escolhe um mago animal, explora reinos no mapa e enfrenta inimigos e chefões digitando letras e números para lançar feitiços. Também tem loja, poções, grimório, conquistas, modo de prática e save na nuvem com um "código mágico", sem precisar de login. Dá para jogar pelo teclado (sem mouse) e no celular ou tablet por toque.

Este repositório é uma cópia completa do projeto [Desafio Magico](https://replit.com/@bskenner86/Desafio-Magico) no Replit.

## Como rodar

Requisitos: Node.js 20 e um banco PostgreSQL (para o save na nuvem).

```bash
npm install
cp .env.example .env
# edite o .env e coloque um DATABASE_URL válido
npx drizzle-kit push
npm run dev
```

O servidor sobe em `http://localhost:5000`.

O progresso local fica no `localStorage` do navegador. O save na nuvem (código mágico) usa PostgreSQL via `DATABASE_URL`. O servidor importa esse módulo na inicialização, então a variável precisa estar definida para o `npm run dev` funcionar.

Scripts úteis:

- `npm run dev` — desenvolvimento (Vite + API)
- `npm run build` / `npm start` — build e execução em produção
- `npm run db:push` — aplica o schema no banco
- `npm run check` — verificação de tipos TypeScript
