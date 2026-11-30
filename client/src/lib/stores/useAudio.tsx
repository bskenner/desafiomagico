import { create } from "zustand";

// Mapeamento de tipo de feitiço para som específico
export type SpellType = 'fire' | 'ice' | 'light' | 'water' | 'wind' | 'default';

interface AudioState {
  backgroundMusic: HTMLAudioElement | null;
  hitSound: HTMLAudioElement | null;
  successSound: HTMLAudioElement | null;
  achievementSound: HTMLAudioElement | null;
  portalSound: HTMLAudioElement | null;
  transitionSound: HTMLAudioElement | null;
  battleMusic: HTMLAudioElement | null;
  
  // Sons específicos para feitiços
  spellSounds: {
    fire: HTMLAudioElement | null;
    ice: HTMLAudioElement | null;
    light: HTMLAudioElement | null;
  };
  
  isMuted: boolean;
  isInitialized: boolean;
  audioUnlocked: boolean;
  
  // Setter functions
  setBackgroundMusic: (music: HTMLAudioElement) => void;
  setHitSound: (sound: HTMLAudioElement) => void;
  setSuccessSound: (sound: HTMLAudioElement) => void;
  setAchievementSound: (sound: HTMLAudioElement) => void;
  setPortalSound: (sound: HTMLAudioElement) => void;
  setTransitionSound: (sound: HTMLAudioElement) => void;
  setBattleMusic: (music: HTMLAudioElement) => void;
  
  // Método para definir som de feitiço
  setSpellSound: (type: keyof AudioState['spellSounds'], audio: HTMLAudioElement) => void;
  
  // Control functions
  toggleMute: () => void;
  playHit: () => void;
  playSuccess: () => void;
  playAchievement: () => void;
  playPortal: () => void;
  playTransition: () => void;
  playBattleMusic: () => void;
  stopBattleMusic: () => void;
  initializeAudio: () => void;
  unlockAudio: () => void;
  
  // Novo método para tocar som de feitiço específico
  playSpellSound: (type: SpellType) => void;
}

