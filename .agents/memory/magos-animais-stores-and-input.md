---
name: Magos Animais — stores & typed-char source of truth
description: Persistence pattern to use vs avoid, and which component owns the real typed-character signal.
---

## Zustand persistence
- Use the standard `zustand/middleware` `persist` (+ `partialize`) for any persisted store. Current persisted stores and keys: `useGameResources`→`game-resources`, `useSpells`→`spells-store`, `useCharacter`→`character-store`, learning→`magos-animais-learning`, plus `useGame` (only `defeatedBosses` + `currentPortalLocation`).
- **Why / lesson:** these stores formerly used a hand-rolled `customPersist` that read `initialState` from localStorage into a variable but never applied it on init, so the rehydrated value was dead and gold/items/spellHistory/character silently reset on every reload. It's been removed — never reintroduce that pattern. Switching the old raw-JSON localStorage values to persist's `{state,version}` envelope is safe (old data was never applied anyway; first write rewrites the key).

## Realm progression & portals
- `unlockRequirement.bossDefeated` in `LocationData.tsx` (main-scenario realms) must be keyed on the boss's **bossType** (`bear`/`owl`/`dragon`), NOT a boss id like `forest_boss`. `defeatBoss()` stores `bossType` in `defeatedBosses`, and `getAvailableLocations` matches against it. Mismatch = later realms never unlock.
- The final boss location (mountain_peak) has **no `nextScenarioId`**. Anything that announces/offers a portal (BattleScreen victory log, ExplorationMode "Portal Mágico Aberto!" toast, GameMap `showPortal` tile) must guard on `getLocationById(...).nextScenarioId` so the final boss shows a completion message instead of a dead portal.

## Typed-character source of truth
- The characters a child actually types live ONLY in `SpellSequence.tsx` (the random sequence the child must reproduce). The spell's `name` is unrelated to what was typed.
- Letter/number stickers (`letter_<lowercase>`, `number_<digit>` achievements) AND mastery (`useLearningProgress`) must be driven from `SpellSequence` typed chars, not from `spell.name`. BattleScreen used to loop over `spell.name` letters — that was a learning-analytics disconnect and was removed.
- **Why:** battle progress must count accepted correct keys, and children need to see partial progress without changing the mastery threshold or first-try rule for free practice.
- **How to apply:** increment letter/number achievements once per unique char per successful sequence (dedup with `new Set`). Practice mode keeps first-try mastery; battle mode also records a character as correct once the child fixes it and types the expected key. Show partial counts for `1 <= correct < MASTERY_THRESHOLD` separately from mastered counts.
- Live render path: `App.tsx` renders `CharacterSelect` (phase ready) and `ExplorationMode` (phase playing); ExplorationMode → `GameMap` + `BattleScreen`; BattleScreen → `SpellEffects`. Wire new gameplay through these, not through any old "canvas" screen.
- The old all-in-one screen and its exclusive deps were deleted as dead code (an unused GameCanvas that App imported but never rendered, plus GameUI, ItemShop, MagicSpell, and the SpellBook visual component). `SpellBook.tsx` is now **data-only**: it exports `allSpells`, `getActiveSpell`, `getSpellPower`, and the `Spell` type (moved in from the deleted MagicSpell) — consumed by BattleScreen + SpellEffects. Don't reintroduce a spell-book UI expecting it to be wired up.
- Char pools per difficulty exclude some chars; only the `hard` pool now contains every digit 0-9, so `number_0` / full "10 de 10 números" is reachable only at hard difficulty.
