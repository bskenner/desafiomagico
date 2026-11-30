import { create } from "zustand";
import { persist } from "zustand/middleware";

export const MASTERY_THRESHOLD = 3;

export const ALL_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
export const ALL_DIGITS = "0123456789".split("");
export const TOTAL_LETTERS = ALL_LETTERS.length;
export const TOTAL_DIGITS = ALL_DIGITS.length;

export interface CharStat {
  seen: number;
  correct: number;
}

export type CharType = "letters" | "numbers" | "all";

interface LearningProgressState {
  // Estatísticas por caractere (A-Z e 0-9)
  letterStats: Record<string, CharStat>;

  // Ações
  recordAttempt: (char: string, correct: boolean) => void;
  resetProgress: () => void;

  // Consultas
  getMasteredChars: (type?: CharType) => string[];
  getMasteredCount: (type?: CharType) => number;
}

const poolFor = (type: CharType): string[] => {
  if (type === "letters") return ALL_LETTERS;
  if (type === "numbers") return ALL_DIGITS;
  return [...ALL_LETTERS, ...ALL_DIGITS];
};

export const useLearningProgress = create<LearningProgressState>()(
  persist(
    (set, get) => ({
      letterStats: {},

      // Registra UMA tentativa por caractere. `correct` deve refletir se a
      // criança acertou na PRIMEIRA tentativa daquela posição — assim o domínio
      // (correct >= MASTERY_THRESHOLD) significa que ela realmente sabe a letra.
      recordAttempt: (char: string, correct: boolean) => {
        const c = char.toUpperCase();
        if (!/^[A-Z0-9]$/.test(c)) return;

        set((state) => {
          const prev = state.letterStats[c] || { seen: 0, correct: 0 };
          return {
            letterStats: {
              ...state.letterStats,
              [c]: {
                seen: prev.seen + 1,
                correct: prev.correct + (correct ? 1 : 0),
              },
            },
          };
        });
      },

      resetProgress: () => set({ letterStats: {} }),

      getMasteredChars: (type: CharType = "all") => {
        const stats = get().letterStats;
        return poolFor(type).filter(
          (ch) => (stats[ch]?.correct || 0) >= MASTERY_THRESHOLD
        );
      },

      getMasteredCount: (type: CharType = "all") =>
        get().getMasteredChars(type).length,
    }),
    {
      name: "magos-animais-learning",
    }
  )
);

// Peso para a repetição espaçada: caracteres que a criança erra mais (ou que
// nunca viu) aparecem com mais frequência, mas TODOS mantêm peso >= 1, então
// nenhuma letra desaparece e a lista de sorteio nunca fica vazia.
export const charWeight = (
  char: string,
  stats: Record<string, CharStat>
): number => {
  const s = stats[char.toUpperCase()];
  if (!s || s.seen === 0) return 2; // nunca visto: prioridade leve
  const errors = Math.max(0, s.seen - s.correct);
  return 1 + 2 * errors;
};
