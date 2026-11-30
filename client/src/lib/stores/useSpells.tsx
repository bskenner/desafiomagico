import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SpellsState {
  spellHistory: string[];
  addSpellToHistory: (spellId: string) => void;
  clearSpellHistory: () => void;
}

export const useSpells = create<SpellsState>()(
  persist(
    (set) => ({
      spellHistory: [],
      
      addSpellToHistory: (spellId) => {
        set((state) => {
          // Don't add duplicates for history feature
          if (!state.spellHistory.includes(spellId)) {
            return { spellHistory: [...state.spellHistory, spellId] };
          }
          return {};
        });
      },
      
      clearSpellHistory: () => {
        set({ spellHistory: [] });
      },
    }),
    {
      name: 'spells-store',
      partialize: (state) => ({ spellHistory: state.spellHistory }),
    }
  )
);
