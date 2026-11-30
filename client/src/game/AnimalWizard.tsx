import React from "react";
import { useCharacter } from "@/lib/stores/useCharacter";
import { animalAvatars } from "./assets/avatars";
import { clothingItems } from "./assets/clothing";
import { SpriteImage } from "./RetroUI";

interface AnimalWizardProps {
  size?: "small" | "medium" | "large";
  showName?: boolean;
  animate?: boolean;
  onClick?: () => void;
  isCasting?: boolean;
}

const AnimalWizard: React.FC<AnimalWizardProps> = ({
  size = "medium",
  showName = false,
  animate = false,
  onClick,
  isCasting = false,
}) => {
  const { character } = useCharacter();

  const sizeMap = { small: 51, medium: 102, large: 102 } as const;
  const spriteSize = sizeMap[size];

  const selectedAnimal =
    animalAvatars.find((a) => a.id === character.animalType) || animalAvatars[0];

  // Selected hat / clothing accessory (overlay on top of the body sprite)
  const selectedClothing = clothingItems.find(
    (c) => c.id === character.clothingId
  );
  const hasHat = !!selectedClothing && selectedClothing.id !== "no_hat";

  return (
    <div
      className="relative flex flex-col items-center justify-center cursor-pointer"
      onClick={onClick}
      style={{ fontFamily: "'Press Start 2P', cursive" }}
    >
      <div
        className={`relative ${animate ? "hover:-translate-y-1 transition-transform" : ""} ${
          isCasting ? "animate-spell-cast" : ""
        }`}
        style={{
          filter: "drop-shadow(3px 3px 0 rgba(0,0,0,0.5))",
          zIndex: 20,
          width: spriteSize,
          height: spriteSize,
        }}
      >
        <SpriteImage
          animalId={selectedAnimal.id}
          animalName={selectedAnimal.name}
          size={spriteSize}
          fallbackSvg={selectedAnimal.svg}
        />

        {/* Hat / clothing overlay — sits on top of the head area */}
        {hasHat && (
          <div
            aria-hidden
            dangerouslySetInnerHTML={{ __html: selectedClothing!.svg }}
            style={{
              position: "absolute",
              top: -Math.round(spriteSize * 0.18),
              left: "50%",
              transform: "translateX(-50%)",
              width: Math.round(spriteSize * 0.7),
              height: Math.round(spriteSize * 0.7),
              pointerEvents: "none",
              imageRendering: "pixelated",
            }}
          />
        )}
      </div>

      {showName && (
        <div
          className="mt-2 text-center"
          style={{
            fontSize: size === "large" ? "12px" : size === "medium" ? "10px" : "9px",
            color: "white",
            textShadow: "2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000",
            padding: "2px 6px",
          }}
        >
          {character.name || "Wizard"}
        </div>
      )}
    </div>
  );
};

export default AnimalWizard;
