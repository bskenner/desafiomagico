import { create } from 'zustand';
import { Achievement, getAchievementById } from '../../game/achievements/AchievementTypes';

interface LastAchievementState {
  lastAchievement: Achievement | null;
  setLastAchievement: (achievementId: string | null) => void;
}

export const useLastAchievement = create<LastAchievementState>((set) => ({
  lastAchievement: null,
  setLastAchievement: (achievementId: string | null) => {
    if (!achievementId) {
      set({ lastAchievement: null });
      return;
    }
    
    const achievement = getAchievementById(achievementId);
    if (achievement) {
      set({ lastAchievement: achievement });
      
      // Automaticamente limpa após 5 segundos
      setTimeout(() => {
        set({ lastAchievement: null });
      }, 5000);
    }
  }
}));