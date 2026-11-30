import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { persist } from "zustand/middleware";

export type GamePhase = "ready" | "playing" | "ended";
export type BattleState = "exploring" | "battling";

interface GameState {
  phase: GamePhase;
  battleState: BattleState;
  defeatedBosses: string[]; // IDs dos chefes derrotados
  currentPortalLocation: string | null; // ID do portal mágico atual (após derrotar um chefe)
  
  // Actions
  start: () => void;
  restart: () => void;
  end: () => void;
  enterBattle: () => void;
  exitBattle: () => void;
  defeatBoss: (bossId: string, locationId: string) => void;
  usePortal: () => void; // Usar o portal para o próximo reino
  
  // Helpers
  hasBossBeenDefeated: (bossId: string) => boolean;
}

export const useGame = create<GameState>()(
  persist(
    subscribeWithSelector((set, get) => ({
      phase: "ready",
      battleState: "exploring",
      defeatedBosses: [],
      currentPortalLocation: null,
      
      start: () => {
        set((state) => {
          // Only transition from ready to playing
          if (state.phase === "ready") {
            return { phase: "playing" };
          }
          return {};
        });
      },
      
      restart: () => {
        set(() => ({ 
          phase: "ready",
          battleState: "exploring",
          defeatedBosses: [],
          currentPortalLocation: null
        }));
      },
      
      end: () => {
        set((state) => {
          // Only transition from playing to ended
          if (state.phase === "playing") {
            return { phase: "ended" };
          }
          return {};
        });
      },
      
      enterBattle: () => {
        set({ battleState: "battling" });
      },
      
      exitBattle: () => {
        set({ battleState: "exploring" });
      },
      
      defeatBoss: (bossId: string, locationId: string) => {
        set((state) => {
          // Adicionar o chefe à lista de derrotados (se ainda não estiver)
          if (!state.defeatedBosses.includes(bossId)) {
            return {
              defeatedBosses: [...state.defeatedBosses, bossId],
              currentPortalLocation: locationId
            };
          }
          return {};
        });
      },
      
      usePortal: () => {
        // Remover o portal atual depois de usado
        set({ currentPortalLocation: null });
      },
      
      hasBossBeenDefeated: (bossId: string) => {
        return get().defeatedBosses.includes(bossId);
      }
    })),
    {
      name: "animal-wizards-game",
      partialize: (state) => ({
        defeatedBosses: state.defeatedBosses,
        currentPortalLocation: state.currentPortalLocation
      })
    }
  )
);
