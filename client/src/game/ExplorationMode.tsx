import React, { useState, useEffect } from 'react';
import GameMap from './GameMap';
import BattleScreen from './BattleScreen';
import MapTransition from './MapTransition';
import { useCharacter } from '@/lib/stores/useCharacter';
import { useGameResources } from '@/lib/stores/useGameResources';
import { useAudio } from '@/lib/stores/useAudio';
import { useGame } from '@/lib/stores/useGame';
import { useAchievements } from '@/lib/stores/useAchievements';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import LocationSelect from './locations/LocationSelect';
import { GameLocation, getLocationById } from './locations/LocationData';
import Marketplace from './Marketplace';
import PracticeMode from './PracticeMode';
import PotionLab from './PotionLab';
import { getLocationBackground } from './assets/locations';
import { useIsMobile } from '@/hooks/use-is-mobile';

interface Enemy {
  id: number;
  type: string;
  x: number;
  y: number;
  health: number;
  active: boolean;
  name: string;
  difficulty?: number;
  isBoss?: boolean;
  bossId?: string;
  locationId?: string;
}

type GameView = 'map' | 'location_select' | 'marketplace' | 'portal';

const ExplorationMode: React.FC = () => {
  const { isTouchDevice } = useIsMobile();
  const { character } = useCharacter();
  const { mana, rechargeMana, gold } = useGameResources();
  const { backgroundMusic, playSuccess, playPortal, playTransition } = useAudio();
  const { 
    battleState, 
    enterBattle, 
    exitBattle, 
    currentPortalLocation,
    usePortal,
    hasBossBeenDefeated 
  } = useGame();
  const { addVisitedLocation } = useAchievements();
  
  const [currentEnemy, setCurrentEnemy] = useState<Enemy | null>(null);
  const [currentLocation, setCurrentLocation] = useState<GameLocation | null>(null);
  const [nextLocation, setNextLocation] = useState<GameLocation | null>(null);
  const [currentView, setCurrentView] = useState<GameView>('location_select');
  const [showMarketplace, setShowMarketplace] = useState(false);
  const [showPractice, setShowPractice] = useState(false);
  const [showPotionLab, setShowPotionLab] = useState(false);
  const [encounterProtectionUntil, setEncounterProtectionUntil] = useState(0);
  const [requireMoveBeforeEncounter, setRequireMoveBeforeEncounter] = useState(false);
  
  // Estados para a transição entre mapas
  const [showTransition, setShowTransition] = useState(false);
  const [transitionDirection, setTransitionDirection] = useState<'north' | 'south' | 'east' | 'west' | null>(null);
  
  // Verificar se um chefe foi derrotado e um portal foi aberto
  useEffect(() => {
    if (currentPortalLocation) {
      const location = getLocationById(currentPortalLocation);
      // Só anuncia o portal quando existe de facto um próximo reino para visitar
      // (o chefe final não abre portal nenhum).
      if (location && location.nextScenarioId) {
        // Tocar som de portal
        if (playPortal) {
          playPortal();
        }
        
        toast.success('Portal Mágico Aberto!', {
          description: 'Entre no portal para conhecer o próximo reino!'
        });
      }
    }
  }, [currentPortalLocation, playPortal]);
  
  // Start background music — only after the user has unlocked audio,
  // otherwise the browser blocks autoplay and the music never actually starts.
  useEffect(() => {
    if (!backgroundMusic) return;

    const tryPlay = () => {
      const { audioUnlocked, isMuted } = useAudio.getState();
      if (!audioUnlocked || isMuted) return;
      // Durante uma batalha quem toca é a música de batalha — sem esta
      // checagem, reativar o som no meio da luta sobrepunha as duas músicas.
      if (useGame.getState().battleState !== 'exploring') return;
      backgroundMusic.play().catch(err => {
        console.log("Music autoplay prevented:", err);
      });
    };

    // Try immediately (in case audio is already unlocked) and also subscribe
    // to unlock events from useAudio so we start playing the moment the user
    // interacts with the audio button.
    tryPlay();
    const unsubscribe = useAudio.subscribe((state, prev) => {
      if (state.audioUnlocked && !prev.audioUnlocked) tryPlay();
      if (!state.isMuted && prev.isMuted) tryPlay();
    });

    return () => {
      unsubscribe();
      backgroundMusic.pause();
      backgroundMusic.currentTime = 0;
    };
  }, [backgroundMusic]);
  
  // Regenerate mana over time — mais rápido para a criança não ficar travada
  // esperando mana entre um feitiço e outro.
  useEffect(() => {
    const manaRegenInterval = setInterval(() => {
      rechargeMana(8);
    }, 3000);
    
    return () => clearInterval(manaRegenInterval);
  }, [rechargeMana]);
  
  // Handle battle start
  const handleBattleStart = (enemy: Enemy) => {
    setShowMarketplace(false);
    setShowPotionLab(false);
    setShowPractice(false);
    // Verificar se o inimigo é um chefe
    if (currentLocation && currentLocation.hasBossFight && 
        currentLocation.bossType === enemy.type) {
      // Configurar como chefe
      const bossEnemy = {
        ...enemy,
        isBoss: true,
        bossId: currentLocation.bossType,
        locationId: currentLocation.id,
        difficulty: currentLocation.difficulty,
        health: Math.min(150, enemy.health * 2), // Chefes têm o dobro de vida (com teto p/ não arrastar a batalha)
        name: currentLocation.bossName || enemy.name // Usar o nome do chefe definido na localização
      };
      setCurrentEnemy(bossEnemy);
      
      toast.warning(`Batalha contra chefe iniciada!`, {
        description: `Derrote ${bossEnemy.name} para avançar!`,
      });
    } else {
      setCurrentEnemy({ ...enemy, difficulty: currentLocation?.difficulty });
      
      toast.info(`Batalha iniciada com ${enemy.name}!`, {
        description: "Digite as letras para lançar magia!",
      });
    }
    
    enterBattle();
  };
  
  // Handle battle end
  const handleBattleEnd = (won: boolean) => {
    setEncounterProtectionUntil(Date.now() + 4000);
    setRequireMoveBeforeEncounter(true);
    if (won) {
      toast.success("Vitória!", {
        description: "Você ganhou moedas!",
      });
    } else {
      // Vale tanto para fugir quanto para ser derrotado — mensagem neutra e
      // encorajadora, sem afirmar que a criança "fugiu" quando na verdade perdeu.
      toast.info("Não foi dessa vez!", {
        description: "Tente de novo, você consegue!",
      });
    }
    
    exitBattle();
    setCurrentEnemy(null);
  };
  
  // Handle location selection
  const handleLocationSelect = (location: GameLocation) => {
    // Iniciar a transição com efeito de teletransporte
    setTransitionDirection(null); // Sem direção específica para seleção de localização
    setNextLocation(location);
    setShowTransition(true);
    
    // Tocar som de transição
    if (playTransition) {
      playTransition();
    }
    
    // Registrar localização visitada nas conquistas
    addVisitedLocation(location.id);
    
    // A notificação será mostrada após a transição
  };
  
  // Handle navigation to a connected location
  const handleLocationNavigation = (location: GameLocation, direction: 'north' | 'south' | 'east' | 'west') => {
    // Iniciar a transição com direção
    setTransitionDirection(direction);
    setNextLocation(location);
    setShowTransition(true);
    
    // Tocar som de transição
    if (playTransition) {
      playTransition();
    }
    
    // Registrar localização visitada nas conquistas
    addVisitedLocation(location.id);
    
  };
  
  // Função chamada quando a transição é concluída
  const handleTransitionComplete = () => {
    if (nextLocation) {
      // Atualizar para a nova localização
      setCurrentLocation(nextLocation);
      
      // Mostrar informações sobre a localização
      toast.info(`Explorando ${nextLocation.name}`, {
        description: nextLocation.description,
      });
      
      // Verificar se é uma localização com chefe
      if (nextLocation.hasBossFight) {
        toast.warning(`Cuidado! ${nextLocation.name} é guardado por ${nextLocation.bossName}!`, {
          description: "Prepare-se para enfrentar um guardião poderoso."
        });
      }
      
      // Mudar para a visualização do mapa
      setCurrentView('map');
      
      // Resetar estados de transição
      setShowTransition(false);
      setNextLocation(null);
    }
  };
  
  // Return to location select
  const handleReturnToLocations = () => {
    setCurrentView('location_select');
  };
  
  // Toggle marketplace
  const handleToggleMarketplace = () => {
    if (battleState !== 'exploring') return;
    setShowMarketplace(!showMarketplace);
  };

  // Toggle modo prática (treinar letras sem batalha)
  const handleTogglePractice = () => {
    setShowPractice((prev) => !prev);
  };

  // Toggle Laboratório de Poções (aprender misturas de cores)
  const handleTogglePotionLab = () => {
    if (battleState !== 'exploring') return;
    setShowPotionLab((prev) => !prev);
  };
  
  // Função para usar o portal mágico
  const handleUsePortal = () => {
    if (currentPortalLocation) {
      // Efeito de som para o portal
      if (playPortal) {
        playPortal();
      }
      
      // Mover para o próximo cenário principal
      const currentLocationData = getLocationById(currentPortalLocation);
      if (currentLocationData && currentLocationData.nextScenarioId) {
        const nextScenario = getLocationById(currentLocationData.nextScenarioId);
        if (nextScenario) {
          // Marcar o portal como usado
          usePortal();
          
          // Registrar para conquistas
          addVisitedLocation(nextScenario.id);
          
          // Iniciar a transição visual com o efeito de portal
          setTransitionDirection(null); // Portais têm transição central
          setNextLocation(nextScenario);
          setShowTransition(true);
          
          // O restante será gerenciado pela função handleTransitionComplete
        }
      }
    }
  };

  // Teclado na tela do portal: ENTER usa o portal, ESC volta ao mapa.
  useEffect(() => {
    if (currentView !== 'portal' || showMarketplace || showPractice || showPotionLab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        handleUsePortal();
        e.preventDefault();
      } else if (e.key === 'Escape' || e.key === 'Backspace') {
        setCurrentView('map');
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentView, showMarketplace, showPractice, showPotionLab, currentPortalLocation]);

  // Tecla "L" abre a Vendinha (Loja) e "C" abre as Poções de Cores nas telas
  // de exploração — sem mouse. Os próprios overlays tratam ESC/setas quando
  // abertos, então só ligamos aqui fora de batalha e nas telas onde os botões
  // aparecem.
  useEffect(() => {
    const overlaysAvailable =
      (currentView === 'location_select' ||
        (currentView === 'map' && battleState === 'exploring')) &&
      !showMarketplace &&
      !showPractice &&
      !showPotionLab;
    if (!overlaysAvailable) return;
    const onKey = (e: KeyboardEvent) => {
      if (battleState !== 'exploring') return;
      if (e.key === 'l' || e.key === 'L') {
        handleToggleMarketplace();
        e.preventDefault();
      } else if (e.key === 'c' || e.key === 'C') {
        handleTogglePotionLab();
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentView, battleState, showMarketplace, showPractice, showPotionLab]);

  useEffect(() => {
    if (battleState === 'exploring') return;
    setShowMarketplace(false);
    setShowPotionLab(false);
  }, [battleState]);

  return (
    <div className="relative w-full h-full">
      {/* Componente de transição - sempre presente mas só visível quando showTransition=true */}
      <MapTransition 
        isActive={showTransition}
        direction={transitionDirection}
        onTransitionComplete={handleTransitionComplete}
      />
      
      {currentView === 'location_select' && (
        <div 
          className="relative w-full h-full p-4 overflow-auto"
          style={{
            backgroundImage: 'url(/textures/grass.png)',
            backgroundSize: '96px 96px',
            backgroundColor: '#7ec850',
            imageRendering: 'pixelated',
            fontFamily: "'Press Start 2P', cursive",
          }}
        >
          {/* Visual header bar with shop button as big icon */}
          <div className="flex flex-wrap justify-end items-center gap-2 mb-4 max-w-5xl mx-auto pr-12">
            <button
              onClick={handleTogglePractice}
              aria-label="Treinar Letras"
              className="relative flex items-center gap-2 bg-gradient-to-b from-purple-400 to-purple-600 hover:scale-105 active:scale-95 transition-all px-3 py-2"
              style={{
                border: '3px solid #44337a',
                borderRadius: '8px',
                boxShadow: '0 4px 0 0 #2d2058, inset 0 -3px 0 0 rgba(0,0,0,0.2)',
                cursor: 'pointer',
              }}
            >
              {/* Pencil / ABC icon */}
              <svg width="36" height="36" viewBox="0 0 20 20" style={{ imageRendering: 'pixelated', filter: 'drop-shadow(2px 2px 0 rgba(0,0,0,0.3))' }}>
                <rect x="3" y="4" width="2" height="2" fill="#fff" />
                <rect x="3" y="6" width="2" height="2" fill="#fff" />
                <rect x="5" y="4" width="2" height="2" fill="#fff" />
                <rect x="8" y="4" width="2" height="4" fill="#fff" />
                <rect x="10" y="4" width="2" height="2" fill="#fff" />
                <rect x="13" y="4" width="2" height="2" fill="#fff" />
                <rect x="15" y="6" width="2" height="2" fill="#fff" />
                <rect x="13" y="8" width="2" height="2" fill="#fff" />
              </svg>
              <span
                style={{
                  color: 'white',
                  fontFamily: "'Press Start 2P', cursive",
                  fontSize: '12px',
                  textShadow: '2px 2px 0 rgba(0,0,0,0.6)',
                }}
              >
                Treinar Letras
              </span>
            </button>
            <button
              onClick={handleTogglePotionLab}
              aria-label="Poções de Cores"
              className="relative flex items-center gap-2 bg-gradient-to-b from-teal-300 to-teal-600 hover:scale-105 active:scale-95 transition-all px-3 py-2"
              style={{
                border: '3px solid #087f5b',
                borderRadius: '8px',
                boxShadow: '0 4px 0 0 #065f46, inset 0 -3px 0 0 rgba(0,0,0,0.2)',
                cursor: 'pointer',
              }}
            >
              {/* Caldeirão em pixel-art */}
              <svg width="36" height="36" viewBox="0 0 20 20" style={{ imageRendering: 'pixelated', filter: 'drop-shadow(2px 2px 0 rgba(0,0,0,0.3))' }}>
                <rect x="4" y="6" width="12" height="2" fill="#343a40" />
                <rect x="3" y="8" width="14" height="6" fill="#343a40" />
                <rect x="5" y="14" width="10" height="2" fill="#1a1e21" />
                <rect x="5" y="8" width="10" height="2" fill="#9c36b5" />
                <rect x="7" y="4" width="2" height="2" fill="#63e6be" />
                <rect x="11" y="3" width="2" height="2" fill="#ffd43b" />
              </svg>
              <span
                style={{
                  color: 'white',
                  fontFamily: "'Press Start 2P', cursive",
                  fontSize: '12px',
                  textShadow: '2px 2px 0 rgba(0,0,0,0.6)',
                }}
              >
                🧪 Poções
              </span>
              {!isTouchDevice && (
                <span
                  style={{
                    color: 'white',
                    fontFamily: "'Press Start 2P', cursive",
                    fontSize: '9px',
                    opacity: 0.85,
                    textShadow: '2px 2px 0 rgba(0,0,0,0.6)',
                  }}
                >
                  (C)
                </span>
              )}
            </button>
            <button 
              onClick={handleToggleMarketplace}
              aria-label="Vendinha Mágica"
              className="relative flex items-center gap-2 bg-gradient-to-b from-amber-300 to-amber-500 hover:scale-105 active:scale-95 transition-all px-3 py-2"
              style={{
                border: '3px solid #6b3410',
                borderRadius: '8px',
                boxShadow: '0 4px 0 0 #4a2410, inset 0 -3px 0 0 rgba(0,0,0,0.2)',
                cursor: 'pointer',
              }}
            >
              {/* Shop icon - pixel art bag */}
              <svg width="40" height="40" viewBox="0 0 20 20" style={{ imageRendering: 'pixelated', filter: 'drop-shadow(2px 2px 0 rgba(0,0,0,0.3))' }}>
                <rect x="6" y="2" width="2" height="3" fill="#6b3410" />
                <rect x="12" y="2" width="2" height="3" fill="#6b3410" />
                <rect x="6" y="4" width="8" height="1" fill="#6b3410" />
                <rect x="3" y="5" width="14" height="13" fill="#d97842" />
                <rect x="3" y="5" width="14" height="2" fill="#e89968" />
                <rect x="8" y="9" width="4" height="4" fill="#ffd700" />
                <rect x="9" y="10" width="2" height="2" fill="#fff8dc" />
              </svg>
              {/* Gold count - big readable number */}
              <div className="flex items-center gap-1 bg-black/30 px-2 py-1 rounded">
                <svg width="20" height="20" viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
                  <rect x="6" y="2" width="8" height="2" fill="#ffd700" />
                  <rect x="4" y="4" width="12" height="2" fill="#ffaa00" />
                  <rect x="2" y="6" width="16" height="8" fill="#ffd700" />
                  <rect x="4" y="14" width="12" height="2" fill="#ffaa00" />
                  <rect x="6" y="16" width="8" height="2" fill="#cd7f32" />
                  <rect x="8" y="8" width="4" height="4" fill="#fff8dc" />
                </svg>
                <span className="pixel-number text-white font-bold text-lg" style={{ textShadow: '2px 2px 0 #000' }}>{gold}</span>
              </div>
              {!isTouchDevice && (
                <span
                  style={{
                    color: 'white',
                    fontFamily: "'Press Start 2P', cursive",
                    fontSize: '9px',
                    opacity: 0.85,
                    textShadow: '2px 2px 0 rgba(0,0,0,0.6)',
                  }}
                >
                  (L)
                </span>
              )}
            </button>
          </div>
          
          <LocationSelect onSelectLocation={handleLocationSelect} keyboardEnabled={!showMarketplace && !showPractice && !showPotionLab} />
        </div>
      )}
      
      {/* Game Map - only show when in map view and not in battle */}
      {currentView === 'map' && battleState === "exploring" && currentLocation && (
        <div className="relative w-full h-full">
          <GameMap 
            onBattleStart={handleBattleStart}
            onLocationChange={handleReturnToLocations}
            onLocationNavigation={handleLocationNavigation}
            currentLocationId={currentLocation.id}
            locationBackground={getLocationBackground(currentLocation.backgroundId)}
            enemyTypes={currentLocation.enemyTypes}
            difficulty={currentLocation.difficulty}
            showPortal={currentPortalLocation === currentLocation.id && !!getLocationById(currentLocation.id)?.nextScenarioId}
            onPortalClick={() => setCurrentView('portal')}
            keyboardEnabled={!showMarketplace && !showPractice && !showPotionLab}
            encounterProtectionUntil={encounterProtectionUntil}
            requireMoveBeforeEncounter={requireMoveBeforeEncounter}
            onPostBattleMove={() => setRequireMoveBeforeEncounter(false)}
          />
          
          {/* Heads-up display — retro pixel style */}
          <div className="absolute left-2 right-14 z-30 flex flex-wrap justify-between items-center gap-2" style={{ fontFamily: "'Press Start 2P', cursive", top: 'max(8px, env(safe-area-inset-top))' }}>
            <button
              onClick={handleReturnToLocations}
              aria-label="Voltar"
              style={{
                background: 'white',
                color: 'black',
                border: '4px solid #6b7280',
                borderRadius: '8px',
                padding: '8px 12px',
                fontFamily: "'Press Start 2P', cursive",
                fontSize: '14px',
                cursor: 'pointer',
                boxShadow: '3px 3px 0 rgba(0,0,0,0.5)',
                imageRendering: 'pixelated',
              }}
            >
              ◀ 🗺️ Mapa
            </button>
            
            <div
              style={{
                background: 'white',
                color: 'black',
                border: '4px solid #6b7280',
                borderRadius: '8px',
                padding: '6px 12px',
                fontFamily: "'Press Start 2P', cursive",
                fontSize: '12px',
                boxShadow: '3px 3px 0 rgba(0,0,0,0.5)',
                imageRendering: 'pixelated',
              }}
            >
              {currentLocation.name}
            </div>
            
            <button
              onClick={handleToggleMarketplace}
              aria-label="Vendinha Mágica"
              style={{
                background: 'linear-gradient(180deg, #ffd66e 0%, #ffaa33 100%)',
                color: 'black',
                border: '4px solid #6b3410',
                borderRadius: '8px',
                padding: '6px 10px',
                fontFamily: "'Press Start 2P', cursive",
                fontSize: '12px',
                cursor: 'pointer',
                boxShadow: '3px 3px 0 rgba(0,0,0,0.5)',
                imageRendering: 'pixelated',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
                <rect x="6" y="2" width="2" height="3" fill="#6b3410" />
                <rect x="12" y="2" width="2" height="3" fill="#6b3410" />
                <rect x="6" y="4" width="8" height="1" fill="#6b3410" />
                <rect x="3" y="5" width="14" height="13" fill="#d97842" />
                <rect x="3" y="5" width="14" height="2" fill="#e89968" />
                <rect x="8" y="9" width="4" height="4" fill="#ffd700" />
              </svg>
              <span>{gold}</span>
              {!isTouchDevice && <span style={{ fontSize: '9px', opacity: 0.8 }}>(L)</span>}
            </button>
            
            <button
              onClick={handleTogglePotionLab}
              aria-label="Poções de Cores"
              style={{
                background: 'linear-gradient(180deg, #63e6be 0%, #0ca678 100%)',
                color: 'white',
                border: '4px solid #087f5b',
                borderRadius: '8px',
                padding: '6px 10px',
                fontFamily: "'Press Start 2P', cursive",
                fontSize: '12px',
                cursor: 'pointer',
                boxShadow: '3px 3px 0 rgba(0,0,0,0.5)',
                imageRendering: 'pixelated',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                textShadow: '1px 1px 0 rgba(0,0,0,0.5)',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
                <rect x="4" y="6" width="12" height="2" fill="#343a40" />
                <rect x="3" y="8" width="14" height="6" fill="#343a40" />
                <rect x="5" y="14" width="10" height="2" fill="#1a1e21" />
                <rect x="5" y="8" width="10" height="2" fill="#9c36b5" />
                <rect x="7" y="4" width="2" height="2" fill="#c3fae8" />
                <rect x="11" y="3" width="2" height="2" fill="#ffd43b" />
              </svg>
              <span>🧪 Poções</span>
              {!isTouchDevice && <span style={{ fontSize: '9px', opacity: 0.8 }}>(C)</span>}
            </button>
          </div>
        </div>
      )}
      
      {/* Battle Screen - only show during battle */}
      {battleState === "battling" && currentEnemy && (
        <BattleScreen 
          enemy={currentEnemy}
          onBattleEnd={handleBattleEnd}
        />
      )}
      
      {/* Portal mágico - retro pixel style */}
      {currentView === 'portal' && currentPortalLocation && (
        <div 
          className="fixed inset-0 flex flex-col items-center justify-center p-4"
          style={{
            background: 'radial-gradient(circle, #4a148c 0%, #1a0033 100%)',
            fontFamily: "'Press Start 2P', cursive",
          }}
        >
          <div 
            className="p-6 max-w-md mx-auto text-center"
            style={{
              background: 'white',
              color: 'black',
              border: '6px solid #6b7280',
              borderRadius: '8px',
              boxShadow: '4px 4px 0px rgba(0,0,0,0.5)',
              imageRendering: 'pixelated',
            }}
          >
            <h2 style={{ fontSize: '16px', marginBottom: '16px', fontFamily: "'Press Start 2P', cursive" }}>
              Portal Mágico
            </h2>
            
            <div className="w-32 h-32 mx-auto mb-4 animate-spin" style={{ animationDuration: '8s' }}>
              <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: 'pixelated' }}>
                <circle cx="50" cy="50" r="45" fill="#9c27b0" opacity="0.2" />
                <circle cx="50" cy="50" r="40" fill="#9c27b0" opacity="0.4" />
                <circle cx="50" cy="50" r="35" fill="#9c27b0" opacity="0.6" />
                <circle cx="50" cy="50" r="30" fill="#9c27b0" opacity="0.8" />
                <circle cx="50" cy="50" r="25" fill="#9c27b0" />
                <path d="M50 15 L60 40 L85 50 L60 60 L50 85 L40 60 L15 50 L40 40 Z" fill="white" />
              </svg>
            </div>
            
            <p style={{ fontSize: '10px', lineHeight: 1.6, marginBottom: '20px' }}>
              Um portal apareceu! Pronto para a próxima aventura?
            </p>
            
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setCurrentView('map')}
                style={{
                  background: 'white', color: 'black',
                  border: '4px solid #6b7280', borderRadius: '8px',
                  padding: '10px 16px', fontFamily: "'Press Start 2P', cursive",
                  fontSize: '11px', cursor: 'pointer',
                  boxShadow: '3px 3px 0 rgba(0,0,0,0.5)',
                }}
              >
                ◀ Voltar
              </button>
              
              <button
                onClick={handleUsePortal}
                style={{
                  background: '#9c27b0', color: 'white',
                  border: '4px solid #ffd700', borderRadius: '8px',
                  padding: '10px 16px', fontFamily: "'Press Start 2P', cursive",
                  fontSize: '11px', cursor: 'pointer',
                  boxShadow: '0 0 16px 3px #ffd700, 3px 3px 0 rgba(0,0,0,0.5)',
                }}
              >
                Usar Portal ▶
              </button>
            </div>

            <p style={{ fontSize: '8px', lineHeight: 1.6, marginTop: '16px', color: '#555' }}>
              {isTouchDevice
                ? 'Toque no botão dourado para viajar'
                : 'Aperte ENTER para usar • ESC para voltar'}
            </p>
          </div>
        </div>
      )}
      
      {/* Marketplace overlay */}
      {showMarketplace && battleState === 'exploring' && (
        <Marketplace onClose={handleToggleMarketplace} />
      )}

      {/* Modo Prática overlay — treinar letras sem batalha */}
      {showPractice && (
        <PracticeMode onClose={handleTogglePractice} />
      )}

      {/* Laboratório de Poções — aprender as misturas de cores */}
      {showPotionLab && battleState === 'exploring' && (
        <PotionLab onClose={handleTogglePotionLab} />
      )}
    </div>
  );
};

export default ExplorationMode;
