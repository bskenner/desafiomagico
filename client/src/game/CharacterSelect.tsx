import React, { useState, useEffect, useRef } from "react";
import { useCharacter } from "@/lib/stores/useCharacter";
import { animalAvatars } from "./assets/avatars";
import { useGame } from "@/lib/stores/useGame";
import { useAudio } from "@/lib/stores/useAudio";
import { useSettings } from "@/lib/stores/useSettings";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { SpriteImage } from "./RetroUI";
import CloudSaveModal from "./CloudSaveModal";
const grassTile = "/textures/grass.png";

// === RETRO PIXEL STYLE CONSTANTS ===
const PIXEL_FONT = "'Press Start 2P', cursive";
const DIALOG_BORDER = "6px solid #6b7280";
const DIALOG_SHADOW = "4px 4px 0px rgba(0,0,0,0.5)";
const WHITE_SHADOW_TEXT = "2px 2px 0px #000";

// Retro dialog box (white bg, thick gray border, hard shadow)
const DialogBox: React.FC<React.PropsWithChildren<{ className?: string; style?: React.CSSProperties }>> = ({ children, className = "", style = {} }) => (
  <div
    className={className}
    style={{
      backgroundColor: "white",
      color: "black",
      border: DIALOG_BORDER,
      borderRadius: "8px",
      boxShadow: DIALOG_SHADOW,
      padding: "16px 20px",
      imageRendering: "pixelated",
      ...style,
    }}
  >
    {children}
  </div>
);

// Decorative pixel tree component
const PixelTreeDecoration: React.FC<{ top: string; left: string; size: number }> = ({ top, left, size }) => (
  <div
    style={{
      position: "absolute",
      top,
      left,
      transform: "translate(-50%, -50%)",
      pointerEvents: "none",
      filter: "drop-shadow(3px 3px 0 rgba(0,0,0,0.4))",
      zIndex: 0,
    }}
    aria-hidden="true"
  >
    <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
      {/* dark green outer */}
      <rect x="6" y="2" width="8" height="2" fill="#1a4012" />
      <rect x="4" y="4" width="12" height="2" fill="#1a4012" />
      <rect x="3" y="6" width="14" height="3" fill="#1a4012" />
      <rect x="4" y="9" width="12" height="2" fill="#1a4012" />
      {/* mid green */}
      <rect x="6" y="4" width="8" height="1" fill="#2d6a1f" />
      <rect x="5" y="5" width="10" height="3" fill="#2d6a1f" />
      <rect x="6" y="8" width="8" height="2" fill="#2d6a1f" />
      {/* highlight green */}
      <rect x="7" y="5" width="4" height="2" fill="#4a9c33" />
      <rect x="8" y="4" width="2" height="1" fill="#5fb540" />
      {/* trunk */}
      <rect x="9" y="11" width="2" height="5" fill="#5a3410" />
      <rect x="8" y="16" width="4" height="2" fill="#3a2410" />
    </svg>
  </div>
);

// Speaker icon for sound toggle (pixel style)
const PixelSpeaker: React.FC<{ muted: boolean }> = ({ muted }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
    <rect x="2" y="7" width="3" height="6" fill="#000" />
    <rect x="5" y="6" width="2" height="8" fill="#000" />
    <rect x="7" y="5" width="2" height="10" fill="#000" />
    {!muted && (
      <>
        <rect x="11" y="7" width="1" height="6" fill="#000" />
        <rect x="13" y="5" width="1" height="10" fill="#000" />
        <rect x="15" y="3" width="1" height="14" fill="#000" />
      </>
    )}
    {muted && (
      <>
        <rect x="11" y="7" width="2" height="2" fill="#c00" />
        <rect x="15" y="7" width="2" height="2" fill="#c00" />
        <rect x="13" y="9" width="2" height="2" fill="#c00" />
        <rect x="11" y="11" width="2" height="2" fill="#c00" />
        <rect x="15" y="11" width="2" height="2" fill="#c00" />
      </>
    )}
  </svg>
);

const GRID_COLS = 3;

