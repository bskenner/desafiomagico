import { useEffect, useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { useAudio } from "./lib/stores/useAudio";
import { Toaster } from "sonner";
import "@fontsource/inter";
import CharacterSelect from "./game/CharacterSelect";
import ExplorationMode from "./game/ExplorationMode";
import { useGame } from "./lib/stores/useGame";
import { KeyboardControls } from "@react-three/drei";
import { AchievementUnlock } from "./game/achievements/AchievementUnlock";
import { useLastAchievement } from "./lib/stores/useLastAchievement";
import { AudioUnlockButton } from "./components/ui/audio-unlock-button";
import { spellTypingActive } from "./game/SpellSequence";
import { useIsMobile } from "./hooks/use-is-mobile";

// Define control keys for the game
// We'll use letters and numbers for spell combinations
const controls = [
  // Letters
  { name: "keyA", keys: ["KeyA"] },
  { name: "keyB", keys: ["KeyB"] },
  { name: "keyC", keys: ["KeyC"] },
  { name: "keyD", keys: ["KeyD"] },
  { name: "keyE", keys: ["KeyE"] },
  { name: "keyF", keys: ["KeyF"] },
  { name: "keyG", keys: ["KeyG"] },
  { name: "keyH", keys: ["KeyH"] },
  { name: "keyI", keys: ["KeyI"] },
  { name: "keyJ", keys: ["KeyJ"] },
  { name: "keyK", keys: ["KeyK"] },
  { name: "keyL", keys: ["KeyL"] },
  { name: "keyM", keys: ["KeyM"] },
  { name: "keyN", keys: ["KeyN"] },
  { name: "keyO", keys: ["KeyO"] },
  { name: "keyP", keys: ["KeyP"] },
  { name: "keyQ", keys: ["KeyQ"] },
  { name: "keyR", keys: ["KeyR"] },
  { name: "keyS", keys: ["KeyS"] },
  { name: "keyT", keys: ["KeyT"] },
  { name: "keyU", keys: ["KeyU"] },
  { name: "keyV", keys: ["KeyV"] },
  { name: "keyW", keys: ["KeyW"] },
  { name: "keyX", keys: ["KeyX"] },
  { name: "keyY", keys: ["KeyY"] },
  { name: "keyZ", keys: ["KeyZ"] },
  
  // Numbers
  { name: "key0", keys: ["Digit0"] },
  { name: "key1", keys: ["Digit1"] },
  { name: "key2", keys: ["Digit2"] },
  { name: "key3", keys: ["Digit3"] },
  { name: "key4", keys: ["Digit4"] },
  { name: "key5", keys: ["Digit5"] },
  { name: "key6", keys: ["Digit6"] },
  { name: "key7", keys: ["Digit7"] },
  { name: "key8", keys: ["Digit8"] },
  { name: "key9", keys: ["Digit9"] },
];

// Main App component
function App() {
  const { phase, battleState } = useGame();
  const { isTouchDevice } = useIsMobile();
  const [isLoading, setIsLoading] = useState(true);
  const { initializeAudio, unlockAudio } = useAudio();
  const isMuted = useAudio((state) => state.isMuted);
  const { lastAchievement } = useLastAchievement();

  // Initialize audio assets once
  useEffect(() => {
    initializeAudio();
    setIsLoading(false);
  }, [initializeAudio]);

  // Libera o som do navegador no primeiro gesto do usuário — inclusive a
  // primeira tecla — para que dê para jogar tudo só pelo teclado.
  useEffect(() => {
    const onFirstInteraction = () => {
      unlockAudio();
    };
    window.addEventListener("keydown", onFirstInteraction, { once: true });
    window.addEventListener("pointerdown", onFirstInteraction, { once: true });
    return () => {
      window.removeEventListener("keydown", onFirstInteraction);
      window.removeEventListener("pointerdown", onFirstInteraction);
    };
  }, [unlockAudio]);

  // On the "ended" screen, ENTER/Space restarts the game — no mouse needed.
  useEffect(() => {
    if (phase !== "ended") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        useGame.getState().restart();
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

  // Tecla "M" liga/desliga o som em qualquer tela — para dar para jogar sem
  // mouse. Fica desativada enquanto a criança digita um feitiço (senão a letra
  // M da sequência mexeria no som sem querer) e quando um campo de texto está
  // em foco (ex.: digitar o nome do personagem).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "m" && e.key !== "M") return;
      if (spellTypingActive.current) return;
      const el = document.activeElement as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      useAudio.getState().toggleMute();
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Loading screen
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-purple-100">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-purple-800 mb-4">Magos Animais</h1>
          <p className="text-xl text-purple-600">Preparando os feitiços mágicos...</p>
        </div>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <KeyboardControls map={controls}>
        <div className="w-screen h-screen overflow-hidden">
          <AudioUnlockButton />
          {phase === "ready" && <CharacterSelect />}
          {phase === "playing" && <ExplorationMode />}
          {phase === "ended" && (
            <div 
              className="flex items-center justify-center h-screen"
              style={{
                backgroundImage: 'url(/textures/grass.png)',
                backgroundSize: '96px 96px',
                backgroundColor: '#7ec850',
                imageRendering: 'pixelated',
                fontFamily: "'Press Start 2P', cursive",
              }}
            >
              <div className="text-center">
                <button 
                  onClick={() => useGame.getState().restart()}
                  style={{
                    background: 'white',
                    color: 'black',
                    border: '6px solid #ffd700',
                    borderRadius: '8px',
                    padding: '16px 28px',
                    fontFamily: "'Press Start 2P', cursive",
                    fontSize: '14px',
                    cursor: 'pointer',
                    boxShadow: '0 0 20px 4px #ffd700, 4px 4px 0 rgba(0,0,0,0.5)',
                    imageRendering: 'pixelated',
                  }}
                >
                  ▶ Jogar Novamente
                </button>
                {!isTouchDevice && (
                  <p
                    style={{
                      marginTop: '20px',
                      color: 'white',
                      fontFamily: "'Press Start 2P', cursive",
                      fontSize: '10px',
                      textShadow: '2px 2px 0 rgba(0,0,0,0.6)',
                    }}
                  >
                    Aperte ENTER para jogar de novo
                  </p>
                )}
              </div>
            </div>
          )}
          {phase === "playing" && (
            <button
              type="button"
              onClick={() => useAudio.getState().toggleMute()}
              aria-label={isMuted ? "Ativar som" : "Desativar som"}
              aria-pressed={isMuted}
              title="Tecla M liga e desliga o som"
              className="fixed z-40 flex h-11 w-11 items-center justify-center rounded-lg border-4 border-gray-700 bg-white text-2xl shadow-[3px_3px_0_rgba(0,0,0,0.5)]"
              style={{
                top: "max(12px, env(safe-area-inset-top))",
                left: battleState === "battling" ? "12px" : undefined,
                right: battleState === "battling" ? undefined : "12px",
              }}
            >
              <span aria-hidden="true">{isMuted ? "🔇" : "🔊"}</span>
            </button>
          )}
          <Toaster position="bottom-center" />
          <AchievementUnlock achievement={lastAchievement} />
        </div>
      </KeyboardControls>
    </QueryClientProvider>
  );
}

export default App;
