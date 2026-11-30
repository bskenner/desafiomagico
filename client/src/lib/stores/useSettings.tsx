import { create } from "zustand";
import { persist } from "zustand/middleware";

// Preferências de exibição do jogo (persistidas no navegador).
export type LetterCase = "upper" | "lower";

interface SettingsState {
  // Como as letras aparecem para a criança. A digitação continua funcionando
  // igual (a comparação ignora maiúsculas/minúsculas) — muda só o visual.
  // Muitas crianças aprendem as minúsculas primeiro.
  letterCase: LetterCase;
  setLetterCase: (c: LetterCase) => void;
  toggleLetterCase: () => void;
}

export const useSettings = create<SettingsState>()(
  persist(
    (set, get) => ({
      letterCase: "upper",
      setLetterCase: (c) => set({ letterCase: c }),
      toggleLetterCase: () =>
        set({ letterCase: get().letterCase === "upper" ? "lower" : "upper" }),
    }),
    { name: "magos-animais-settings" }
  )
);
