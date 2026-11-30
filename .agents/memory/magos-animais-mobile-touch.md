---
name: Suporte a toque/mobile
description: Decisões e pegadinhas do modo toque (celular/tablet) no Magos Animais
---

# Suporte a toque/mobile

- **Detecção de toque**: tudo passa por `useIsMobile().isTouchDevice`. iPads modernos se apresentam como "Macintosh" no user agent — a detecção precisa de `maxTouchPoints > 1` junto com o UA de Mac. Não usar só regex de UA.
- **Modo de teste**: `?touch=1` na URL força o modo toque — é assim que se verifica a interface móvel com a ferramenta de screenshot em viewport de desktop. Manter esse override ao mexer no hook.
- **Mapa em telas pequenas**: a grade do mapa é encolhida com um wrapper + `transform: scale` (origem top-left), NUNCA mudando TILE_SIZE — todas as posições de inimigos/jogador/balões são múltiplos de TILE_SIZE e escalam juntas. O wrapper recebe width/height já escalados para não sobrar área de rolagem morta. Lembrar dos 9px de gaps (1px entre 10 tiles) no cálculo da largura total.
- **Balões de texto**: ficam FORA da grade escalada (irmãos dela, com coordenadas multiplicadas pela escala) para o texto não encolher e ficar ilegível.
- **D-pad de toque**: usa `onPointerDown` + `preventDefault` (sem `onClick`) — evita atraso de clique e movimento duplo por "ghost click". `touchAction: 'none'` impede rolagem da página.
- **Autofocus em campos de texto**: nunca focar input automaticamente quando `isTouchDevice` — abre o teclado do celular na hora e cobre a tela.
- **Teclado virtual**: teclas com `flex-1 min-w-0 max-w-10` (não largura fixa) — linhas de 10 teclas de 40px estouram telas <440px.
- **Dicas na tela**: textos que citam teclas (Pressione P, use as setas) precisam de variante de toque condicionada a `isTouchDevice`.
