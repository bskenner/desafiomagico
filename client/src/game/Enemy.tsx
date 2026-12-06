import React, { useEffect, useState } from "react";
import { animalAvatars } from "./assets/avatars";
import { SpriteImage } from "./RetroUI";

export type EnemyReaction =
  | "idle"
  | "dodge-left"
  | "dodge-right"
  | "hop"
  | "duck"
  | "windup";

interface EnemyProps {
  type: string;
  name: string;
  size?: "small" | "medium";
  isDamaged?: boolean;
  /** Incrementing counter — every change triggers the current reaction. */
  reactionKey?: number;
  /** Which reaction to play when reactionKey changes. */
  reaction?: EnemyReaction;
  showName?: boolean;
}

// All available sprite ids in /public/sprites/{id}_sprite.png — used directly
// when LocationData enemy `type` matches one of these.
const SPRITE_IDS = new Set<string>([
  // original animal wizards
  "cat", "owl", "fox", "bear", "frog", "rabbit",
  // wizard variants
  "wizard_purple", "wizard_fire", "wizard_ice",
  // new themed creatures (sprite sheet "Inimigos do Wizard Alphabet Quest")
  "bee", "book", "snake", "goblin", "ghost",
  "golem", "lizard", "ogre", "bird", "gem",
]);

// Aliases: map legacy enemy `type` strings (in LocationData) to a real sprite id.
const TYPE_ALIASES: Record<string, string> = {
  toad: "wizard_purple",
  rat: "goblin",
  bat: "ghost",
  spider: "bee",
  dog: "fox",
  peacock: "bird",
  dragon: "wizard_fire",
  eagle: "owl",
};

const REACTION_CLASS: Record<EnemyReaction, string> = {
  "idle": "animate-enemy-idle",
  "dodge-left": "animate-enemy-dodge-left",
  "dodge-right": "animate-enemy-dodge-right",
  "hop": "animate-enemy-hop",
  "duck": "animate-enemy-duck",
  "windup": "animate-enemy-windup",
};

const Enemy: React.FC<EnemyProps> = ({
  type,
  name,
  size = "medium",
  isDamaged = false,
  reactionKey = 0,
  reaction = "idle",
  showName = true,
}) => {
  const spriteSize = size === "small" ? 51 : 102;
  const resolvedId = SPRITE_IDS.has(type)
    ? type
    : TYPE_ALIASES[type] ?? animalAvatars[0].id;
  const fallbackAnimal =
    animalAvatars.find((a) => a.id === resolvedId) || animalAvatars[0];

  // Track the active reaction so we can re-trigger CSS animations even when
  // the same reaction is requested twice in a row (force re-mount via key).
  const [activeReaction, setActiveReaction] = useState<EnemyReaction>("idle");
  const [animationNonce, setAnimationNonce] = useState(0);

  useEffect(() => {
    if (reaction === "idle") {
      setActiveReaction("idle");
      return;
    }
    setActiveReaction(reaction);
    setAnimationNonce((n) => n + 1);
    // Return to idle after the reaction animation finishes (max 450ms)
    const t = window.setTimeout(() => setActiveReaction("idle"), 460);
    return () => window.clearTimeout(t);
  }, [reactionKey, reaction]);

  const reactionClass = REACTION_CLASS[activeReaction];

  return (
    <div
      className="flex flex-col items-center"
      style={{ zIndex: 20, fontFamily: "'Press Start 2P', cursive" }}
    >
      <div
        // key forces React to remount the animated wrapper, restarting the CSS
        // animation cleanly even if the same reaction fires repeatedly.
        key={`${activeReaction}-${animationNonce}`}
        className={`${reactionClass} ${isDamaged ? "animate-enemy-shake animate-damage-flash" : ""}`}
        style={{ filter: "drop-shadow(3px 3px 0 rgba(0,0,0,0.5))" }}
      >
        <SpriteImage
          animalId={resolvedId}
          animalName={name}
          size={spriteSize}
          fallbackSvg={fallbackAnimal.svg}
        />
      </div>
      {showName && (
        <div
          style={{
            fontSize: "9px",
            marginTop: "6px",
            padding: "3px 8px",
            background: "white",
            color: "black",
            border: "3px solid #6b7280",
            borderRadius: "4px",
            boxShadow: "2px 2px 0 rgba(0,0,0,0.5)",
          }}
        >
          {name}
        </div>
      )}
    </div>
  );
};

export default Enemy;
