import { create } from "zustand";
import { persist } from "zustand/middleware";

interface GameResourcesState {
  mana: number;
  maxMana: number;
  gold: number;
  items: string[];
  
  // Resource management actions
  spendMana: (amount: number) => void;
  rechargeMana: (amount: number) => void;
  addGold: (amount: number) => void;
  spendGold: (amount: number) => void;
  addItem: (itemId: string) => void;
  useItem: (itemId: string) => void;
  resetResources: () => void;
  increaseMaxMana: (amount: number) => void;
}

export const useGameResources = create<GameResourcesState>()(
  persist(
    (set) => ({
      mana: 100,
      maxMana: 100,
      gold: 0, 
      items: [],
      
      spendMana: (amount) => {
        set((state) => {
          const newMana = Math.max(0, state.mana - amount);
          return { mana: newMana };
        });
      },
      
      rechargeMana: (amount) => {
        set((state) => {
          const newMana = Math.min(state.maxMana, state.mana + amount);
          return { mana: newMana };
        });
      },
      
      addGold: (amount) => {
        set((state) => ({ gold: state.gold + amount }));
      },
      
      spendGold: (amount) => {
        set((state) => {
          const newGold = Math.max(0, state.gold - amount);
          return { gold: newGold };
        });
      },
      
      addItem: (itemId) => {
        set((state) => {
          // Don't add duplicates
          if (state.items.includes(itemId)) {
            return {};
          }
          return { items: [...state.items, itemId] };
        });
      },
      
      useItem: (itemId) => {
        set((state) => {
          // Remove the item
          const newItems = state.items.filter(id => id !== itemId);
          return { items: newItems };
        });
      },
      
      resetResources: () => {
        set({ mana: 100, maxMana: 100, gold: 0, items: [] });
      },
      
      increaseMaxMana: (amount) => {
        set((state) => {
          const newMaxMana = state.maxMana + amount;
          return { 
            maxMana: newMaxMana,
            mana: newMaxMana // Also fill mana when max increases
          };
        });
      },
    }),
    {
      name: 'game-resources',
      partialize: (state) => ({
        mana: state.mana,
        maxMana: state.maxMana,
        gold: state.gold,
        items: state.items,
      }),
    }
  )
);
