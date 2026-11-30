---
name: framer-motion onAnimationComplete gotcha
description: Why a screen transition felt slow — onAnimationComplete placed on a non-animating motion element never fires.
---

`onAnimationComplete` on a framer-motion element only fires if that element
itself has animation props (`initial`/`animate`/`transition` or `variants`).
Putting it on a wrapper `motion.div` that has no animation props means the
callback never runs.

**Why:** In the map transition, the handler sat on the outer wrapper while only
the inner div animated (0.3s). The callback never fired, so every screen change
silently fell back to its safety `setTimeout` (~800ms) — felt sluggish and
logged a "fallback triggered" message on every transition. Fix: move
`onAnimationComplete` onto the inner animating element and keep the fallback as a
short safety net just above the animation duration.

**How to apply:** Any time a transition/animation completion callback "doesn't
fire" or only a fallback timer drives the next step, check that the callback is
attached to the element that actually animates, not a static wrapper.
