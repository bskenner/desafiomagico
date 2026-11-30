import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Character {
  name: string;
  animalType: string;
  clothingId: string;
}

interface CharacterState {
  character: Character;
  updateCharacter: (updates: Partial<Character>) => void;
  resetCharacter: () => void;
}

const defaultCharacter: Character = {
  name: "Wizard",
  animalType: "cat",
  clothingId: "no_hat"
};

export const useCharacter = create<CharacterState>()(
  persist(
    (set) => ({
      character: {
        ...defaultCharacter,
      },
      
      updateCharacter: (updates) => {
        set((state) => ({
          character: {
            ...state.character,
            ...updates
          }
        }));
      },
      
      resetCharacter: () => {
        set(() => ({ character: { ...defaultCharacter } }));
      },
    }),
    {
      name: 'character-store',
      partialize: (state) => ({ character: state.character }),
    }
  )
);
