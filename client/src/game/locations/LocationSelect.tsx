import React, { useState, useEffect } from "react";
import { 
  GameLocation, 
  getAvailableLocations, 
  getMainScenarios, 
  getSubLocationsForScenario,
  getInitialLocationForScenario
} from "./LocationData";
import { useGameResources } from "@/lib/stores/useGameResources";
import { useGame } from "@/lib/stores/useGame";

interface LocationSelectProps {
  onSelectLocation: (location: GameLocation) => void;
  keyboardEnabled?: boolean;
}

// ============ PIXEL ICONS - 100% Visual ============

const PixelTree: React.FC<{ size?: number }> = ({ size = 80 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
    <rect x="8" y="4" width="4" height="2" fill="#2d5016" />
    <rect x="6" y="6" width="8" height="2" fill="#3a7d28" />
    <rect x="4" y="8" width="12" height="3" fill="#4a9c33" />
    <rect x="6" y="11" width="8" height="2" fill="#3a7d28" />
    <rect x="9" y="13" width="2" height="5" fill="#6b3410" />
  </svg>
);

const PixelCastle: React.FC<{ size?: number }> = ({ size = 80 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
    <rect x="2" y="4" width="2" height="2" fill="#7a7a7a" />
    <rect x="6" y="4" width="2" height="2" fill="#7a7a7a" />
    <rect x="10" y="4" width="2" height="2" fill="#7a7a7a" />
    <rect x="14" y="4" width="2" height="2" fill="#7a7a7a" />
    <rect x="2" y="6" width="16" height="10" fill="#9a9a9a" />
    <rect x="2" y="6" width="16" height="2" fill="#bababa" />
    <rect x="8" y="10" width="4" height="6" fill="#3a2418" />
    <rect x="4" y="9" width="2" height="2" fill="#4ba6ff" />
    <rect x="14" y="9" width="2" height="2" fill="#4ba6ff" />
    <rect x="0" y="16" width="20" height="2" fill="#5a5a5a" />
  </svg>
);

const PixelCity: React.FC<{ size?: number }> = ({ size = 80 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
    <rect x="1" y="8" width="4" height="10" fill="#d97842" />
    <rect x="6" y="4" width="5" height="14" fill="#e89968" />
    <rect x="12" y="6" width="4" height="12" fill="#d97842" />
    <rect x="2" y="10" width="1" height="1" fill="#ffe066" />
    <rect x="3" y="13" width="1" height="1" fill="#ffe066" />
    <rect x="7" y="6" width="1" height="1" fill="#ffe066" />
    <rect x="9" y="8" width="1" height="1" fill="#ffe066" />
    <rect x="7" y="11" width="1" height="1" fill="#ffe066" />
    <rect x="9" y="13" width="1" height="1" fill="#ffe066" />
    <rect x="13" y="8" width="1" height="1" fill="#ffe066" />
    <rect x="14" y="11" width="1" height="1" fill="#ffe066" />
    <rect x="13" y="14" width="1" height="1" fill="#ffe066" />
    <rect x="0" y="18" width="20" height="2" fill="#5a5a5a" />
  </svg>
);

const PixelMountain: React.FC<{ size?: number }> = ({ size = 80 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
    <rect x="0" y="14" width="20" height="4" fill="#6a5a4a" />
    <rect x="2" y="10" width="6" height="4" fill="#8a7a6a" />
    <rect x="3" y="6" width="4" height="4" fill="#aa9a8a" />
    <rect x="4" y="4" width="2" height="2" fill="#ffffff" />
    <rect x="10" y="8" width="8" height="6" fill="#8a7a6a" />
    <rect x="12" y="4" width="4" height="4" fill="#aa9a8a" />
    <rect x="13" y="2" width="2" height="2" fill="#ffffff" />
    <rect x="11" y="6" width="1" height="1" fill="#ffffff" />
    <rect x="16" y="6" width="1" height="1" fill="#ffffff" />
  </svg>
);

const PixelStar: React.FC<{ filled: boolean; size?: number }> = ({ filled, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 10 10" style={{ imageRendering: 'pixelated' }}>
    <rect x="4" y="1" width="2" height="1" fill={filled ? '#ffd700' : '#3a3a3a'} />
    <rect x="3" y="2" width="4" height="2" fill={filled ? '#ffd700' : '#3a3a3a'} />
    <rect x="0" y="3" width="10" height="2" fill={filled ? '#ffd700' : '#3a3a3a'} />
    <rect x="1" y="5" width="8" height="2" fill={filled ? '#ffaa00' : '#2a2a2a'} />
    <rect x="1" y="7" width="2" height="2" fill={filled ? '#ffaa00' : '#2a2a2a'} />
    <rect x="4" y="7" width="2" height="2" fill={filled ? '#ffaa00' : '#2a2a2a'} />
    <rect x="7" y="7" width="2" height="2" fill={filled ? '#ffaa00' : '#2a2a2a'} />
  </svg>
);

const PixelLock: React.FC<{ size?: number }> = ({ size = 60 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
    <rect x="6" y="4" width="8" height="2" fill="#5a5a5a" />
    <rect x="5" y="6" width="2" height="4" fill="#5a5a5a" />
    <rect x="13" y="6" width="2" height="4" fill="#5a5a5a" />
    <rect x="3" y="10" width="14" height="8" fill="#ffd700" />
    <rect x="3" y="10" width="14" height="2" fill="#ffe066" />
    <rect x="9" y="13" width="2" height="3" fill="#5a3a10" />
    <rect x="8" y="13" width="4" height="1" fill="#5a3a10" />
  </svg>
);

const PixelPlayArrow: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
    <rect x="5" y="3" width="2" height="14" fill="#ffffff" />
    <rect x="7" y="5" width="2" height="10" fill="#ffffff" />
    <rect x="9" y="7" width="2" height="6" fill="#ffffff" />
    <rect x="11" y="9" width="2" height="2" fill="#ffffff" />
  </svg>
);

const PixelCrown: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
    <rect x="2" y="6" width="2" height="2" fill="#ffd700" />
    <rect x="9" y="4" width="2" height="2" fill="#ffd700" />
    <rect x="16" y="6" width="2" height="2" fill="#ffd700" />
    <rect x="2" y="8" width="16" height="6" fill="#ffd700" />
    <rect x="2" y="8" width="16" height="1" fill="#ffe066" />
    <rect x="2" y="13" width="16" height="1" fill="#cc9900" />
    <rect x="5" y="10" width="2" height="2" fill="#ff4444" />
    <rect x="9" y="10" width="2" height="2" fill="#44ff44" />
    <rect x="13" y="10" width="2" height="2" fill="#4488ff" />
    <rect x="2" y="14" width="16" height="2" fill="#cc9900" />
  </svg>
);

const PixelCoin: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
    <rect x="6" y="2" width="8" height="2" fill="#ffd700" />
    <rect x="4" y="4" width="12" height="2" fill="#ffaa00" />
    <rect x="2" y="6" width="16" height="8" fill="#ffd700" />
    <rect x="4" y="14" width="12" height="2" fill="#ffaa00" />
    <rect x="6" y="16" width="8" height="2" fill="#cd7f32" />
    <rect x="8" y="8" width="4" height="4" fill="#fff8dc" />
  </svg>
);

// Pixel scene icons for sub-locations (different forest/castle scenes)
const PixelSceneIcon: React.FC<{ type: string; size?: number }> = ({ type, size = 64 }) => {
  // Simple pixel scenes representing each sub-location type
  const renderScene = () => {
    if (type.includes('entrance') || type.includes('gate')) {
      // Door/gate pixel
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
          <rect x="2" y="14" width="16" height="4" fill="#3a7d28" />
          <rect x="5" y="4" width="10" height="12" fill="#6b3410" />
          <rect x="5" y="4" width="10" height="2" fill="#8b4513" />
          <rect x="13" y="9" width="1" height="1" fill="#ffd700" />
        </svg>
      );
    }
    if (type.includes('clearing') || type.includes('garden') || type.includes('park')) {
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
          <rect x="0" y="14" width="20" height="4" fill="#4a9c33" />
          <rect x="3" y="6" width="3" height="3" fill="#ffd700" />
          <rect x="2" y="7" width="5" height="1" fill="#ffd700" />
          <rect x="14" y="8" width="3" height="3" fill="#ff6699" />
          <rect x="13" y="9" width="5" height="1" fill="#ff6699" />
          <rect x="8" y="10" width="3" height="3" fill="#cc44ff" />
        </svg>
      );
    }
    if (type.includes('river') || type.includes('pond') || type.includes('lake') || type.includes('fountain')) {
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
          <rect x="0" y="6" width="20" height="10" fill="#4ba6ff" />
          <rect x="2" y="8" width="3" height="1" fill="#7fc4ff" />
          <rect x="8" y="11" width="4" height="1" fill="#7fc4ff" />
          <rect x="14" y="9" width="3" height="1" fill="#7fc4ff" />
          <rect x="5" y="13" width="2" height="1" fill="#7fc4ff" />
          <rect x="0" y="16" width="20" height="2" fill="#3a5a8a" />
        </svg>
      );
    }
    if (type.includes('cave') || type.includes('chamber') || type.includes('laboratory')) {
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
          <rect x="0" y="14" width="20" height="4" fill="#3a3a3a" />
          <rect x="4" y="6" width="12" height="10" fill="#1a1a1a" />
          <rect x="2" y="8" width="2" height="8" fill="#3a3a3a" />
          <rect x="16" y="8" width="2" height="8" fill="#3a3a3a" />
          <rect x="9" y="10" width="2" height="3" fill="#cc44ff" />
          <rect x="6" y="13" width="2" height="2" fill="#44ffcc" />
          <rect x="12" y="13" width="2" height="2" fill="#ffcc44" />
        </svg>
      );
    }
    if (type.includes('tree') || type.includes('mushroom') || type.includes('forest_deep') || type.includes('forest_alpine')) {
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
          <rect x="0" y="14" width="20" height="4" fill="#4a9c33" />
          <rect x="3" y="6" width="6" height="6" fill="#2d5016" />
          <rect x="5" y="12" width="2" height="2" fill="#6b3410" />
          <rect x="12" y="9" width="3" height="3" fill="#ff4444" />
          <rect x="11" y="12" width="5" height="1" fill="#ffffff" />
          <rect x="13" y="13" width="1" height="1" fill="#fff" />
        </svg>
      );
    }
    if (type.includes('tower') || type.includes('peak') || type.includes('plateau') || type.includes('bridge')) {
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
          <rect x="0" y="16" width="20" height="2" fill="#5a5a5a" />
          <rect x="7" y="2" width="6" height="14" fill="#9a9a9a" />
          <rect x="7" y="2" width="6" height="2" fill="#bababa" />
          <rect x="9" y="6" width="2" height="2" fill="#4ba6ff" />
          <rect x="9" y="10" width="2" height="2" fill="#4ba6ff" />
          <rect x="5" y="1" width="2" height="2" fill="#ff4444" />
          <rect x="13" y="1" width="2" height="2" fill="#ff4444" />
        </svg>
      );
    }
    if (type.includes('hall') || type.includes('library') || type.includes('classroom') || type.includes('academy') || type.includes('temple') || type.includes('market') || type.includes('square')) {
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
          <rect x="0" y="14" width="20" height="4" fill="#7a5a3a" />
          <rect x="2" y="6" width="16" height="10" fill="#daa56e" />
          <rect x="0" y="4" width="20" height="2" fill="#8b4513" />
          <rect x="2" y="2" width="16" height="2" fill="#cd7f32" />
          <rect x="4" y="8" width="2" height="4" fill="#3a2418" />
          <rect x="9" y="8" width="2" height="6" fill="#6b3410" />
          <rect x="14" y="8" width="2" height="4" fill="#3a2418" />
        </svg>
      );
    }
    // Default: generic location
    return (
      <svg width={size} height={size} viewBox="0 0 20 20" style={{ imageRendering: 'pixelated' }}>
        <rect x="0" y="14" width="20" height="4" fill="#4a9c33" />
        <rect x="8" y="4" width="4" height="10" fill="#daa56e" />
        <rect x="8" y="2" width="4" height="2" fill="#8b4513" />
      </svg>
    );
  };
  return renderScene();
};

