---
name: Magos Animais — música e mute/unmute
description: Regra de posse da música entre exploração e batalha; como o unmute é retomado sem sobreposição.
---

# Regra: cada tela é dona da sua música

- **Regra:** só uma trilha toca por vez. Quem retoma a música no unmute é a tela ativa: ExplorationMode só dá play na música de fundo se `useGame.getState().battleState === 'exploring'`; BattleScreen tem sua própria assinatura em `useAudio.subscribe` que chama `playBattleMusic()` no unmute.
- **Why:** sem a checagem de `battleState`, desmutar no meio da luta fazia a música de exploração tocar por cima da música de batalha (as duas assinaturas reagem ao mesmo evento de unmute).
- **How to apply:** ao adicionar qualquer nova tela/estado com trilha própria, dê a ela a própria assinatura de unmute E adicione a guarda de estado nas outras assinaturas. `toggleMute` pausa as duas trilhas no mute; `stopBattleMusic` retoma o fundo só se não estiver mutado.
- Detalhe cosmético conhecido: `playBattleMusic` zera `currentTime`, então desmutar em batalha reinicia a trilha do começo (aceito, não corrigir sem pedido).