export const useAudio = create<AudioState>((set, get) => ({
  backgroundMusic: null,
  hitSound: null,
  successSound: null,
  achievementSound: null,
  portalSound: null,
  transitionSound: null,
  battleMusic: null,
  spellSounds: {
    fire: null,
    ice: null,
    light: null
  },
  isMuted: false,
  isInitialized: false,
  audioUnlocked: false,
  
  setBackgroundMusic: (music) => set({ backgroundMusic: music }),
  setHitSound: (sound) => set({ hitSound: sound }),
  setSuccessSound: (sound) => set({ successSound: sound }),
  setAchievementSound: (sound) => set({ achievementSound: sound }),
  setPortalSound: (sound) => set({ portalSound: sound }),
  setTransitionSound: (sound) => set({ transitionSound: sound }),
  setBattleMusic: (music) => set({ battleMusic: music }),
  
  toggleMute: () => {
    const { isMuted, backgroundMusic, battleMusic } = get();
    const newMutedState = !isMuted;
    
    set({ isMuted: newMutedState });
    
    // Ao silenciar, pausar imediatamente as músicas que estão tocando em
    // loop — sem isso o botão de mudo não tinha efeito na música atual.
    // Ao reativar, os componentes (ExplorationMode/BattleScreen) retomam a
    // música certa através das assinaturas do estado.
    if (newMutedState) {
      backgroundMusic?.pause();
      battleMusic?.pause();
    }
  },
  
  playHit: () => {
    const { hitSound, isMuted } = get();
    if (hitSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        return;
      }
      
      // Clone the sound to allow overlapping playback
      const soundClone = hitSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.3;
      soundClone.play().catch(error => {
        console.log("Hit sound play prevented:", error);
      });
    }
  },
  
  playSuccess: () => {
    const { successSound, isMuted } = get();
    if (successSound) {
      if (isMuted) return;
      // Clone so rapid successive calls (e.g. SpellSequence typing) don't
      // interrupt the previous playback.
      const soundClone = successSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.5;
      soundClone.play().catch(error => {
        console.log("Success sound play prevented:", error);
      });
    }
  },
  
  playAchievement: () => {
    const { achievementSound, isMuted } = get();
    if (achievementSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        return;
      }
      
      // Clone the sound to avoid interruptions
      const soundClone = achievementSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.5;
      soundClone.play().catch(error => {
        console.log("Achievement sound play prevented:", error);
      });
    } else {
      // Fallback to success sound if achievement sound not set
      get().playSuccess();
    }
  },
  
  playPortal: () => {
    const { portalSound, isMuted } = get();
    if (portalSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        return;
      }
      
      // Clone the sound to avoid interruptions
      const soundClone = portalSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.6;
      soundClone.play().catch(error => {
        console.log("Portal sound play prevented:", error);
      });
    } else {
      // Fallback to achievement sound if portal sound not set
      get().playAchievement();
    }
  },
  
  playTransition: () => {
    const { transitionSound, isMuted } = get();
    if (transitionSound) {
      // If sound is muted, don't play anything
      if (isMuted) {
        return;
      }
      
      // Clone the sound to avoid interruptions
      const soundClone = transitionSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.4;
      soundClone.play().catch(error => {
        console.log("Transition sound play prevented:", error);
      });
    } else {
      // Fallback to portal sound if transition sound not set
      get().playPortal();
    }
  },
  
  playBattleMusic: () => {
    const { battleMusic, backgroundMusic, isMuted } = get();
    
    if (battleMusic) {
      // If sound is muted, don't play anything
      if (isMuted) {
        return;
      }
      
      // Pause background music if it's playing
      if (backgroundMusic && !backgroundMusic.paused) {
        try {
          backgroundMusic.pause();
          backgroundMusic.currentTime = 0;
        } catch (error) {
          console.error("Erro ao pausar música de fundo:", error);
        }
      }
      
      // Verifica se a música de batalha já está tocando
      if (!battleMusic.paused) {
        return; // Evita reiniciar se já estiver tocando
      }
      
      // Start battle music with loop
      try {
        battleMusic.loop = true;
        battleMusic.volume = 0.4; // Volume reduzido para evitar sobreposição
        battleMusic.currentTime = 0;
        
        battleMusic.play().catch(error => {
          console.error("Erro ao tocar música de batalha:", error);
        });
      } catch (error) {
        console.error("Erro ao configurar música de batalha:", error);
      }
    }
  },
  
  stopBattleMusic: () => {
    const { battleMusic, backgroundMusic, isMuted } = get();
    
    // Stop battle music if it's playing
    if (battleMusic && !battleMusic.paused) {
      try {
        battleMusic.pause();
        battleMusic.currentTime = 0;
      } catch (error) {
        console.error("Erro ao pausar música de batalha:", error);
      }
    }
    
    // Resume background music
    if (backgroundMusic && !isMuted) {
      // Verifica se a música de fundo já está tocando
      if (!backgroundMusic.paused) {
        return;
      }
      
      try {
        // Pequeno delay para garantir que a música de batalha foi parada completamente
        setTimeout(() => {
          backgroundMusic.play().catch(error => {
            console.error("Erro ao retomar música de fundo:", error);
          });
        }, 100);
      } catch (error) {
        console.error("Erro ao configurar música de fundo:", error);
      }
    }
  },
  
  // Método para definir um som de feitiço específico
  setSpellSound: (type, audio) => {
    const current = get().spellSounds;
    const updated = { ...current, [type]: audio };
    set({ spellSounds: updated });
  },
  
  // Método para desbloquear áudio em mobile após interação do usuário
  unlockAudio: () => {
    const { backgroundMusic, audioUnlocked } = get();
    
    if (audioUnlocked) return;
    
    set({ audioUnlocked: true });
    
    // Tenta tocar e pausar imediatamente para "desbloquear" o áudio
    if (backgroundMusic) {
      backgroundMusic.play().then(() => {
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
        console.log("Audio context unlocked for mobile");
      }).catch(err => {
        console.log("Audio unlock attempt:", err);
      });
    }
  },
  
  // Método para inicializar todos os áudios uma única vez
  initializeAudio: () => {
    const { isInitialized } = get();
    
    if (isInitialized) {
      return; // Já foi inicializado
    }
    
    // Marca como inicializado para evitar duplicação
    set({ isInitialized: true });
    
    // Load background music
    const bgMusic = new Audio("/sounds/background.mp3");
    bgMusic.loop = true;
    bgMusic.volume = 0.4;
    get().setBackgroundMusic(bgMusic);

    // Load sound effects
    const hit = new Audio("/sounds/hit.mp3");
    hit.volume = 0.3;
    get().setHitSound(hit);

    const success = new Audio("/sounds/success.mp3");
    success.volume = 0.5;
    get().setSuccessSound(success);
    
    const achievement = new Audio("/sounds/success.mp3");
    achievement.volume = 0.7;
    get().setAchievementSound(achievement);
    
    const portal = new Audio("/sounds/success.mp3");
    portal.volume = 0.6;
    get().setPortalSound(portal);
    
    const transition = new Audio("/sounds/success.mp3");
    transition.volume = 0.4;
    get().setTransitionSound(transition);
    
    // Música de batalha
    const battleMusic = new Audio("/sounds/battle.mp3");
    battleMusic.loop = true;
    battleMusic.volume = 0.4;
    battleMusic.preload = "auto";
    get().setBattleMusic(battleMusic);
    
    // Sons de feitiços
    const fireSpellSound = new Audio("/sounds/spell_fire.mp3");
    fireSpellSound.volume = 0.6;
    fireSpellSound.preload = "auto";
    get().setSpellSound('fire', fireSpellSound);
    
    const iceSpellSound = new Audio("/sounds/spell_ice.mp3");
    iceSpellSound.volume = 0.5;
    iceSpellSound.preload = "auto";
    get().setSpellSound('ice', iceSpellSound);
    
    const lightSpellSound = new Audio("/sounds/spell_light.mp3");
    lightSpellSound.volume = 0.6;
    lightSpellSound.preload = "auto";
    get().setSpellSound('light', lightSpellSound);
  },

  // Método para tocar um som de feitiço específico
  playSpellSound: (type) => {
    const { spellSounds, isMuted } = get();
    
    if (isMuted) {
      return;
    }
    
    let sound: HTMLAudioElement | null = null;
    let volume = 0.6;
    let playbackRate = 1.0;
    
    if (type === 'fire' && spellSounds.fire) {
      sound = spellSounds.fire;
      volume = 0.6;
      playbackRate = 1.1;
    } 
    else if (type === 'ice' && spellSounds.ice) {
      sound = spellSounds.ice;
      volume = 0.5;
      playbackRate = 0.95;
    }
    else if (type === 'light' && spellSounds.light) {
      sound = spellSounds.light;
      volume = 0.6;
      playbackRate = 1.05;
    }
    else {
      get().playHit();
      return;
    }
    
    if (sound) {
      try {
        const soundClone = sound.cloneNode() as HTMLAudioElement;
        soundClone.volume = volume;
        soundClone.playbackRate = playbackRate;
        
        soundClone.play().catch(error => {
          console.error(`Erro ao tocar som de feitiço '${type}':`, error);
          get().playHit();
        });
      } catch (error) {
        console.error(`Erro ao configurar som de feitiço '${type}':`, error);
        get().playHit();
      }
    }
  }
}));
