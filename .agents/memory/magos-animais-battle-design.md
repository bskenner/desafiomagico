---
name: Magos Animais — battle & resource design decisions
description: Deliberate gameplay rules for the kids' typing game's battle/economy, so future changes stay consistent.
---

Target audience: pre-literate Portuguese-speaking children (≤8). Priority is
"never get stuck / never punish harshly" over balance.

- **The basic spell "Luz" is intentionally free (manaCost 0).**
  **Why:** A child can face a boss (cannot flee — Escape is disabled in boss
  fights) with 0 mana and every other spell greyed out, which feels like a
  soft-lock. A free basic attack guarantees there is always one castable spell.
  Mana only gates the stronger spells (Fogo/Gelo/Arcana).
  **How to apply:** Keep at least one zero-cost spell available. Don't re-add a
  mana cost to Luz without another always-available action.

- **Mana regenerates DURING battle.** ExplorationMode stays mounted while a
  battle runs (BattleScreen renders as its child), so ExplorationMode's mana
  regen interval keeps ticking. Don't assume the map screen is unmounted during
  combat.

- **Resource `items[]` is a deduped set** — `addItem` ignores an id already
  present, so the player holds at most one of each item id at a time. Any
  per-item "count" UI maxes at 1 per id. Health potions are consumed in battle
  via the "Curar" button (key C), which removes the id with `useItem`.

- **Healing in battle does not consume the turn** (forgiving by design).

- **Battle lifecycle: ExplorationMode stays mounted, but GameMap does NOT.**
  GameMap renders only when `battleState === 'exploring'`; during battle it
  unmounts and BattleScreen takes over. On battle end it remounts fresh —
  player resets to center (5,5) and enemies regenerate at new positions.
  **Why:** this debunks the recurring "death loop on defeat" claim — the player
  is never respawned on top of the defeated enemy, so the chase timer cannot
  instantly re-trigger a battle. Don't waste time re-investigating that.

- **Enemy-turn effect must guard `playerHealth <= 0`.** The effect deps include
  `playerHealth`; on defeat `setPlayerHealth(0)` re-runs it. Without the guard it
  scheduled a second enemy attack (duplicate flash/shake + a redundant
  `onBattleEnd(false)`). Guard is `if (playerTurn || enemyHealth <= 0 || playerHealth <= 0) return;`.
  Flee button is likewise disabled when `playerHealth <= 0`.

- **`onBattleEnd(false)` means BOTH flee and HP-defeat** — they're indistinguishable
  at the call site, so the loss message must stay neutral (don't say "you fled").

- **Enemy attack scales with the realm's `difficulty` (1-5), not flat.** ExplorationMode
  stamps `difficulty = currentLocation.difficulty` onto BOTH boss and normal enemies;
  BattleScreen falls back to 1 if missing. Bosses hit harder than normal enemies at the
  same realm, crit multiplier is gentle and damage is capped.
  **Why:** a flat enemy damage made early realms scary and late realms trivial; the
  curve must rise with the realm so progression feels earned without ever one-shotting a
  100-HP child. **How to apply:** keep the per-realm scaling + a hard damage cap; never
  let a single hit approach 100.

- **Typing difficulty is driven by `locationDifficulty`, decoupled from spell damage.**
  SpellSequence takes an optional `locationDifficulty` (default 1; PracticeMode omits it
  so practice stays easy). The character pool is a monotonic ladder and the effective
  level = max(spell level, realm level), so even the free "Luz" exposes more letters/
  digits in later realms while damage still comes only from the chosen spell.
  **Why:** the game must keep teaching new characters as the child advances even if they
  lean on the free spell — pedagogy progresses with the realm, not just with spell choice.

- **Typing is forgiving on time: wrong keys never cost time.** The minigame timer is
  length-based (~12s/char, min 30s, max 45s) and a wrong key only gives visual/sound
  feedback, breaks the perfect-combo bonus, and records the miss for spaced repetition.
  **Why:** time pressure + per-mistake penalties punish exactly the pre-literate kids
  who most need practice. Don't re-add a time penalty for mistakes.

- **The FINAL boss is intentionally not beatable with the free "Luz" alone.** Boss HP is
  capped (so fights don't drag) but the final boss realistically needs Fogo/Gelo/Arcana
  and/or shop potions. This is acceptable ONLY because losing is non-punishing (free
  retry, no progress/gold lost) and mana regenerates in-battle so Fogo is sustainable.
  **Why:** it rewards learning the harder spells without ever creating a true soft-lock.
  **How to apply:** if you raise boss survivability, keep at least one accessible path
  (sustainable Fogo via mana regen, or potions) — never make Luz-only the only option AND
  unwinnable at the same time.
