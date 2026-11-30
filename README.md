# Magos Animais (Desafio Mágico)

Jogo educativo de digitação para crianças que ainda estão aprendendo a ler. A criança escolhe um mago animal, explora reinos no mapa e enfrenta inimigos e chefões digitando letras e números para lançar feitiços. Também tem loja, poções, grimório, conquistas, modo de prática e save na nuvem com um "código mágico", sem precisar de login. Dá para jogar pelo teclado (sem mouse) e no celular ou tablet por toque.

Este repositório é uma cópia do projeto [WizardAlphabetQuest](https://replit.com/@bskenner86/WizardAlphabetQuest) no Replit.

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

## Arquivos que não puderam ser copiados do Replit

A ferramenta de leitura do Replit só devolve arquivos de texto de até cerca de 100 KB, e o app não estava publicado numa URL pública de onde os estáticos pudessem ser baixados. Por isso estes arquivos **não** estão no repositório e precisam ser copiados manualmente do Replit (Download do projeto ou dos arquivos no editor):

**Críticos para o jogo (ficam em `client/public/`):**

- `client/public/geometries/heart.gltf` (arquivo de texto maior que 100 KB)
- `client/public/sounds/background.mp3`
- `client/public/sounds/battle.mp3`
- `client/public/sounds/hit.mp3`
- `client/public/sounds/spell_fire.mp3`
- `client/public/sounds/spell_ice.mp3`
- `client/public/sounds/spell_light.mp3`
- `client/public/sounds/success.mp3`
- `client/public/sprites/bear_sprite.png`
- `client/public/sprites/bee_sprite.png`
- `client/public/sprites/bird_sprite.png`
- `client/public/sprites/book_sprite.png`
- `client/public/sprites/cat_sprite.png`
- `client/public/sprites/fox_sprite.png`
- `client/public/sprites/frog_sprite.png`
- `client/public/sprites/gem_sprite.png`
- `client/public/sprites/ghost_sprite.png`
- `client/public/sprites/goblin_sprite.png`
- `client/public/sprites/golem_sprite.png`
- `client/public/sprites/lizard_sprite.png`
- `client/public/sprites/ogre_sprite.png`
- `client/public/sprites/owl_sprite.png`
- `client/public/sprites/rabbit_sprite.png`
- `client/public/sprites/snake_sprite.png`
- `client/public/sprites/wizard_fire_sprite.png`
- `client/public/sprites/wizard_ice_sprite.png`
- `client/public/sprites/wizard_purple_sprite.png`
- `client/public/textures/asphalt.png`
- `client/public/textures/forest_bg.png`
- `client/public/textures/grass.png`
- `client/public/textures/sand.jpg`
- `client/public/textures/sky.png`
- `client/public/textures/wood.jpg`

**Outros:**

- `package-lock.json` original (também passou de 100 KB). Se houver um `package-lock.json` neste repositório, ele foi gerado de novo a partir do `package.json` e pode diferir do lockfile do Replit.
- `generated-icon.png` (ícone do Replit)
- Imagens de referência em `attached_assets/`:
  - `ChatGPT Image May 15, 2025, 06_14_08 PM.png`
  - `Gemini_Generated_Image_5z332j5z332j5z33_1779739722017.png`
  - `Gemini_Generated_Image_aflgr4aflgr4aflg_1779740394961.png`
  - `Gemini_Generated_Image_tepudktepudktepu_1779739359140.png`
  - `image_1779476301944.png`
  - `image_1779738687004.png`
  - `image_1779740433177.png`
  - `image_1780083244770.png`
  - `image_1780084045597.png`
  - `pokecats_1779738105708.png`
  - `pokecats_1779738719145.png`

Sem os sprites, o jogo mostra um fallback em texto. Sem `grass.png` e os áudios, o fundo e o som ficam faltando. Nenhum segredo (por exemplo `DATABASE_URL`) foi copiado.
