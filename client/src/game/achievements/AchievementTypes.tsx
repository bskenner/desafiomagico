export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: AchievementCategory;
  requiredCount: number; // Quantidade necessária para desbloquear
  icon: string; // SVG do ícone da conquista
  reward?: {
    gold?: number;
    mana?: number;
    item?: string;
  };
}

export type AchievementCategory = 
  | 'letters' // Conquistas de aprendizado de letras
  | 'numbers' // Conquistas de aprendizado de números
  | 'spells'  // Conquistas de uso de feitiços
  | 'battles' // Conquistas de batalhas
  | 'exploration'; // Conquistas de exploração

export interface StickerData {
  id: string;
  name: string;
  unlocked: boolean;
  image: string; // SVG da figurinha
  achievementId: string; // ID da conquista relacionada
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
  collectedDate?: Date; // Data de quando foi coletada
}

// Ícones para as conquistas
const iconSvgs = {
  alphabet: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect width="40" height="40" rx="8" fill="#E0F2FE"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="24" font-weight="bold" fill="#0369A1">A</text>
  </svg>`,
  
  numbers: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect width="40" height="40" rx="8" fill="#DCFCE7"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="24" font-weight="bold" fill="#166534">3</text>
  </svg>`,
  
  spells: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect width="40" height="40" rx="8" fill="#F3E8FF"/>
    <path d="M20 8C13.373 8 8 13.373 8 20C8 26.627 13.373 32 20 32C26.627 32 32 26.627 32 20C32 13.373 26.627 8 20 8ZM28 22H22V28H18V22H12V18H18V12H22V18H28V22Z" fill="#9333EA"/>
  </svg>`,
  
  battles: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect width="40" height="40" rx="8" fill="#FEE2E2"/>
    <path d="M27 13L13 27M13 13L27 27" stroke="#DC2626" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  
  exploration: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect width="40" height="40" rx="8" fill="#FEF3C7"/>
    <circle cx="20" cy="20" r="8" stroke="#D97706" stroke-width="4"/>
    <path d="M20 10V8M20 32V30M10 20H8M32 20H30M14 14L12 12M26 26L24 24M26 14L24 12M14 26L12 24" stroke="#D97706" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
};

// Lista de conquistas disponíveis
export const achievements: Achievement[] = [
  // Conquistas de Letras (A-Z)
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(letter => ({
    id: `letter_${letter.toLowerCase()}`,
    name: `Mestre do ${letter}`,
    description: `Usou a letra ${letter} em 5 feitiços diferentes`,
    category: 'letters' as const,
    requiredCount: 5,
    icon: iconSvgs.alphabet,
    reward: { gold: 10 }
  })),

  // Conquistas de Números (0-9)
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => ({
    id: `number_${num}`,
    name: `Número ${num}`,
    description: `Usou o número ${num} em 3 feitiços diferentes`,
    category: 'numbers' as const,
    requiredCount: 3,
    icon: iconSvgs.numbers,
    reward: { gold: 5 }
  })),
  
  // Conquistas de Feitiços
  {
    id: 'cast_10_spells',
    name: 'Aprendiz de Feiticeiro',
    description: 'Lançou 10 feitiços com sucesso',
    category: 'spells',
    requiredCount: 10,
    icon: iconSvgs.spells,
    reward: { mana: 20 }
  },
  {
    id: 'cast_3_fire_spells',
    name: 'Mestre do Fogo',
    description: 'Lançou 3 feitiços de fogo diferentes',
    category: 'spells',
    requiredCount: 3,
    icon: iconSvgs.spells,
    reward: { mana: 15 }
  },
  
  // Conquistas de Batalhas
  {
    id: 'win_5_battles',
    name: 'Primeiro Desafio',
    description: 'Venceu 5 batalhas',
    category: 'battles',
    requiredCount: 5,
    icon: iconSvgs.battles,
    reward: { gold: 25 }
  },
  {
    id: 'win_20_battles',
    name: 'Campeão Iniciante',
    description: 'Venceu 20 batalhas',
    category: 'battles',
    requiredCount: 20,
    icon: iconSvgs.battles,
    reward: { gold: 50, mana: 30 }
  },
  
  // Conquistas de Exploração
  {
    id: 'visit_3_locations',
    name: 'Explorador Iniciante',
    description: 'Visitou 3 locais diferentes',
    category: 'exploration',
    requiredCount: 3,
    icon: iconSvgs.exploration,
    reward: { gold: 15 }
  },
  {
    id: 'visit_all_locations',
    name: 'Aventureiro Completo',
    description: 'Visitou todos os locais do mundo',
    category: 'exploration',
    requiredCount: 4, // Assumindo que temos 4 locais no total
    icon: iconSvgs.exploration,
    reward: { gold: 50, mana: 25 }
  }
];

// Figurinhas de cada conquista
export const stickers: StickerData[] = [
  // Figurinhas de Letras (A até Z)
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(letter => ({
    id: `sticker_letter_${letter.toLowerCase()}`,
    name: `Letra ${letter}`,
    unlocked: false,
    image: `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="100" viewBox="0 0 80 100" fill="none">
      <rect width="80" height="100" rx="8" fill="#E0F2FE"/>
      <rect x="5" y="5" width="70" height="90" rx="6" stroke="#0369A1" stroke-width="2"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="48" font-weight="bold" fill="#0369A1">${letter}</text>
    </svg>`,
    achievementId: `letter_${letter.toLowerCase()}`,
    rarity: letter.match(/[AEIOU]/) ? 'uncommon' as const : 'common' as const
  })),
  
  // Figurinhas de Números (0-9)
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => ({
    id: `sticker_number_${num}`,
    name: `Número ${num}`,
    unlocked: false,
    image: `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="100" viewBox="0 0 80 100" fill="none">
      <rect width="80" height="100" rx="8" fill="#DCFCE7"/>
      <rect x="5" y="5" width="70" height="90" rx="6" stroke="#166534" stroke-width="2"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="48" font-weight="bold" fill="#166534">${num}</text>
    </svg>`,
    achievementId: `number_${num}`,
    rarity: 'common' as const
  })),
  
  // Figurinhas especiais de Feitiços
  {
    id: 'sticker_spell_master',
    name: 'Mestre dos Feitiços',
    unlocked: false,
    image: `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="100" viewBox="0 0 80 100" fill="none">
      <rect width="80" height="100" rx="8" fill="#F3E8FF"/>
      <rect x="5" y="5" width="70" height="90" rx="6" stroke="#9333EA" stroke-width="2"/>
      <path d="M40 30C33.373 30 28 35.373 28 42C28 48.627 33.373 54 40 54C46.627 54 52 48.627 52 42C52 35.373 46.627 30 40 30ZM48 44H42V50H38V44H32V40H38V34H42V40H48V44Z" fill="#9333EA"/>
      <text x="50%" y="70" dominant-baseline="middle" text-anchor="middle" font-size="12" font-weight="bold" fill="#9333EA">Mestre dos Feitiços</text>
    </svg>`,
    achievementId: 'cast_10_spells',
    rarity: 'rare' as const
  },
  
  // Figurinhas especiais de Batalha
  {
    id: 'sticker_battle_champion',
    name: 'Campeão de Batalha',
    unlocked: false,
    image: `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="100" viewBox="0 0 80 100" fill="none">
      <rect width="80" height="100" rx="8" fill="#FEE2E2"/>
      <rect x="5" y="5" width="70" height="90" rx="6" stroke="#DC2626" stroke-width="2"/>
      <path d="M40 25L45 35L55 36.5L47.5 44L49 55L40 50L31 55L32.5 44L25 36.5L35 35L40 25Z" fill="#DC2626"/>
      <text x="50%" y="70" dominant-baseline="middle" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">Campeão de Batalha</text>
    </svg>`,
    achievementId: 'win_20_battles',
    rarity: 'legendary' as const
  },
  
  // Figurinhas de Exploração
  {
    id: 'sticker_explorer',
    name: 'Explorador Completo',
    unlocked: false,
    image: `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="100" viewBox="0 0 80 100" fill="none">
      <rect width="80" height="100" rx="8" fill="#FEF3C7"/>
      <rect x="5" y="5" width="70" height="90" rx="6" stroke="#D97706" stroke-width="2"/>
      <circle cx="40" cy="45" r="15" stroke="#D97706" stroke-width="4" fill="none"/>
      <path d="M40 20V25M40 65V70M20 45H15M65 45H60M27 32L23 28M53 62L49 58M53 32L49 28M27 62L23 58" stroke="#D97706" stroke-width="2" stroke-linecap="round"/>
      <text x="50%" y="80" dominant-baseline="middle" text-anchor="middle" font-size="10" font-weight="bold" fill="#D97706">Explorador Completo</text>
    </svg>`,
    achievementId: 'visit_all_locations',
    rarity: 'rare' as const
  }
];

// Função para obter conquista pelo ID
export const getAchievementById = (id: string): Achievement | undefined => {
  return achievements.find(achievement => achievement.id === id);
};

// Função para obter figurinha pelo ID
export const getStickerById = (id: string): StickerData | undefined => {
  return stickers.find(sticker => sticker.id === id);
};

// Função para obter figurinhas por categoria
export const getStickersByCategory = (category: AchievementCategory): StickerData[] => {
  const categoryAchievements = achievements.filter(a => a.category === category);
  const achievementIds = categoryAchievements.map(a => a.id);
  return stickers.filter(s => achievementIds.includes(s.achievementId));
};