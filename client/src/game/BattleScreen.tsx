import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useCharacter } from '@/lib/stores/useCharacter';
import { useGameResources } from '@/lib/stores/useGameResources';
import { useAudio } from '@/lib/stores/useAudio';
import { useSpells } from '@/lib/stores/useSpells';
import { useAchievements } from '@/lib/stores/useAchievements';
import { useGame } from '@/lib/stores/useGame';
import AnimalWizard from './AnimalWizard';
import Enemy from './Enemy';
import SpellEffects from './SpellEffects';
import SpellSequence from './SpellSequence';
import VictoryCelebration from './VictoryCelebration';
import { getLocationById } from './locations/LocationData';
import { toast } from 'sonner';

// Poções de vida que podem ser usadas durante a batalha (compradas na Vendinha)
const HEALTH_POTIONS: Record<string, { power: number; name: string }> = {
  health_small: { power: 20, name: 'Poção Pequena' },
  health_medium: { power: 50, name: 'Poção Média' },
};

// Pixel icon SVG components
const PixelHeartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect x="6" y="8" width="4" height="4" fill="#ff0000"/>
    <rect x="10" y="7" width="4" height="5" fill="#ff0000"/>
    <rect x="14" y="8" width="4" height="4" fill="#ff0000"/>
    <rect x="7" y="12" width="4" height="4" fill="#ff0000"/>
    <rect x="11" y="12" width="4" height="4" fill="#ff0000"/>
    <rect x="8" y="16" width="8" height="2" fill="#ff0000"/>
  </svg>
);

const PixelCrystalIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect x="8" y="4" width="8" height="3" fill="#4488ff"/>
    <rect x="6" y="7" width="12" height="3" fill="#66aaff"/>
    <rect x="5" y="10" width="14" height="4" fill="#4488ff"/>
    <rect x="7" y="14" width="10" height="3" fill="#66aaff"/>
    <rect x="9" y="17" width="6" height="3" fill="#4488ff"/>
  </svg>
);

const PixelCoinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <rect x="6" y="8" width="12" height="8" fill="#ffdd00" stroke="#000"/>
    <rect x="8" y="10" width="2" height="2" fill="#ffaa00"/>
    <rect x="10" y="10" width="2" height="2" fill="#ffaa00"/>
    <rect x="12" y="10" width="2" height="2" fill="#ffaa00"/>
    <rect x="8" y="12" width="8" height="2" fill="#ffaa00"/>
  </svg>
);

const PixelFireIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect x="12" y="20" width="4" height="4" fill="#ff4400"/>
    <rect x="16" y="16" width="4" height="8" fill="#ff6600"/>
    <rect x="20" y="12" width="4" height="12" fill="#ff8800"/>
    <rect x="24" y="16" width="4" height="8" fill="#ff6600"/>
    <rect x="28" y="20" width="4" height="4" fill="#ff4400"/>
    <rect x="16" y="24" width="8" height="4" fill="#ffaa00"/>
    <rect x="18" y="28" width="4" height="4" fill="#ff9900"/>
  </svg>
);

const PixelIceIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect x="16" y="6" width="4" height="4" fill="#0088ff"/>
    <rect x="12" y="10" width="4" height="4" fill="#00aaff"/>
    <rect x="20" y="10" width="4" height="4" fill="#00aaff"/>
    <rect x="8" y="14" width="4" height="4" fill="#0066cc"/>
    <rect x="28" y="14" width="4" height="4" fill="#0066cc"/>
    <rect x="12" y="14" width="16" height="4" fill="#00ccff"/>
    <rect x="16" y="18" width="4" height="4" fill="#0088ff"/>
    <rect x="20" y="18" width="4" height="4" fill="#0088ff"/>
    <rect x="16" y="22" width="8" height="4" fill="#00aaff"/>
    <rect x="18" y="26" width="4" height="4" fill="#0088ff"/>
  </svg>
);

const PixelLightIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect x="16" y="8" width="4" height="4" fill="#ffff00"/>
    <rect x="10" y="12" width="4" height="4" fill="#ffff88"/>
    <rect x="26" y="12" width="4" height="4" fill="#ffff88"/>
    <rect x="12" y="16" width="16" height="4" fill="#ffff00"/>
    <rect x="8" y="20" width="4" height="4" fill="#ffff88"/>
    <rect x="28" y="20" width="4" height="4" fill="#ffff88"/>
    <rect x="14" y="24" width="12" height="4" fill="#ffff00"/>
    <rect x="16" y="28" width="8" height="4" fill="#ffff88"/>
  </svg>
);

const PixelBootIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect x="10" y="20" width="8" height="12" fill="#8b4513" stroke="#000" strokeWidth="1"/>
    <rect x="10" y="18" width="8" height="4" fill="#a0522d"/>
    <rect x="18" y="20" width="12" height="12" fill="#8b4513" stroke="#000" strokeWidth="1"/>
    <rect x="18" y="18" width="12" height="4" fill="#a0522d"/>
    <rect x="12" y="32" width="2" height="2" fill="#654321"/>
    <rect x="18" y="32" width="4" height="2" fill="#654321"/>
    <rect x="24" y="32" width="2" height="2" fill="#654321"/>
  </svg>
);

