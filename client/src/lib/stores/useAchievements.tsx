import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  Achievement, 
  StickerData, 
  achievements as allAchievements,
  stickers as allStickers,
  getAchievementById
} from '../../game/achievements/AchievementTypes';
import { useGameResources } from './useGameResources';
import { useAudio } from './useAudio';
import { useLastAchievement } from './useLastAchievement';
import { toast } from 'sonner';

interface AchievementProgress {
  [achievementId: string]: number; // ID da conquista -> progresso atual
}

interface UnlockedStickers {
  [stickerId: string]: {
    unlocked: boolean;
    collectedDate?: Date;
  };
}

interface AchievementsState {
  // Dados de progresso
  progress: AchievementProgress;
  unlockedStickers: UnlockedStickers;
  visitedLocations: string[]; // IDs das locações visitadas
  
  // Ações
  incrementAchievementProgress: (achievementId: string, amount?: number) => void;
  unlockSticker: (stickerId: string) => void;
  addVisitedLocation: (locationId: string) => void;
  
  // Consultas
  getAchievementProgress: (achievementId: string) => number;
  isAchievementCompleted: (achievementId: string) => boolean;
  isStickerUnlocked: (stickerId: string) => boolean;
  getUnlockedStickers: () => StickerData[];
  getCompletedAchievements: () => Achievement[];
  
  // Recompensas
  claimAchievementReward: (achievementId: string) => boolean;
}

export const useAchievements = create<AchievementsState>()(
  persist(
    (set, get) => ({
      // Estado inicial
      progress: {},
      unlockedStickers: {},
      visitedLocations: [],
      
      // Incrementar progresso de uma conquista
      incrementAchievementProgress: (achievementId: string, amount = 1) => {
        const currentProgress = get().progress[achievementId] || 0;
        const newProgress = currentProgress + amount;
        
        set(state => ({
          progress: {
            ...state.progress,
            [achievementId]: newProgress
          }
        }));
        
        // Verificar se a conquista foi completada após o incremento
        const achievement = getAchievementById(achievementId);
        if (achievement && newProgress >= achievement.requiredCount && currentProgress < achievement.requiredCount) {
          // Conquista completada agora!
          toast.success(`Conquista desbloqueada: ${achievement.name}!`, {
            description: 'Verifique seu livro de figurinhas!'
          });
          
          // Tocar som de conquista
          useAudio.getState().playAchievement();
          
          // Atualizar UI com a conquista desbloqueada
          useLastAchievement.getState().setLastAchievement(achievementId);
          
          // Desbloquear figurinhas relacionadas
          const relatedStickers = allStickers.filter(s => s.achievementId === achievementId);
          relatedStickers.forEach(sticker => {
            get().unlockSticker(sticker.id);
          });
        }
      },
      
      // Desbloquear uma figurinha
      unlockSticker: (stickerId: string) => {
        set(state => ({
          unlockedStickers: {
            ...state.unlockedStickers,
            [stickerId]: {
              unlocked: true,
              collectedDate: new Date()
            }
          }
        }));
        
        // Exibir notificação
        const sticker = allStickers.find(s => s.id === stickerId);
        if (sticker) {
          toast.success(`Nova figurinha: ${sticker.name}!`, {
            description: 'Adicionada ao seu livro de figurinhas.'
          });
          
          // Tocar som de conquista para a figurinha também
          useAudio.getState().playAchievement();
        }
      },
      
      // Adicionar uma locação visitada
      addVisitedLocation: (locationId: string) => {
        const { visitedLocations } = get();
        
        // Se já visitou, não fazer nada
        if (visitedLocations.includes(locationId)) return;
        
        // Os ids dos locais começam com o nome do reino (ex.: "forest_entrance"
        // pertence ao reino da floresta). A conquista "Aventureiro Completo"
        // conta REINOS diferentes (4 no total), não cada salinha visitada.
        const getRealm = (id: string) => id.split('_')[0];
        const newRealm = getRealm(locationId);
        const isNewRealm = !visitedLocations.some(
          (visited) => getRealm(visited) === newRealm
        );
        
        set(state => ({
          visitedLocations: [...state.visitedLocations, locationId]
        }));
        
        // Atualizar conquistas de exploração
        get().incrementAchievementProgress('visit_3_locations');
        if (isNewRealm) {
          get().incrementAchievementProgress('visit_all_locations');
        }
      },
      
      // Obter progresso de uma conquista
      getAchievementProgress: (achievementId: string) => {
        return get().progress[achievementId] || 0;
      },
      
      // Verificar se uma conquista foi completada
      isAchievementCompleted: (achievementId: string) => {
        const progress = get().progress[achievementId] || 0;
        const achievement = getAchievementById(achievementId);
        return achievement ? progress >= achievement.requiredCount : false;
      },
      
      // Verificar se uma figurinha foi desbloqueada
      isStickerUnlocked: (stickerId: string) => {
        return get().unlockedStickers[stickerId]?.unlocked || false;
      },
      
      // Obter todas as figurinhas desbloqueadas
      getUnlockedStickers: () => {
        const { unlockedStickers } = get();
        return allStickers.filter(sticker => 
          unlockedStickers[sticker.id]?.unlocked
        ).map(sticker => ({
          ...sticker,
          unlocked: true,
          collectedDate: unlockedStickers[sticker.id]?.collectedDate
        }));
      },
      
      // Obter todas as conquistas completadas
      getCompletedAchievements: () => {
        return allAchievements.filter(achievement => 
          get().isAchievementCompleted(achievement.id)
        );
      },
      
      // Reclamar a recompensa de uma conquista
      claimAchievementReward: (achievementId: string) => {
        // Verificar se a conquista está completa
        if (!get().isAchievementCompleted(achievementId)) return false;
        
        const achievement = getAchievementById(achievementId);
        if (!achievement || !achievement.reward) return false;
        
        // Adicionar recompensas
        const { addGold, rechargeMana, addItem } = useGameResources.getState();
        
        if (achievement.reward.gold) {
          addGold(achievement.reward.gold);
        }
        
        if (achievement.reward.mana) {
          rechargeMana(achievement.reward.mana);
        }
        
        if (achievement.reward.item) {
          addItem(achievement.reward.item);
        }
        
        toast.success(`Recompensa obtida!`, {
          description: `Você recebeu a recompensa da conquista ${achievement.name}`
        });
        
        // Tocar som ao receber recompensa
        useAudio.getState().playAchievement();
        
        return true;
      }
    }),
    {
      name: 'animal-wizard-achievements',
    }
  )
);