const CharacterSelect: React.FC = () => {
  const { character, updateCharacter } = useCharacter();
  const { toggleMute, isMuted } = useAudio();
  const { letterCase, toggleLetterCase } = useSettings();
  const { isTouchDevice } = useIsMobile();
  const [name, setName] = useState(character.name);
  const [showCloud, setShowCloud] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const startGame = () => {
    const finalName = name.trim() || "Mago";
    setName(finalName);
    // Always persist the typed name before starting — the input stays focused,
    // so onBlur may never fire before the phase changes.
    updateCharacter({ name: finalName });
    useGame.getState().start();
  };

  // Keep the name field focused so the child can type the name at any time —
  // no mouse needed. The arrow keys still pick the animal (handled below).
  // Em aparelhos de toque NÃO focamos automaticamente: isso abriria o
  // teclado do celular na hora, cobrindo a tela de escolha do animal.
  useEffect(() => {
    if (isTouchDevice) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(t);
  }, [isTouchDevice]);

  // Full keyboard control: the SETAS (arrows) always move the animal cursor
  // (even while typing the name) and ENTER always starts the game.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing) return; // ignore IME composition keys
      if (showCloud) return; // não capturar teclas com o modal da nuvem aberto
      const idx = Math.max(
        0,
        animalAvatars.findIndex((a) => a.id === character.animalType),
      );
      const pick = (next: number) => {
        if (next >= 0 && next < animalAvatars.length) {
          updateCharacter({ animalType: animalAvatars[next].id });
        }
      };

      switch (e.key) {
        case "ArrowRight":
          pick(Math.min(animalAvatars.length - 1, idx + 1));
          e.preventDefault();
          break;
        case "ArrowLeft":
          pick(Math.max(0, idx - 1));
          e.preventDefault();
          break;
        case "ArrowDown":
          pick(Math.min(animalAvatars.length - 1, idx + GRID_COLS));
          e.preventDefault();
          break;
        case "ArrowUp":
          pick(Math.max(0, idx - GRID_COLS));
          e.preventDefault();
          break;
        case "Enter":
          // Se um dos botões do topo (ABC/som/nuvem) está focado via TAB,
          // o Enter ativa o botão — assim eles funcionam só com o teclado.
          // Clicar num animal não bloqueia o Enter de começar o jogo.
          if (
            document.activeElement instanceof HTMLButtonElement &&
            document.activeElement.hasAttribute("data-enter-activates")
          )
            return;
          startGame();
          e.preventDefault();
          break;
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [name, character.animalType, updateCharacter, showCloud]);

  const selectedAnimal = animalAvatars.find(a => a.id === character.animalType) || animalAvatars[0];

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-2"
      style={{
        backgroundColor: "#2e2e2e",
        fontFamily: PIXEL_FONT,
      }}
    >
      {/* Game viewport — Pokemon GBA style framed scene */}
      <div
        className="relative w-full max-w-[900px]"
        style={{
          aspectRatio: "4 / 3",
          maxHeight: "calc(100vh - 16px)",
          backgroundImage: `url(${grassTile})`,
          backgroundSize: "96px 96px",
          backgroundRepeat: "repeat",
          backgroundColor: "#7ec850",
          border: "4px solid #111",
          imageRendering: "pixelated",
          color: "white",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {/* Decorative pixel trees scattered around the scene */}
        <PixelTreeDecoration top="18%" left="3%" size={64} />
        <PixelTreeDecoration top="55%" left="2%" size={72} />
        <PixelTreeDecoration top="78%" left="20%" size={56} />
        <PixelTreeDecoration top="22%" left="92%" size={60} />
        <PixelTreeDecoration top="62%" left="94%" size={68} />
        <PixelTreeDecoration top="85%" left="78%" size={56} />
        {/* Path of dirt down the middle */}
        <div
          style={{
            position: "absolute",
            top: "30%",
            left: "42%",
            width: "16%",
            height: "70%",
            background: "linear-gradient(180deg, #d4b878 0%, #c9a868 100%)",
            opacity: 0.85,
            zIndex: 0,
          }}
        />
        {/* Top dialog box — Title */}
        <div style={{ position: "absolute", top: 12, left: 12, right: 12, zIndex: 5 }}>
          <DialogBox>
            <div className="flex justify-between items-start gap-3">
              <div>
                <h1
                  style={{
                    fontSize: "clamp(18px, 3vw, 28px)",
                    margin: 0,
                    fontFamily: PIXEL_FONT,
                    lineHeight: 1.2,
                  }}
                >
                  Magos Animais
                </h1>
                <p
                  style={{
                    fontSize: "clamp(9px, 1.3vw, 12px)",
                    margin: "10px 0 0 0",
                    fontFamily: PIXEL_FONT,
                    lineHeight: 1.5,
                  }}
                >
                  Crie seu mago animal...
                </p>
              </div>
              {/* Ações do topo: alternar MAIÚSCULA/minúscula + ligar/desligar som */}
              <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
                <button
                  onClick={toggleLetterCase}
                  data-enter-activates
                  aria-label={
                    letterCase === "lower"
                      ? "Mudar para letras MAIÚSCULAS"
                      : "Mudar para letras minúsculas"
                  }
                  title="Alternar entre letras MAIÚSCULAS e minúsculas (ABC / abc)"
                  style={{
                    background: "white",
                    border: "3px solid #6b7280",
                    borderRadius: "4px",
                    padding: "6px 8px",
                    cursor: "pointer",
                    boxShadow: "2px 2px 0px rgba(0,0,0,0.5)",
                    imageRendering: "pixelated",
                    fontFamily: PIXEL_FONT,
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#111",
                    minWidth: "42px",
                  }}
                >
                  {letterCase === "lower" ? "abc" : "ABC"}
                </button>
                <button
                  onClick={toggleMute}
                  data-enter-activates
                  aria-label={isMuted ? "Ativar som" : "Desativar som"}
                  title="Tecla M liga/desliga o som"
                  style={{
                    background: "white",
                    border: "3px solid #6b7280",
                    borderRadius: "4px",
                    padding: "6px 8px",
                    cursor: "pointer",
                    boxShadow: "2px 2px 0px rgba(0,0,0,0.5)",
                    imageRendering: "pixelated",
                  }}
                >
                  <PixelSpeaker muted={isMuted} />
                </button>
                <button
                  onClick={() => setShowCloud(true)}
                  data-enter-activates
                  aria-label="Salvar ou carregar progresso na nuvem"
                  title="Salvar o progresso e usar em outro aparelho (código mágico)"
                  style={{
                    background: "white",
                    border: "3px solid #6b7280",
                    borderRadius: "4px",
                    padding: "6px 8px",
                    cursor: "pointer",
                    boxShadow: "2px 2px 0px rgba(0,0,0,0.5)",
                    fontSize: "18px",
                    lineHeight: 1,
                    color: "#111",
                    minWidth: "42px",
                  }}
                >
                  ☁️
                </button>
              </div>
            </div>
          </DialogBox>
        </div>

        {showCloud && <CloudSaveModal onClose={() => setShowCloud(false)} />}

        {/* Main area — two columns over the map */}
        <div
          className="absolute"
          style={{
            top: "30%",
            left: 0,
            right: 0,
            bottom: 0,
            padding: "0 5% 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {/* LEFT: Character preview */}
          <div
            style={{
              textAlign: "center",
              textShadow: WHITE_SHADOW_TEXT,
              flex: "1 1 240px",
              minWidth: "200px",
            }}
          >
            <div style={{ fontSize: "clamp(11px, 1.4vw, 13px)", marginBottom: "8px" }}>
              Seu Mago
            </div>
            {/* Big animal sprite (128x128 pixel art) */}
            <div
              className="mx-auto"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                filter: "drop-shadow(3px 3px 0 rgba(0,0,0,0.6))",
                imageRendering: "pixelated",
                margin: "8px auto",
              }}
            >
              <SpriteImage
                animalId={selectedAnimal.id}
                animalName={selectedAnimal.name}
                size={128}
                fallbackSvg={selectedAnimal.svg}
              />
            </div>
            <div
              style={{
                fontSize: "clamp(11px, 1.4vw, 14px)",
                marginTop: "6px",
                marginBottom: "16px",
              }}
            >
              {name || "Mago"}
            </div>

            {/* Name input — retro style */}
            <div style={{ textAlign: "left", maxWidth: "260px", margin: "0 auto" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "clamp(9px, 1.1vw, 11px)",
                  marginBottom: "6px",
                  textShadow: WHITE_SHADOW_TEXT,
                }}
              >
                Nome do Mago:
              </label>
              <input
                ref={inputRef}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => updateCharacter({ name })}
                maxLength={12}
                style={{
                  width: "100%",
                  padding: "10px",
                  fontFamily: PIXEL_FONT,
                  fontSize: "clamp(10px, 1.2vw, 12px)",
                  border: "4px solid #ffd43b",
                  outline: "none",
                  background: "white",
                  color: "black",
                  boxShadow:
                    "0 0 0 3px rgba(255,212,59,0.6), 2px 2px 0px rgba(0,0,0,0.5)",
                  boxSizing: "border-box",
                  imageRendering: "pixelated",
                }}
              />
            </div>
          </div>

          {/* RIGHT: Character selection */}
          <div
            style={{
              flex: "1 1 240px",
              textShadow: WHITE_SHADOW_TEXT,
              minWidth: "200px",
            }}
          >
            <div style={{ fontSize: "clamp(11px, 1.4vw, 13px)", marginBottom: "10px" }}>
              Escolha seu Animal
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: "8px",
              }}
            >
              {animalAvatars.map((animal) => {
                const isSelected = character.animalType === animal.id;
                return (
                  <button
                    key={animal.id}
                    onClick={() => updateCharacter({ animalType: animal.id })}
                    aria-label={animal.name}
                    style={{
                      position: "relative",
                      background: isSelected ? "rgba(255,255,255,0.92)" : "transparent",
                      border: isSelected ? "4px solid #111" : "4px solid transparent",
                      borderRadius: "4px",
                      padding: "6px 4px",
                      cursor: "pointer",
                      textAlign: "center",
                      color: isSelected ? "black" : "white",
                      textShadow: isSelected ? "none" : WHITE_SHADOW_TEXT,
                      fontFamily: PIXEL_FONT,
                      transition: "transform 0.1s, box-shadow 0.1s",
                      imageRendering: "pixelated",
                      boxShadow: isSelected
                        ? "0 0 0 3px #ffd43b, 0 0 16px 2px rgba(255,212,59,0.7)"
                        : "none",
                      transform: isSelected ? "scale(1.05)" : "scale(1)",
                    }}
                    onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.95)")}
                    onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  >
                    {/* Selection cursor arrow */}
                    {isSelected && (
                      <span
                        style={{
                          position: "absolute",
                          left: "-18px",
                          top: "30%",
                          fontSize: "16px",
                          color: "white",
                          textShadow: WHITE_SHADOW_TEXT,
                          fontFamily: PIXEL_FONT,
                        }}
                      >
                        ▶
                      </span>
                    )}
                    <div
                      style={{
                        margin: "0 auto",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        filter: isSelected ? "none" : "drop-shadow(2px 2px 0 rgba(0,0,0,0.5))",
                      }}
                    >
                      <SpriteImage
                        animalId={animal.id}
                        animalName={animal.name}
                        size={64}
                        fallbackSvg={animal.svg}
                      />
                    </div>
                    <div
                      style={{
                        marginTop: "4px",
                        fontSize: "clamp(8px, 1vw, 10px)",
                      }}
                    >
                      {animal.name}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                fontSize: "clamp(8px, 1vw, 10px)",
                marginTop: "16px",
                lineHeight: 1.6,
                textShadow: WHITE_SHADOW_TEXT,
              }}
            >
              Você poderá escolher roupas especiais na Vendinha!
            </div>
          </div>
        </div>

        {/* Instruction bar — bottom left, tells the child what to do now */}
        <div
          style={{
            position: "absolute",
            bottom: 16,
            left: 16,
            maxWidth: "55%",
            zIndex: 10,
          }}
        >
          <DialogBox style={{ padding: "10px 14px" }}>
            <div
              style={{
                fontSize: "clamp(8px, 1.1vw, 11px)",
                lineHeight: 1.6,
                fontFamily: PIXEL_FONT,
              }}
            >
              Digite o nome • SETAS escolhem o animal • ENTER joga • M liga/desliga o som
            </div>
          </DialogBox>
        </div>

        {/* Start button — bottom right, retro style */}
        <button
          onClick={startGame}
          style={{
            position: "absolute",
            bottom: 16,
            right: 16,
            background: "white",
            color: "black",
            border: DIALOG_BORDER,
            borderRadius: "8px",
            padding: "12px 20px",
            fontFamily: PIXEL_FONT,
            fontSize: "clamp(10px, 1.3vw, 14px)",
            cursor: "pointer",
            boxShadow: DIALOG_SHADOW,
            transition: "transform 0.1s",
            imageRendering: "pixelated",
            zIndex: 10,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Comece a Aprender Magia!
        </button>
      </div>
    </div>
  );
};

export default CharacterSelect;
