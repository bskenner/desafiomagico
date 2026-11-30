import { create } from "zustand";
import { persist } from "zustand/middleware";

// Progresso do Laboratório de Poções (misturas de cores descobertas).
// Persistido no localStorage e incluído no save da nuvem (SAVE_KEYS).
interface PotionLabState {
  // Chaves das misturas descobertas, ex.: "amarelo+azul" (sempre em ordem alfabética)
  discovered: string[];
  // Quantos desafios de cor a criança já acertou
  challengeWins: number;

  addDiscovery: (key: string) => void;
  addChallengeWin: () => void;
}

export const usePotionLab = create<PotionLabState>()(
  persist(
    (set) => ({
      discovered: [],
      challengeWins: 0,

      addDiscovery: (key) =>
        set((state) =>
          state.discovered.includes(key)
            ? state
            : { discovered: [...state.discovered, key] }
        ),

      addChallengeWin: () =>
        set((state) => ({ challengeWins: state.challengeWins + 1 })),
    }),
    {
      name: "magos-animais-potions",
    }
  )
);
