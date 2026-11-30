import React, { useEffect, useState } from "react";
import { useAudio } from "@/lib/stores/useAudio";
import { getActiveSpell } from "./SpellBook";
import { spellEffectSvgs } from "./assets/spellEffects";

interface SpellEffectsProps {
  position: { x: number, y: number };
  spellKeys: string[];
  spellEffect?: string; // Opcional: nome do efeito do feitiço
  spellColor?: string;  // Opcional: cor do feitiço
}

const SpellEffects: React.FC<SpellEffectsProps> = ({ 
  position, 
  spellKeys, 
  spellEffect, 
  spellColor 
}) => {
  const [particles, setParticles] = useState<
    Array<{ id: number; x: number; y: number; size: number; opacity: number; color: string; }>
  >([]);
  const [showShockwave, setShowShockwave] = useState(false);
  const [showGlow, setShowGlow] = useState(false);
  
  useEffect(() => {
    // Preferir os efeitos e cores explícitos (usados no novo sistema de feitiços)
    // ou usar o sistema antigo se não forem fornecidos
    let effectName = spellEffect;
    let effectColor = spellColor;
    
    // Sistema antigo - pegar efeito e cor das teclas
    if (!effectName || !effectColor) {
      const spell = getActiveSpell(spellKeys);
      if (spell) {
        effectName = spell.effect;
        effectColor = getSpellColor(spell.effect);
      } else {
        // Valor padrão se nada for encontrado
        effectName = 'light';
        effectColor = '#FFD700';
      }
    }
    
    // Tenta tocar o som específico para o tipo de feitiço
    // Obtém as funcionalidades de áudio do store global
    const { playSpellSound, playHit } = useAudio.getState();
    
    try {
      // Tocar som baseado no tipo de efeito
      if (effectName === 'fire') {
        playSpellSound('fire');
      } 
      else if (effectName === 'ice') {
        playSpellSound('ice');
      }
      else if (effectName === 'light') {
        playSpellSound('light');
      }
      else {
        // Som padrão para outros efeitos
        playHit();
      }
    } catch (error) {
      console.error("Erro ao tentar tocar som do feitiço:", error);
      // Fallback para som genérico
      playHit();
    }
    
    // Habilitar efeitos visuais com mais intensidade
    setShowShockwave(true);
    setShowGlow(true);
    
    // Generate mais particles para um efeito mais impactante
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      // Partículas mais espalhadas
      x: position.x + (Math.random() * 150 - 75),
      y: position.y + (Math.random() * 150 - 75),
      // Partículas de tamanhos mais variados
      size: Math.random() * 25 + 10,
      opacity: 1,
      color: effectColor,
    }));
    
    setParticles(newParticles);
    
    // Animate particles fading out com maior dinamismo
    const fadeInterval = setInterval(() => {
      setParticles(prev => 
        prev.map(p => ({
          ...p,
          opacity: Math.max(0, p.opacity - 0.05),
          // Movimento mais dinâmico das partículas
          x: p.x + (Math.random() * 3 - 1.5),
          y: p.y + (Math.random() * 3 - 1) - 1, // Tendência a subir
        }))
      );
    }, 50);
    
    // Clean up
    return () => {
      clearInterval(fadeInterval);
    };
  }, [position, spellKeys, spellEffect, spellColor]);
  
  // Get spell effect SVG
  let spellId: string | undefined;
  
  // Primeiro tentar pegar do sistema antigo de teclas, se aplicável
  if (spellKeys.length > 0) {
    const spell = getActiveSpell(spellKeys);
    if (spell) {
      spellId = spell.id;
    }
  }
  
  // Se não encontrou pelo sistema antigo, usar o efeito fornecido
  if (!spellId && spellEffect) {
    // Mapear nomes de efeitos para ids
    const effectToIdMap: Record<string, string> = {
      'light': 'light',
      'fire': 'fire',
      'water': 'water',
      'ice': 'ice',
      'wind': 'wind',
      'shield': 'shield',
      'heal': 'heal',
      'rainbow': 'light',
      'growth': 'growth',
      'transform': 'light',
      'animal': 'light',
      'levitate': 'wind',
      'music': 'light',
      'bubble': 'water',
      'star': 'light',
      'cake': 'light'
    };
    spellId = effectToIdMap[spellEffect] || 'light'; // Usar 'light' como fallback
  }
  
  const spellEffectSvg = spellId ? spellEffectSvgs[spellId] : null;
  
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Main spell effect with enhanced animation */}
      {spellEffectSvg && (
        <div 
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
          style={{
            left: position.x,
            top: position.y,
            width: '400px', // Aumentado ainda mais para maior impacto visual
            height: '400px',
            animation: 'scale-in-center 0.8s cubic-bezier(0.250, 0.460, 0.450, 0.940) both',
            filter: 'drop-shadow(0px 0px 15px rgba(255, 255, 255, 0.9))', // Sombra mais forte
          }}
          dangerouslySetInnerHTML={{ __html: spellEffectSvg }}
        />
      )}
      
      {/* Magical glow effect around the spell - two camadas para efeito mais intenso */}
      {showGlow && spellEffectSvg && (
        <>
          {/* Primeira camada de brilho - mais interna e intensa */}
          <div
            className="absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 z-10"
            style={{
              left: position.x,
              top: position.y,
              width: '350px',
              height: '350px',
              backgroundColor: spellColor || '#FFFFFF',
              opacity: 0.6, // Mais opaco para maior intensidade
              animation: 'pulse-slow 1.5s infinite alternate ease-in-out',
              filter: 'blur(20px)'
            }}
          />
          
          {/* Segunda camada de brilho - mais externa e sutil */}
          <div
            className="absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 z-9"
            style={{
              left: position.x,
              top: position.y,
              width: '450px',
              height: '450px',
              backgroundColor: spellColor || '#FFFFFF',
              opacity: 0.3,
              animation: 'pulse-slow 2.5s infinite alternate-reverse ease-in-out',
              filter: 'blur(35px)' // Mais difuso
            }}
          />
        </>
      )}
      
      {/* Conjunto de múltiplas ondas de choque para efeito mais dramático */}
      {showShockwave && spellEffectSvg && (
        <>
          {/* Primeira onda - a mais rápida e intensa */}
          <div
            className="absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 z-[5]"
            style={{
              left: position.x,
              top: position.y,
              width: '10px',
              height: '10px',
              border: `4px solid ${spellColor || '#FFFFFF'}`,
              opacity: 0.9, // Mais visível
              animation: 'spellShockwave 1s ease-out forwards',
            }}
          />
          
          {/* Segunda onda - ligeiramente atrasada */}
          <div
            className="absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 z-[5]"
            style={{
              left: position.x,
              top: position.y,
              width: '10px',
              height: '10px',
              border: `3px solid ${spellColor || '#FFFFFF'}`,
              opacity: 0.7,
              animation: 'spellShockwave 1.3s ease-out 0.15s forwards',
            }}
          />
          
          {/* Terceira onda - mais lenta e mais sutil */}
          <div
            className="absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 z-[5]"
            style={{
              left: position.x,
              top: position.y,
              width: '10px',
              height: '10px',
              border: `2px solid ${spellColor || '#FFFFFF'}`,
              opacity: 0.5,
              animation: 'spellShockwave 1.6s ease-out 0.3s forwards',
            }}
          />
          
          {/* Quarta onda - a mais lenta e sutil */}
          <div
            className="absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 z-[5]"
            style={{
              left: position.x,
              top: position.y,
              width: '10px',
              height: '10px',
              border: `1px solid ${spellColor || '#FFFFFF'}`,
              opacity: 0.3,
              animation: 'spellShockwave 2s ease-out 0.45s forwards',
            }}
          />
        </>
      )}
      
      {/* Enhanced particles with more variation */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            boxShadow: `0 0 ${particle.size/4}px ${particle.color}`,
            transform: `scale(${1 + (1 - particle.opacity) * 0.5})`, // Particles grow as they fade
          }}
        />
      ))}
    </div>
  );
};

// Helper to get appropriate colors for spell effects
function getSpellColor(effect: string): string {
  const colorMap: Record<string, string> = {
    light: '#FFD700',
    water: '#1E90FF',
    fire: '#FF4500',
    wind: '#20B2AA',
    growth: '#32CD32',
    shield: '#4B0082',
    heal: '#FF69B4',
    transform: '#9370DB',
    levitate: '#00FFFF',
    music: '#FFA500',
    rainbow: '#FF00FF',
    animal: '#228B22',
    bubble: '#1E90FF',
    star: '#FFD700',
    cake: '#FF69B4',
  };
  
  return colorMap[effect] || '#FFFFFF';
}

export default SpellEffects;