// Helper to render HP bar with chunks
const PixelHPBar: React.FC<{ current: number; max: number }> = ({ current, max }) => {
  const chunks = 8;
  const healthPerChunk = max / chunks;
  
  return (
    <div className="pixel-hp-bar">
      {Array.from({ length: chunks }).map((_, i) => {
        const chunkHealth = (i + 1) * healthPerChunk;
        let status = 'empty';
        if (current >= chunkHealth) {
          status = current > max * 0.6 ? 'full' : current > max * 0.3 ? 'medium' : 'low';
        }
        return <div key={i} className={`pixel-hp-chunk ${status}`} />;
      })}
    </div>
  );
};

// Interface para os feitiços disponíveis no menu
interface AvailableSpell {
  id: string;
  name: string;
  difficulty: 'easy' | 'medium' | 'hard';
  manaCost: number;
  description: string;
  effect: string;
  color: string;
  power: number;
}

interface BattleScreenProps {
  enemy: {
    id: number;
    type: string;
    name: string;
    health: number;
    difficulty?: number;
    isBoss?: boolean;
    bossId?: string;
    locationId?: string;
  };
  onBattleEnd: (won: boolean) => void;
}

const BattleScreen: React.FC<BattleScreenProps> = ({ enemy, onBattleEnd }) => {
  const { character } = useCharacter();
  const { mana, maxMana, gold, spendMana, addGold, rechargeMana, items, useItem } = useGameResources();
  const { playHit, playSuccess, playBattleMusic, stopBattleMusic } = useAudio();
  const { spellHistory, addSpellToHistory } = useSpells();
  const { incrementAchievementProgress } = useAchievements();
  const { defeatBoss } = useGame();
  
  const [enemyHealth, setEnemyHealth] = useState(enemy.health);
  const [playerHealth, setPlayerHealth] = useState(100);
  const [spellCast, setSpellCast] = useState(false);
  const [battleLog, setBattleLog] = useState<string[]>([
    `Você encontrou ${enemy.name}!`,
    enemy.isBoss ? 'Este é um chefe poderoso! Derrote-o para abrir um portal mágico!' : 'Escolha um feitiço e siga a sequência para lançá-lo!'
  ]);
  const [playerTurn, setPlayerTurn] = useState(true);
  const [spellPosition, setSpellPosition] = useState({ x: 0, y: 0 });
  
  // Estado para o novo sistema de feitiços
  const [showSpellMenu, setShowSpellMenu] = useState(true);
  const [selectedSpell, setSelectedSpell] = useState<AvailableSpell | null>(null);
  const [showSpellSequence, setShowSpellSequence] = useState(false);
  
  // Estados para animações impactantes
  const [isPlayerCasting, setIsPlayerCasting] = useState(false);

  // Enemy reaction state — every key press the child types triggers a
  // dodge/hop/duck animation so the child sees an immediate physical response
  // to their input (motor-skill training).
  const [enemyReactionKey, setEnemyReactionKey] = useState(0);
  const [enemyReaction, setEnemyReaction] = useState<
    "idle" | "dodge-left" | "dodge-right" | "hop" | "duck" | "windup"
  >("idle");

  // "Approach" — the enemy slowly creeps toward the player on each keystroke,
  // as if seeking the confrontation. Capped so it never reaches the player and
  // never feels aggressive. Player sits bottom-left, enemy top-right, so we
  // translate the enemy down (+Y) and left (−X).
  const APPROACH_STEP = 6;     // pixels per key press
  const APPROACH_MAX = 90;     // cap so the enemy doesn't reach the player
  const [enemyApproach, setEnemyApproach] = useState(0);

  const handlePlayerKeyInput = useCallback((key: string, correct: boolean) => {
    if (!correct) {
      setEnemyReaction("hop"); // wrong key → enemy mocks the player
      // Errar deixa o inimigo um pouco mais ousado (avança um passo extra)
      setEnemyApproach((a) => Math.min(APPROACH_MAX, a + APPROACH_STEP * 1.5));
    } else if (/^[0-9]$/.test(key)) {
      setEnemyReaction("duck");
      setEnemyApproach((a) => Math.min(APPROACH_MAX, a + APPROACH_STEP));
    } else if (key >= "A" && key <= "M") {
      setEnemyReaction("dodge-left");
      setEnemyApproach((a) => Math.min(APPROACH_MAX, a + APPROACH_STEP));
    } else {
      setEnemyReaction("dodge-right");
      setEnemyApproach((a) => Math.min(APPROACH_MAX, a + APPROACH_STEP));
    }
    setEnemyReactionKey((k) => k + 1);
  }, []);

  // Sempre que uma sequência mágica termina, o inimigo recua para a posição
  // original — assim cada nova tentativa começa "longe" e ele se aproxima de
  // novo. Mantém a sensação de confronto sem virar perseguição.
  useEffect(() => {
    if (!showSpellSequence) {
      setEnemyApproach(0);
    }
  }, [showSpellSequence]);
  const [isEnemyDamaged, setIsEnemyDamaged] = useState(false);

  // Flash vermelho de dano + tremor de tela (via estado React, sem mexer no DOM)
  const [damageFlash, setDamageFlash] = useState<null | 'critical' | 'high' | 'normal'>(null);
  const [screenShake, setScreenShake] = useState(false);
  
  // State for floating damage numbers
  const [floatingDamages, setFloatingDamages] = useState<Array<{ id: number; value: number; x: number; y: number }>>([]);
  
  // Victory celebration state
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationData, setCelebrationData] = useState<{ gold: number; stars: number; isBoss: boolean }>({ gold: 0, stars: 0, isBoss: false });
  
  // Spell icon mappings for visual-first UI
  const spellIcons: { [key: string]: string } = {
    'light': '✨',
    'fire': '🔥',
    'ice': '❄️',
    'arcane': '💜'
  };
  
  // Preparar os feitiços disponíveis para o jogador
  const availableSpells: AvailableSpell[] = [
    {
      id: 'light',
      name: 'Luz',
      difficulty: 'easy',
      manaCost: 0,
      description: 'Um feitiço básico que cria uma luz brilhante',
      effect: 'light',
      color: 'yellow',
      power: 14
    },
    {
      id: 'fire',
      name: 'Fogo',
      difficulty: 'medium',
      manaCost: 20,
      description: 'Lança uma bola de fogo contra o inimigo',
      effect: 'fire',
      color: 'red',
      power: 20
    },
    {
      id: 'ice',
      name: 'Gelo',
      difficulty: 'hard',
      manaCost: 35,
      description: 'Congela o inimigo com um poderoso raio de gelo',
      effect: 'ice',
      color: 'blue',
      power: 35
    }
  ];
  
  // Adicionar um feitiço especial para os chefes
  if (enemy.isBoss) {
    availableSpells.push({
      id: 'arcane',
      name: 'Arcana',
      difficulty: 'hard',
      manaCost: 50,
      description: 'Um poderoso feitiço arcano que causa dano massivo',
      effect: 'arcane',
      color: 'purple',
      power: 50
    });
  }
  
  // Função para selecionar um feitiço
  const handleSelectSpell = (spell: AvailableSpell) => {
    if (mana < spell.manaCost) {
      toast.error("Mana insuficiente!", {
        description: "Você não tem mana suficiente para lançar esse feitiço."
      });
      return;
    }
    
    setSelectedSpell(spell);
    setShowSpellMenu(false);
    setShowSpellSequence(true);
  };

  // Usar uma poção de vida durante a batalha (cura sem gastar o turno).
  // Pega sempre a poção mais forte que o jogador tiver no inventário.
  const drinkHealthPotion = () => {
    if (!playerTurn) return;
    const owned = Object.keys(HEALTH_POTIONS)
      .filter((id) => items.includes(id))
      .sort((a, b) => HEALTH_POTIONS[b].power - HEALTH_POTIONS[a].power);
    if (owned.length === 0) return;
    if (playerHealth >= 100) {
      toast.info("Sua vida já está cheia!");
      return;
    }
    const potionId = owned[0];
    const { power, name } = HEALTH_POTIONS[potionId];
    setPlayerHealth((prev) => Math.min(100, prev + power));
    useItem(potionId);
    playSuccess();
    toast.success(`Você bebeu a ${name} e recuperou vida!`);
  };
  
  // Função para lidar com o resultado da sequência do feitiço
  const handleSpellSequenceComplete = (success: boolean, perfect: boolean) => {
    if (!selectedSpell) return;
    
    // Primeiro esconder a sequência
    setShowSpellSequence(false);
    
    if (success) {
      // Combo perfeito: acertou tudo sem errar nenhuma letra -> bônus de ouro
      if (perfect) {
        addGold(5);
        playSuccess();
        toast.success('✨ Combo Perfeito! +5 ouro!', {
          description: 'Você acertou todas as letras sem errar!'
        });
        setBattleLog(prev => [...prev, 'Combo Perfeito! Ganhou 5 moedas extras!']);
      }

      // Feitiço lançado com sucesso
      castSpell(selectedSpell);
      // Manteremos o selectedSpell ativo até o efeito visual terminar
      
    } else {
      // Falhou ao lançar o feitiço
      setBattleLog(prev => [
        ...prev,
        `Você falhou ao lançar ${selectedSpell.name}!`,
        `Uma parte da mana foi consumida!`
      ]);
      
      // Consome apenas parte da mana quando falha
      spendMana(Math.floor(selectedSpell.manaCost / 2));
      
      // Retorna para o menu de feitiços
      setShowSpellMenu(true);
      // Limpar o feitiço selecionado depois de falhar
      setTimeout(() => {
        setSelectedSpell(null);
      }, 300);
    }
  };
  
  // Função para lançar o feitiço selecionado
  const castSpell = (spell: AvailableSpell) => {
    // Ativar animação de lançamento
    setIsPlayerCasting(true);
    setTimeout(() => setIsPlayerCasting(false), 600); // Duração da animação
    
    // Cast spell
    setSpellCast(true);
    spendMana(spell.manaCost);
    
    // Calculate damage based on spell power and difficulty
    const difficultyMultiplier = 
      spell.difficulty === 'easy' ? 1 :
      spell.difficulty === 'medium' ? 1.5 :
      2.0;
    
    const baseDamage = Math.floor(spell.power * difficultyMultiplier);
    // Add some randomness to damage calculation
    const damage = Math.floor(baseDamage * (1 + Math.random() * 0.3));
    
    // Set spell effect position - posicionamento mais centralizado
    const battleScreenElement = document.getElementById('battle-screen');
    if (battleScreenElement) {
      const rect = battleScreenElement.getBoundingClientRect();
      
      // Position spell effect over enemy - ajustado para melhor posicionamento
      setSpellPosition({ 
        x: rect.width * 0.7, 
        y: rect.height * 0.35 
      });
    } else {
      // Fallback para posicionamento se o elemento não for encontrado
      setSpellPosition({ x: window.innerWidth * 0.7, y: window.innerHeight * 0.35 });
    }
    
    // Update battle log
    setBattleLog(prev => [
      ...prev,
      `Você lançou ${spell.name}!`,
      `${enemy.name} perdeu ${damage} de vida!`
    ]);
    
    // Spell sound is played by SpellEffects when the visual effect mounts,
    // so we deliberately do NOT trigger it here to avoid double-playback/echo.

    // Add spell to history
    addSpellToHistory(spell.id);
    
    // Atualizar conquistas de feitiços
    incrementAchievementProgress('cast_10_spells');
    
    // As conquistas de letras/números são atualizadas no SpellSequence,
    // a partir dos caracteres que a criança realmente digitou.
    
    // Conquistas específicas por tipo de feitiço
    if (spell.effect === 'fire') {
      incrementAchievementProgress('cast_3_fire_spells');
    }
    
    // Damage enemy - armazena o valor atual de saúde para checagem posterior
    const newEnemyHealth = Math.max(0, enemyHealth - damage);
    setEnemyHealth(newEnemyHealth);
    
    // Add floating damage number
    const newFloatingDamage = { id: Date.now(), value: damage, x: 0.65, y: 0.35 };
    setFloatingDamages(prev => [...prev, newFloatingDamage]);
    setTimeout(() => {
      setFloatingDamages(prev => prev.filter(d => d.id !== newFloatingDamage.id));
    }, 1500);
    
    // Ativar animação de dano do inimigo
    setIsEnemyDamaged(true);
    setTimeout(() => setIsEnemyDamaged(false), 800); // Duração das animações (shake + flash)
    
    // Volta ao turno do inimigo — tempo curto para a batalha não arrastar.
    setTimeout(() => {
      setSpellCast(false);
      // Limpar o feitiço selecionado quando o efeito terminar
      setSelectedSpell(null);
      
      // Check if enemy is defeated - usando o valor calculado, não o estado (que pode não estar atualizado ainda)
      if (newEnemyHealth <= 0) {
        // Victory - cálculo do ouro baseado na saúde e dificuldade do inimigo
        const baseGold = Math.floor(Math.random() * 11) + 20; // 20-30 moedas base
        const healthBonus = Math.floor(enemy.health / 10); // Bônus pela saúde do inimigo
        
        // Bônus extra para chefes
        const bossBonus = enemy.isBoss ? 50 : 0;
        const goldEarned = baseGold + healthBonus + bossBonus;
        
        addGold(goldEarned);
        
        // Mensagens especiais para chefes
        if (enemy.isBoss && enemy.bossId && enemy.locationId) {
          const hasNextRealm = !!getLocationById(enemy.locationId)?.nextScenarioId;
          setBattleLog(prev => [
            ...prev,
            `Você derrotou ${enemy.name}, o chefe deste reino!`,
            `Ganhou ${goldEarned} moedas de ouro!`,
            hasNextRealm
              ? `Um portal mágico foi aberto para o próximo reino!`
              : `Você completou a sua aventura mágica! Parabéns, grande mago!`
          ]);
          
          // Marcar o chefe como derrotado
          defeatBoss(enemy.bossId, enemy.locationId);
        } else {
          // Mensagem normal para inimigos comuns
          setBattleLog(prev => [
            ...prev,
            `Você derrotou ${enemy.name}!`,
            `Ganhou ${goldEarned} moedas de ouro!`
          ]);
        }
        
        playSuccess();
        
        // Atualizar conquistas de batalha
        incrementAchievementProgress('win_5_battles');
        incrementAchievementProgress('win_20_battles');
        
        // Calcular estrelas baseado na saúde restante (sistema infantil simples)
        const stars = playerHealth > 70 ? 3 : playerHealth > 40 ? 2 : 1;
        
        // Mostrar tela de comemoração épica
        setCelebrationData({ gold: goldEarned, stars, isBoss: !!enemy.isBoss });
        setTimeout(() => {
          setShowCelebration(true);
        }, 400);
      } else {
        // Enemy turn
        setPlayerTurn(false);
      }
    }, 1200);
  };
  
  // Handle enemy turn
  useEffect(() => {
    // Não age durante o turno do jogador, nem quando a batalha já acabou
    // (inimigo derrotado OU jogador derrotado). Sem o teste de playerHealth,
    // o efeito reagia à própria queda de vida do jogador e disparava um
    // segundo ataque (flash/dano duplicados) ao perder a batalha.
    if (playerTurn || enemyHealth <= 0 || playerHealth <= 0) return;
    
    // Telegrafa o ataque: um instante antes do golpe o inimigo "arma" o
    // movimento (windup), avisando a criança de que o dano vem aí.
    const windupTimeout = setTimeout(() => {
      setEnemyReaction("windup");
      setEnemyReactionKey((k) => k + 1);
    }, 450);
    
    // Enemy attacks after a delay
    const enemyAttackTimeout = setTimeout(() => {
      // Dano do inimigo escalado pela dificuldade do reino. Antes era fixo, então
      // a Montanha não era mais difícil que a Floresta. Limites suaves garantem que
      // a criança nunca é derrotada de um só golpe (máximo ~38 num crítico).
      const enemyDifficulty = enemy.difficulty ?? 1;
      const baseDamage = enemy.isBoss ? 11 + enemyDifficulty * 2 : 6 + enemyDifficulty * 2;
      const randomFactor = enemy.isBoss ? 6 + enemyDifficulty : 6;
      const damage = Math.floor(baseDamage + Math.random() * randomFactor);
      
      // Determine se é um ataque crítico (25% de chance para chefes, 10% para inimigos normais)
      const isCritical = Math.random() < (enemy.isBoss ? 0.25 : 0.1);
      const damageWithCritical = isCritical ? Math.min(38, Math.floor(damage * 1.25)) : damage;
      
      // Update battle log com mensagens mais dramáticas
      setBattleLog(prev => [
        ...prev,
        `${enemy.name} atacou!`,
        isCritical ? `CRÍTICO! O ataque foi devastador!` : (enemy.isBoss ? `O ataque foi poderoso!` : ``),
        `Você perdeu ${damageWithCritical} de vida!`
      ]);
      
      // Efeito visual e sonoro baseado na intensidade do ataque.
      // Renderizado pelo React via estado — sem manipular o DOM diretamente
      // (evita erros de removeChild quando a batalha termina no meio da animação).
      const { playHit, playSpellSound } = useAudio.getState();

      if (isCritical) {
        setDamageFlash('critical');
        setScreenShake(true);
        setTimeout(() => setScreenShake(false), 800);
        playSpellSound('fire'); // Som mais impactante para dano crítico
      } else if (damageWithCritical > 15 || enemy.isBoss) {
        setDamageFlash('high');
        playHit();
      } else {
        setDamageFlash('normal');
        playHit();
      }
      setTimeout(() => setDamageFlash(null), 800);
      
      // Damage player - armazena o valor atual de saúde para checagem posterior
      const newPlayerHealth = Math.max(0, playerHealth - damageWithCritical);
      setPlayerHealth(newPlayerHealth);
      
      // Recharge some mana - mais mana contra chefes
      rechargeMana(enemy.isBoss ? 20 : 15);
      
      // Check if player is defeated - usando o valor calculado, não o estado (que pode não estar atualizado ainda)
      if (newPlayerHealth <= 0) {
        // Defeat - mensagem mais dramática
        setBattleLog(prev => [
          ...prev,
          'Você foi derrotado em batalha!'
        ]);
        
        // Efeito sonoro de derrota — respeita o mute
        playHit();
        
        // End battle
        setTimeout(() => {
          onBattleEnd(false);
        }, 1200);
      } else {
        // Back to player turn
        setPlayerTurn(true);
      }
    }, 900);
    
    return () => {
      clearTimeout(windupTimeout);
      clearTimeout(enemyAttackTimeout);
    };
  }, [playerTurn, enemyHealth, playerHealth]);
  
  useEffect(() => {
    // Quando o turno do jogador começa, voltar para o menu de feitiços
    if (playerTurn) {
      setShowSpellMenu(true);
    }
  }, [playerTurn]);
  
  // Estado para rastrear o feitiço selecionado por teclado
  const [selectedSpellIndex, setSelectedSpellIndex] = useState<number>(-1);
  
  // Iniciar a música de batalha quando o componente é montado
  useEffect(() => {
    // Parar qualquer música tocando antes de iniciar
    const { battleMusic, backgroundMusic } = useAudio.getState();
    if (battleMusic && !battleMusic.paused) {
      battleMusic.pause();
      battleMusic.currentTime = 0;
    }
    if (backgroundMusic && !backgroundMusic.paused) {
      backgroundMusic.pause();
      backgroundMusic.currentTime = 0;
    }
    
    // Inicia a música de batalha
    playBattleMusic();
    
    // Se a criança reativar o som no meio da luta, retoma a música de
    // batalha (o ExplorationMode só retoma a música de exploração).
    const unsubscribe = useAudio.subscribe((state, prevState) => {
      if (prevState.isMuted && !state.isMuted) {
        playBattleMusic();
      }
    });
    
    // Cleanup: para a música quando o componente é desmontado
    return () => {
      unsubscribe();
      stopBattleMusic();
    };
  }, [playBattleMusic, stopBattleMusic]);

  // Adiciona navegação por teclado para selecionar feitiços
  useEffect(() => {
    // Só ativa a navegação por teclado quando é o turno do jogador e o menu de feitiços está visível
    if (!playerTurn || !showSpellMenu) return;

    // Inicializa o índice de seleção quando o menu aparece
    if (selectedSpellIndex === -1 && availableSpells.length > 0) {
      setSelectedSpellIndex(0);
    }
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Teclas direcionais para navegar entre os feitiços
      if (e.key === 'ArrowRight') {
        // Move para o próximo feitiço à direita
        setSelectedSpellIndex(prev => 
          prev < availableSpells.length - 1 ? prev + 1 : prev
        );
        e.preventDefault();
      }
      else if (e.key === 'ArrowLeft') {
        // Move para o feitiço à esquerda
        setSelectedSpellIndex(prev => prev > 0 ? prev - 1 : prev);
        e.preventDefault();
      }
      else if (e.key === 'Enter' || e.key === ' ') {
        // Seleciona o feitiço atual com Enter ou barra de espaço
        if (selectedSpellIndex >= 0 && selectedSpellIndex < availableSpells.length) {
          const spell = availableSpells[selectedSpellIndex];
          if (mana >= spell.manaCost) {
            handleSelectSpell(spell);
          } else {
            toast.error("Mana insuficiente para este feitiço!");
          }
        }
        e.preventDefault();
      }
      // Teclas numéricas 1, 2, 3, 4 para selecionar feitiços diretamente
      else if (e.key >= '1' && e.key <= '4') {
        const spellIndex = parseInt(e.key) - 1;
        if (spellIndex < availableSpells.length) {
          const spell = availableSpells[spellIndex];
          setSelectedSpellIndex(spellIndex);
          if (mana >= spell.manaCost) {
            handleSelectSpell(spell);
          } else {
            toast.error("Mana insuficiente para este feitiço!");
          }
        }
        e.preventDefault();
      }
      
      // Tecla C para beber uma poção de cura (se o jogador tiver)
      else if (e.key === 'c' || e.key === 'C') {
        drinkHealthPotion();
        e.preventDefault();
      }
      
      // Tecla Escape para fugir (exceto contra chefes)
      else if (e.key === 'Escape' && !enemy.isBoss && !showSpellSequence) {
        onBattleEnd(false);
        e.preventDefault();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playerTurn, showSpellMenu, availableSpells, mana, enemy.isBoss, showSpellSequence, onBattleEnd, handleSelectSpell, selectedSpellIndex, drinkHealthPotion]);
  
  return (
    <div 
      id="battle-screen" 
      className="fixed inset-0 flex flex-col items-center justify-center p-4"
      style={{
        background: '#2e2e2e',
        fontFamily: "'Press Start 2P', cursive",
        imageRendering: 'pixelated',
      }}
    >
      {/* Flash vermelho ao levar dano (substitui manipulação direta do DOM) */}
      {damageFlash && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 999,
            backgroundColor:
              damageFlash === 'critical'
                ? 'rgba(220, 38, 38, 0.4)'
                : damageFlash === 'high'
                  ? 'rgba(220, 38, 38, 0.25)'
                  : 'rgba(220, 38, 38, 0.15)',
            animation: 'fadeOut 0.8s forwards',
          }}
        />
      )}
      <div 
        className={`w-full max-w-3xl flex flex-col ${screenShake ? 'animate-damage-shake' : ''}`}
        style={{
          background: 'white',
          border: '6px solid #6b7280',
          borderRadius: '8px',
          boxShadow: '4px 4px 0px rgba(0,0,0,0.5)',
          maxHeight: 'calc(100vh - 32px)',
          overflowY: 'auto',
        }}
      >
        {/* Battle area — retro Pokémon GBA scene */}
        <div
          className="relative h-80 overflow-hidden"
          style={{
            background: enemy.isBoss
              ? 'linear-gradient(180deg, #4a148c 0%, #7e3aa8 50%, #c97a8e 100%)'
              : 'linear-gradient(180deg, #9bd6f5 0%, #c5e8b8 60%, #7ec850 100%)',
            backgroundImage: enemy.isBoss
              ? undefined
              : 'url(/textures/grass.png)',
            backgroundSize: enemy.isBoss ? 'auto' : '64px 64px',
            backgroundRepeat: enemy.isBoss ? 'no-repeat' : 'repeat',
            backgroundPosition: enemy.isBoss ? 'center' : 'bottom',
            imageRendering: 'pixelated',
          }}
        >
          {/* Sky overlay above grass (only for normal battles) */}
          {!enemy.isBoss && (
            <div
              className="absolute top-0 left-0 right-0 pointer-events-none"
              style={{
                height: '55%',
                background: 'linear-gradient(180deg, #9bd6f5 0%, rgba(155,214,245,0) 100%)',
              }}
            />
          )}

          {/* Pokémon-style battle platforms (ellipses under both fighters) */}
          <div
            className="absolute pointer-events-none"
            style={{
              right: '24px',
              top: '38%',
              width: '180px',
              height: '32px',
              background: enemy.isBoss
                ? 'radial-gradient(ellipse at center, #2a0a3a 0%, transparent 70%)'
                : 'radial-gradient(ellipse at center, #5a8c3a 0%, transparent 70%)',
              borderRadius: '50%',
            }}
          />
          <div
            className="absolute pointer-events-none"
            style={{
              left: '24px',
              bottom: '16px',
              width: '200px',
              height: '36px',
              background: 'radial-gradient(ellipse at center, #5a8c3a 0%, transparent 70%)',
              borderRadius: '50%',
            }}
          />

          {/* Boss arena: pulsing magic circles */}
          {enemy.isBoss && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-96 h-96 border-4 border-purple-400 rounded-full opacity-30 animate-pulse" />
              <div
                className="absolute w-72 h-72 border-4 border-purple-300 rounded-full opacity-20 animate-spin"
                style={{ animationDuration: '12s' }}
              />
              <div
                className="absolute w-48 h-48 border-4 border-pink-300 rounded-full opacity-20 animate-spin"
                style={{ animationDuration: '8s', animationDirection: 'reverse' }}
              />
            </div>
          )}

          {/* Sparkles */}
          <div className="absolute inset-0 overflow-hidden opacity-30 pointer-events-none">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white animate-pulse"
                style={{
                  left: `${(i * 137) % 100}%`,
                  top: `${(i * 73) % 80}%`,
                  animationDelay: `${(i * 0.3) % 3}s`,
                }}
              />
            ))}
          </div>
          {/* Enemy (top-right, raised on platform) */}
          <div
            className="absolute flex flex-col items-center"
            style={{
              right: '36px',
              top: '14%',
              zIndex: 20,
              // Avança em direção ao jogador (canto inferior esquerdo) conforme
              // a criança digita. Transição suave para parecer um avanço calmo.
              transform: `translate(${-enemyApproach}px, ${enemyApproach * 0.55}px)`,
              transition: 'transform 0.45s cubic-bezier(0.25, 0.8, 0.3, 1)',
            }}
          >
            {/* Pokémon-style enemy HP plaque */}
            <div
              style={{
                background: 'white',
                color: 'black',
                border: '4px solid #6b7280',
                borderRadius: '6px',
                padding: '6px 10px',
                fontFamily: "'Press Start 2P', cursive",
                fontSize: '9px',
                boxShadow: '3px 3px 0 rgba(0,0,0,0.5)',
                marginBottom: '8px',
                minWidth: '160px',
              }}
            >
              <div className="flex justify-between items-center" style={{ marginBottom: '4px' }}>
                <span style={{ fontSize: '9px' }}>{enemy.name}</span>
                {enemy.isBoss && (
                  <span
                    style={{
                      background: '#ffd700',
                      color: '#3a1810',
                      padding: '1px 4px',
                      fontSize: '7px',
                      border: '1px solid #6b3410',
                    }}
                  >
                    CHEFE
                  </span>
                )}
              </div>
              <div
                style={{
                  width: '100%',
                  height: '8px',
                  background: '#2a2a2a',
                  border: '2px solid #6b7280',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: `${(enemyHealth / enemy.health) * 100}%`,
                    height: '100%',
                    background:
                      enemyHealth / enemy.health > 0.6
                        ? '#4ade80'
                        : enemyHealth / enemy.health > 0.3
                        ? '#fbbf24'
                        : '#ef4444',
                    transition: 'width 0.5s ease-out',
                  }}
                />
              </div>
              <div style={{ fontSize: '8px', textAlign: 'right', marginTop: '2px' }}>
                {enemyHealth}/{enemy.health}
              </div>
            </div>

            <Enemy
              type={enemy.type}
              name={enemy.name}
              size={enemy.isBoss ? 'medium' : 'small'}
              isDamaged={isEnemyDamaged}
              reactionKey={enemyReactionKey}
              reaction={enemyReaction}
            />
          </div>

          {/* Player (bottom-left, raised on platform) */}
          <div
            className="absolute flex flex-col items-center"
            style={{ left: '36px', bottom: '32px', zIndex: 20 }}
          >
            <AnimalWizard size="medium" showName={true} isCasting={isPlayerCasting} />

            {/* Vida e mana ficam juntas e sempre visíveis durante a batalha. */}
            <div className="mt-2 flex items-start gap-2">
              <div
                style={{
                  background: 'white',
                  color: 'black',
                  border: '4px solid #6b7280',
                  borderRadius: '6px',
                  padding: '7px 8px',
                  fontFamily: "'Press Start 2P', cursive",
                  fontSize: '10px',
                  boxShadow: '3px 3px 0 rgba(0,0,0,0.5)',
                  width: 'clamp(100px, calc((100vw - 108px) / 2), 138px)',
                }}
              >
                <div style={{ marginBottom: '5px' }}>❤️ VIDA</div>
                <div style={{ width: '100%', height: '11px', background: '#2a2a2a', border: '2px solid #6b7280' }}>
                  <div
                    style={{
                      width: `${playerHealth}%`,
                      height: '100%',
                      background: playerHealth > 60 ? '#4ade80' : playerHealth > 30 ? '#fbbf24' : '#ef4444',
                      transition: 'width 0.5s ease-out',
                    }}
                  />
                </div>
                <div style={{ textAlign: 'right', marginTop: '4px' }}>{playerHealth}/100</div>
              </div>
              <div
                style={{
                  background: 'white',
                  color: 'black',
                  border: '4px solid #6b7280',
                  borderRadius: '6px',
                  padding: '7px 8px',
                  fontFamily: "'Press Start 2P', cursive",
                  fontSize: '10px',
                  boxShadow: '3px 3px 0 rgba(0,0,0,0.5)',
                  width: 'clamp(100px, calc((100vw - 108px) / 2), 138px)',
                }}
              >
                <div style={{ marginBottom: '5px' }}>💧 MANA</div>
                <div style={{ width: '100%', height: '11px', background: '#2a2a2a', border: '2px solid #6b7280' }}>
                  <div
                    style={{
                      width: `${maxMana > 0 ? Math.min(100, (mana / maxMana) * 100) : 0}%`,
                      height: '100%',
                      background: '#339af0',
                      transition: 'width 0.5s ease-out',
                    }}
                  />
                </div>
                <div style={{ textAlign: 'right', marginTop: '4px' }}>{mana}/{maxMana}</div>
              </div>
            </div>
          </div>
          
          {/* Spell effects */}
          {spellCast && selectedSpell && (
            <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 999 }}>
              <SpellEffects 
                position={spellPosition}
                spellKeys={[]} 
                spellEffect={selectedSpell.effect}
                spellColor={selectedSpell.color}
              />
            </div>
          )}
          
          {/* Turn indicator — icon-led (pre-literate friendly) */}
          <div
            className="absolute top-2 left-1/2 transform -translate-x-1/2 flex items-center gap-2"
            style={{
              padding: '4px 10px',
              background: playerTurn ? '#4ade80' : '#ef4444',
              border: '3px solid #1a1a1a',
              borderRadius: '4px',
              boxShadow: '2px 2px 0 rgba(0,0,0,0.5)',
              imageRendering: 'pixelated',
            }}
          >
            <span style={{ fontSize: '20px', lineHeight: 1 }} aria-hidden>
              {playerTurn ? '⬇️' : '🤖'}
            </span>
            <span
              style={{
                fontFamily: "'Press Start 2P', cursive",
                fontSize: '9px',
                color: 'black',
              }}
            >
              {playerTurn ? 'SUA VEZ' : 'INIMIGO'}
            </span>
          </div>
          
          {/* Floating Combat Text - RPG style */}
          {floatingDamages.map(damage => (
            <div
              key={damage.id}
              className="absolute pixel-number text-red-600 pointer-events-none"
              style={{
                left: `${damage.x * 100}%`,
                top: `${damage.y * 100}%`,
                animation: 'floatUp 1.5s ease-out forwards',
                textShadow: '2px 2px 0 #000000, -2px -2px 0 #000000, 2px -2px 0 #000000, -2px 2px 0 #000000',
                fontSize: '24px',
                fontWeight: 'bold',
                letterSpacing: '2px',
                zIndex: 999,
                fontVariantNumeric: 'slashed-zero'
              }}
            >
              -{damage.value}
            </div>
          ))}
          
          {/* Spell sequence overlay - mostrado quando o jogador está tentando lançar um feitiço */}
          {showSpellSequence && selectedSpell && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center" style={{ zIndex: 1000 }}>
              <SpellSequence 
                difficulty={selectedSpell.difficulty}
                locationDifficulty={enemy.difficulty}
                onComplete={handleSpellSequenceComplete}
                onKeyInput={handlePlayerKeyInput}
                countAcceptedCharactersForMastery
              />
            </div>
          )}
          
          {/* Victory Celebration */}
          {showCelebration && (
            <VictoryCelebration
              goldEarned={celebrationData.gold}
              isBoss={celebrationData.isBoss}
              stars={celebrationData.stars}
              onContinue={() => {
                setShowCelebration(false);
                onBattleEnd(true);
              }}
            />
          )}
        </div>
        
        {/* Controls area */}
        <div className="bg-white p-4" style={{ borderTop: '4px solid #6b7280', fontFamily: "'Press Start 2P', cursive" }}>
          {/* HUD - Icon only */}
          <div className="flex justify-center gap-8 mb-4">
            <div className="flex items-center gap-2 text-2xl">
              <span>❤️</span>
              <span className="pixel-number text-xl">{playerHealth}</span>
            </div>
            <div className="flex items-center gap-2 text-2xl">
              <span>🪙</span>
              <span className="pixel-number text-xl">{gold}</span>
            </div>
          </div>
          
          {/* Battle log removed - replaced with floating damage numbers */}
          {/* Previous battle log section has been removed for cleaner pixel-art UI */}
          
          {/* Spell menu - Visual-first for pre-literate children */}
          {playerTurn && showSpellMenu && (
            <div className="mb-4">
              <div className="text-3xl text-center mb-4">
                👆
              </div>
              <div className="grid grid-cols-3 gap-3">
                {availableSpells.map((spell, index) => {
                  const canCast = mana >= spell.manaCost;
                  const isSelected = selectedSpellIndex === index;
                  const elementBorder: Record<string, string> = {
                    light: '#f0b400', fire: '#e03131', ice: '#1c7ed6', arcane: '#9c36b5',
                  };
                  return (
                    <button
                      key={spell.id}
                      onClick={() => handleSelectSpell(spell)}
                      disabled={!canCast}
                      tabIndex={-1}
                      style={{
                        background: canCast ? 'white' : '#d0d0d0',
                        border: isSelected ? '4px solid #ffd700' : `4px solid ${elementBorder[spell.id] ?? '#6b7280'}`,
                        borderRadius: '8px',
                        padding: '12px 8px',
                        cursor: canCast ? 'pointer' : 'not-allowed',
                        boxShadow: isSelected 
                          ? '0 0 16px #ffd700, 3px 3px 0 rgba(0,0,0,0.4)' 
                          : '3px 3px 0 rgba(0,0,0,0.4)',
                        opacity: canCast ? 1 : 0.6,
                        transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                        transition: 'all 0.15s',
                        fontFamily: "'Press Start 2P', cursive",
                        imageRendering: 'pixelated',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <div className="text-5xl mb-2" style={{ filter: 'drop-shadow(2px 2px 0 rgba(0,0,0,0.3))' }}>
                        {spellIcons[spell.id]}
                      </div>
                      <div style={{ fontSize: '10px', textAlign: 'center', marginBottom: '6px' }}>
                        {spell.name}
                      </div>
                      {spell.manaCost > 0 ? (
                        <div className="flex items-center gap-1" style={{ fontSize: '11px' }}>
                          💧 <span className="pixel-number">{spell.manaCost}</span>
                        </div>
                      ) : (
                        <div style={{ fontSize: '9px', color: '#2e7d32' }}>Grátis</div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          
          {/* Botão de cura — só aparece quando o jogador tem uma poção de vida */}
          {playerTurn && showSpellMenu && items.some((id) => id in HEALTH_POTIONS) && (
            <div className="mb-2 text-center">
              <button
                onClick={drinkHealthPotion}
                tabIndex={-1}
                style={{
                  background: '#d4edda',
                  border: '4px solid #28a745',
                  borderRadius: '8px',
                  padding: '10px 16px',
                  cursor: 'pointer',
                  fontFamily: "'Press Start 2P', cursive",
                  fontSize: '11px',
                  color: '#155724',
                  boxShadow: '3px 3px 0 rgba(0,0,0,0.3)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span className="text-2xl">🧪</span>
                Curar
                <span className="pixel-number">x{items.filter((id) => id in HEALTH_POTIONS).length}</span>
              </button>
            </div>
          )}

          {/* Flee button - Icon only */}
          <div className="mt-4 text-center">
            {!enemy.isBoss ? (
              <Button
                onClick={() => onBattleEnd(false)}
                className="text-4xl bg-transparent hover:scale-110 transition-transform"
                disabled={showSpellSequence || spellCast || playerHealth <= 0}
                tabIndex={-1}
              >
                👟
              </Button>
            ) : (
              <p className="text-3xl text-center">
                🚫
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BattleScreen;