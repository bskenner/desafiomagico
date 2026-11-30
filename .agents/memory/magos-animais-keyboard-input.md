---
name: Magos Animais — keyboard-only play & global hotkey constraints
description: Non-obvious key-collision rules to respect when adding any global/screen hotkey to this typing game.
---

The game must be fully playable without a mouse, but the core mechanic is the
child typing letters/digits. So any global or screen-level hotkey can collide
with typed input. Two collisions already bit us:

- **Global "M" = mute must be suppressed while typing.** The letter M is a valid
  spell character, so a naive global M handler would toggle sound whenever the
  child types M. Guard it with: (1) a module flag that SpellSequence sets true on
  mount / false on unmount, and (2) an INPUT/TEXTAREA `document.activeElement`
  check (the character-name field). **How to apply:** any new letter/digit hotkey
  needs the same two guards, or it will fire mid-word.

- **PracticeMode difficulty nav uses arrows + Escape only — never number keys.**
  Hard mode requires the child to type digits 0-9, so binding 1/2/3 to difficulty
  would steal those keystrokes. Arrows and Escape are safe because SpellSequence's
  key listener only processes `/^[A-Za-z0-9]$/` and ignores everything else.
  **Why:** the safe key space for non-typing controls is "anything not matched by
  that regex" (arrows, Escape, Enter-when-not-typing). Prefer those for nav.

- **Screen listeners must be gated so only the active screen consumes keys.** e.g.
  LocationSelect/GameMap arrow handling is disabled while PracticeMode is open
  (keyboardEnabled / !showPractice flags). When adding a modal with its own keys,
  gate the background screen's listeners the same way to avoid double-handling.
  **Why:** GameMap's window arrow listener once had no overlay guard — arrows in
  an arrow-driven overlay silently moved the hidden player and could start an
  invisible battle. Any full-screen overlay must be added to every underlying
  keyboardEnabled gate (LocationSelect AND GameMap AND the L/C hotkey effect).

- **Exploration hotkey map so far:** L = Vendinha, C = Poções de Cores, P = portal,
  M = mute (global, guarded). L/C live in one shared ExplorationMode effect that
  is disabled during battle and while any overlay is open; letter hotkeys are only
  safe there because SpellSequence (typing) is never mounted on those screens.

- **TAB = mode/tab switch inside overlays** (Marketplace tabs, PotionLab
  Desafio/Descobrir). Tab is safe: not matched by the typing regex and overlays
  are arrow/Enter-driven, so trapping focus costs nothing for this audience.

- **Global Enter handlers must not blanket-defer to any focused `<button>`.**
  Clicking a button leaves it focused in Chrome/Firefox, so "if activeElement is
  a button, skip" broke click-animal-then-Enter-to-start. **How to apply:** mark
  only the buttons that should own Enter with `data-enter-activates` and check
  `activeElement.hasAttribute("data-enter-activates")` in the global handler
  (pattern in CharacterSelect).