// Scenario configuration with colors and icons
const scenarioConfig: Record<string, { Icon: React.FC<{ size?: number }>; bgFrom: string; bgTo: string; border: string }> = {
  forest_realm: { Icon: PixelTree, bgFrom: '#a8e6a3', bgTo: '#4a9c33', border: '#2d5016' },
  castle_realm: { Icon: PixelCastle, bgFrom: '#d0d0d0', bgTo: '#7a7a7a', border: '#3a3a3a' },
  city_realm: { Icon: PixelCity, bgFrom: '#ffd4a3', bgTo: '#d97842', border: '#8b3a10' },
  mountain_realm: { Icon: PixelMountain, bgFrom: '#e8e8f0', bgTo: '#7a8aaa', border: '#3a4a6a' },
};

// Difficulty stars row (5 max)
const DifficultyStars: React.FC<{ level: number; max?: number }> = ({ level, max = 5 }) => (
  <div className="flex justify-center gap-1">
    {Array.from({ length: max }).map((_, i) => (
      <PixelStar key={i} filled={i < level} size={18} />
    ))}
  </div>
);

const SUB_GRID_COLS = 4;

const LocationSelect: React.FC<LocationSelectProps> = ({ onSelectLocation, keyboardEnabled = true }) => {
  const { gold } = useGameResources();
  const { defeatedBosses } = useGame();
  const [selectedMainScenario, setSelectedMainScenario] = useState<string>('forest_realm');
  // Keyboard focus: either browsing the realm row or the places grid.
  const [focusSection, setFocusSection] = useState<'realm' | 'sub'>('realm');
  const [subFocusIndex, setSubFocusIndex] = useState<number>(0);
  
  const mainScenarios = getMainScenarios();
  const availableMainScenarios = getAvailableLocations(gold, defeatedBosses).filter(loc => loc.isMainScenario);
  const subLocations = getSubLocationsForScenario(selectedMainScenario);
  const availableSubLocations = getAvailableLocations(gold, defeatedBosses).filter(loc => loc.parentScenarioId === selectedMainScenario);
  const lockedSubLocations = subLocations.filter(loc => !availableSubLocations.includes(loc));

  // Realms in display order, keeping only the ones the child can actually enter.
  const navigableRealms = mainScenarios.filter(s =>
    availableMainScenarios.some(a => a.id === s.id),
  );

  const handleSelectMainScenario = (scenarioId: string) => {
    setSelectedMainScenario(scenarioId);
    const initialLocation = getInitialLocationForScenario(scenarioId);
    if (initialLocation) {
      onSelectLocation(initialLocation);
    }
  };

  // Keep the places-grid cursor inside bounds whenever the realm changes.
  useEffect(() => {
    setSubFocusIndex(i => Math.min(i, Math.max(0, availableSubLocations.length - 1)));
  }, [selectedMainScenario, availableSubLocations.length]);

  // Full keyboard navigation: arrows to move, Enter to enter a place/realm.
  useEffect(() => {
    if (!keyboardEnabled) return; // shop overlay open → it owns the keyboard
    const onKey = (e: KeyboardEvent) => {
      // Don't fight other overlays (e.g. the shop) that also use arrows.
      if (e.defaultPrevented) return;

      const realmIdx = Math.max(
        0,
        navigableRealms.findIndex(s => s.id === selectedMainScenario),
      );
      const previewRealm = (next: number) => {
        if (next >= 0 && next < navigableRealms.length) {
          setSelectedMainScenario(navigableRealms[next].id);
          setSubFocusIndex(0);
        }
      };

      if (focusSection === 'realm') {
        switch (e.key) {
          case 'ArrowRight':
            previewRealm(Math.min(navigableRealms.length - 1, realmIdx + 1));
            e.preventDefault();
            break;
          case 'ArrowLeft':
            previewRealm(Math.max(0, realmIdx - 1));
            e.preventDefault();
            break;
          case 'ArrowDown':
            if (availableSubLocations.length > 0) {
              setFocusSection('sub');
              setSubFocusIndex(0);
            }
            e.preventDefault();
            break;
          case 'Enter':
          case ' ':
            handleSelectMainScenario(selectedMainScenario);
            e.preventDefault();
            break;
        }
        return;
      }

      // focusSection === 'sub'
      const last = availableSubLocations.length - 1;
      const move = (next: number) => {
        if (next >= 0 && next <= last) setSubFocusIndex(next);
      };
      switch (e.key) {
        case 'ArrowRight':
          move(Math.min(last, subFocusIndex + 1));
          e.preventDefault();
          break;
        case 'ArrowLeft':
          move(Math.max(0, subFocusIndex - 1));
          e.preventDefault();
          break;
        case 'ArrowDown':
          move(Math.min(last, subFocusIndex + SUB_GRID_COLS));
          e.preventDefault();
          break;
        case 'ArrowUp':
          if (subFocusIndex - SUB_GRID_COLS >= 0) {
            move(subFocusIndex - SUB_GRID_COLS);
          } else {
            setFocusSection('realm'); // top row → back to the realm row
          }
          e.preventDefault();
          break;
        case 'Enter':
        case ' ':
          if (availableSubLocations[subFocusIndex]) {
            onSelectLocation(availableSubLocations[subFocusIndex]);
          }
          e.preventDefault();
          break;
        case 'Escape':
          setFocusSection('realm');
          e.preventDefault();
          break;
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [keyboardEnabled, focusSection, subFocusIndex, selectedMainScenario, navigableRealms, availableSubLocations, onSelectLocation]);

  return (
    <div
      className="location-select-shell rounded-lg p-4 max-w-5xl mx-auto"
      style={{
        background: 'rgba(255, 255, 255, 0.92)',
        border: '6px solid #6b7280',
        boxShadow: '4px 4px 0 rgba(0,0,0,0.5)',
        fontFamily: "'Press Start 2P', cursive",
        imageRendering: 'pixelated',
      }}
    >
      {/* === Instruction bar — tells the child which keys to use === */}
      <div
        className="location-select-instructions mb-4 text-center"
        style={{
          background: '#3a1a5a',
          color: 'white',
          border: '4px solid #6b7280',
          borderRadius: '8px',
          boxShadow: '3px 3px 0 rgba(0,0,0,0.5)',
          padding: '8px 12px',
          fontSize: '10px',
          lineHeight: 1.6,
        }}
      >
        {focusSection === 'realm'
          ? 'SETAS ◀ ▶ escolhem o reino • ▼ para ver os lugares • ENTER para entrar'
          : 'SETAS movem entre os lugares • ENTER para jogar • ▲ volta aos reinos'}
      </div>

      {/* === MAIN REALMS - Big visual cards === */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {mainScenarios.map((scenario) => {
          const isAvailable = availableMainScenarios.some(s => s.id === scenario.id);
          const isSelected = selectedMainScenario === scenario.id;
          const isFocused = isSelected && focusSection === 'realm';
          const config = scenarioConfig[scenario.id] || scenarioConfig.forest_realm;
          const Icon = config.Icon;
          
          return (
            <button
              key={scenario.id}
              onClick={() => isAvailable && handleSelectMainScenario(scenario.id)}
              disabled={!isAvailable}
              aria-label={scenario.name}
              className={`
                realm-card relative overflow-hidden p-3 transition-all
                ${isAvailable ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-not-allowed'}
                ${isSelected ? 'is-selected ring-4 ring-yellow-400' : ''}
              `}
              style={{
                background: isAvailable 
                  ? `linear-gradient(180deg, ${config.bgFrom} 0%, ${config.bgTo} 100%)`
                  : '#3a3a3a',
                border: `4px solid ${isAvailable ? config.border : '#1a1a1a'}`,
                borderRadius: '8px',
                boxShadow: isFocused
                  ? `0 0 28px 6px #ffd700, inset 0 -6px 0 0 rgba(0,0,0,0.2)`
                  : isSelected
                  ? `0 0 16px 2px #ffd700, inset 0 -6px 0 0 rgba(0,0,0,0.2)`
                  : `0 6px 0 0 rgba(0,0,0,0.3), inset 0 -4px 0 0 rgba(0,0,0,0.2)`,
                opacity: isAvailable ? 1 : 0.6,
                minHeight: '140px',
                transform: isFocused ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              {/* Scene art stays decorative; the realm name is the clear focal point. */}
              <div className="realm-artwell flex justify-center" style={{ filter: isAvailable ? undefined : 'grayscale(1)' }}>
                <Icon size={70} />
              </div>

              <span className="realm-name">{scenario.name}</span>
              
              {/* Difficulty stars - visual only */}
              <DifficultyStars level={scenario.difficulty} max={4} />
              
              {/* Lock overlay if not available */}
              {!isAvailable && (
                <div className="realm-lock-overlay absolute inset-0 flex items-center justify-center bg-black/50">
                  <PixelLock size={70} />
                </div>
              )}
            </button>
          );
        })}
      </div>
      
      {/* === SUB-LOCATIONS GRID - All visual === */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {availableSubLocations.map((location, index) => {
          const isFocused = focusSection === 'sub' && subFocusIndex === index;
          return (
          <button
            key={location.id}
            onClick={() => onSelectLocation(location)}
            aria-label={location.name}
            className="place-card relative bg-gradient-to-b from-amber-50 to-amber-100 hover:scale-105 active:scale-95 transition-all cursor-pointer overflow-hidden"
            style={{
              border: isFocused ? '3px solid #ffd700' : '3px solid #6b3410',
              borderRadius: '8px',
              boxShadow: isFocused
                ? '0 0 24px 5px #ffd700, inset 0 -3px 0 0 rgba(0,0,0,0.2)'
                : '0 4px 0 0 #4a2410, inset 0 -3px 0 0 rgba(0,0,0,0.2)',
              minHeight: '120px',
              padding: '8px',
              transform: isFocused ? 'scale(1.05)' : 'scale(1)',
            }}
          >
            {/* Scene icon */}
            <div className="place-artwell flex justify-center mb-1">
              <PixelSceneIcon type={location.id} size={56} />
            </div>

            <span className="place-name">{location.name}</span>
            
            {/* Difficulty visual */}
            <DifficultyStars level={location.difficulty} max={5} />
            
            {/* Crown badge if boss fight */}
            {location.hasBossFight && (
              <div 
                className="absolute -top-2 -right-2"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }}
              >
                <PixelCrown size={32} />
              </div>
            )}
            
            {/* Play arrow on hover - visual cue */}
            <div 
              className="place-play-mark"
            >
              <PixelPlayArrow size={20} />
            </div>
          </button>
          );
        })}
      </div>
      
      {/* === LOCKED LOCATIONS - Pure visual === */}
      {lockedSubLocations.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
          {lockedSubLocations.map((location: GameLocation) => {
            const goldReq = location.unlockRequirement?.gold;
            return (
              <div
                key={location.id}
                role="img"
                aria-label={`${location.name} (bloqueado)`}
                className="locked-place-card relative bg-gray-800 overflow-hidden opacity-75"
                style={{
                  border: '3px solid #1a1a1a',
                  borderRadius: '8px',
                  minHeight: '120px',
                  padding: '8px',
                }}
              >
                <div className="flex justify-center mb-1" style={{ filter: 'grayscale(1) brightness(0.5)' }}>
                  <PixelSceneIcon type={location.id} size={56} />
                </div>
                <DifficultyStars level={location.difficulty} max={5} />
                
                {/* Big lock overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60">
                  <PixelLock size={48} />
                  {goldReq && (
                    <div className="flex items-center gap-1 mt-1 bg-black/70 px-2 py-1 rounded">
                      <PixelCoin size={20} />
                      <span className="pixel-number text-yellow-300 text-sm">{goldReq}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LocationSelect;
