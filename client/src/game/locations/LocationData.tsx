// Define locations for the game
export interface GameLocation {
  id: string;
  name: string;
  description: string;
  difficulty: number; // 1-5, representing enemy difficulty
  backgroundId: string; // Used to pick the correct background
  enemyTypes: string[]; // Types of enemies that can appear in this location
  isMainScenario?: boolean; // Se é um cenário principal
  parentScenarioId?: string; // ID do cenário principal (para sub-cenários)
  hasBossFight?: boolean; // Se tem um vilão final para enfrentar
  isBossDefeated?: boolean; // Se o vilão final já foi derrotado
  bossType?: string; // Tipo do vilão final
  bossName?: string; // Nome do vilão final
  nextScenarioId?: string; // ID do próximo cenário principal a ser desbloqueado
  unlockRequirement?: {
    gold?: number;
    level?: number;
    bossDefeated?: string; // ID do vilão que precisa ser derrotado
  };
  exits?: {
    north?: string;
    south?: string;
    east?: string;
    west?: string;
  }; // IDs de localizações conectadas em cada direção
}

// Cenários principais
const mainScenarios: GameLocation[] = [
  {
    id: 'forest_realm',
    name: 'Reino da Floresta',
    description: 'O primeiro reino mágico, onde a natureza e a magia se fundem em harmonia.',
    difficulty: 1,
    backgroundId: 'forest',
    enemyTypes: ['toad', 'fox', 'rabbit'],
    isMainScenario: true
  },
  {
    id: 'castle_realm',
    name: 'Reino do Castelo',
    description: 'Um reino de sabedoria e conhecimento, onde os grandes feiticeiros estudam.',
    difficulty: 2,
    backgroundId: 'castle',
    enemyTypes: ['owl', 'cat', 'rat', 'ghost'],
    isMainScenario: true,
    unlockRequirement: {
      bossDefeated: 'bear' // bossType do chefe da Floresta (forest_deep)
    }
  },
  {
    id: 'city_realm',
    name: 'Reino da Cidade',
    description: 'Um reino vibrante onde magos de todas as espécies se reúnem e partilham conhecimento.',
    difficulty: 3,
    backgroundId: 'city',
    enemyTypes: ['dog', 'peacock', 'lizard'],
    isMainScenario: true,
    unlockRequirement: {
      bossDefeated: 'owl' // bossType do chefe do Castelo
    }
  },
  {
    id: 'mountain_realm',
    name: 'Reino da Montanha',
    description: 'O reino final, onde apenas os mais poderosos bruxos conseguem sobreviver.',
    difficulty: 4,
    backgroundId: 'mountain',
    enemyTypes: ['dragon', 'eagle', 'bear'],
    isMainScenario: true,
    unlockRequirement: {
      bossDefeated: 'dragon' // bossType do chefe da Cidade
    }
  }
];

// Sub-cenários da Floresta
const forestSubScenarios: GameLocation[] = [
  {
    id: 'forest_entrance',
    name: 'Entrada da Floresta',
    description: 'A porta de entrada para o mundo mágico da floresta.',
    difficulty: 1,
    backgroundId: 'forest',
    enemyTypes: ['toad', 'rabbit'],
    parentScenarioId: 'forest_realm',
    exits: {
      north: 'forest_clearing',
      east: 'forest_river'
    }
  },
  {
    id: 'forest_clearing',
    name: 'Clareira da Floresta',
    description: 'Uma clareira iluminada pelo sol, perfeita para praticar feitiços básicos.',
    difficulty: 1,
    backgroundId: 'forest',
    enemyTypes: ['rabbit', 'fox'],
    parentScenarioId: 'forest_realm',
    exits: {
      south: 'forest_entrance',
      east: 'forest_mushroom',
      west: 'forest_old_tree'
    }
  },
  {
    id: 'forest_river',
    name: 'Rio Encantado',
    description: 'Um rio de águas cristalinas que brilham com magia.',
    difficulty: 1,
    backgroundId: 'forest',
    enemyTypes: ['toad', 'fox'],
    parentScenarioId: 'forest_realm',
    exits: {
      west: 'forest_entrance',
      north: 'forest_mushroom'
    }
  },
  {
    id: 'forest_mushroom',
    name: 'Campo de Cogumelos',
    description: 'Cogumelos brilhantes iluminam este lugar repleto de criaturas curiosas.',
    difficulty: 1,
    backgroundId: 'forest',
    enemyTypes: ['toad', 'fox', 'rabbit'],
    parentScenarioId: 'forest_realm',
    exits: {
      west: 'forest_clearing',
      south: 'forest_river',
      east: 'forest_cave'
    }
  },
  {
    id: 'forest_old_tree',
    name: 'Árvore Ancestral',
    description: 'Uma árvore gigante e antiga, cheia de sabedoria e segredos.',
    difficulty: 2,
    backgroundId: 'forest',
    enemyTypes: ['fox', 'owl'],
    parentScenarioId: 'forest_realm',
    exits: {
      east: 'forest_clearing',
      south: 'forest_pond'
    }
  },
  {
    id: 'forest_pond',
    name: 'Lago dos Sussurros',
    description: 'Um lago tranquilo onde os animais mágicos vêm beber água.',
    difficulty: 2,
    backgroundId: 'forest',
    enemyTypes: ['toad', 'fox'],
    parentScenarioId: 'forest_realm',
    exits: {
      north: 'forest_old_tree',
      east: 'forest_deep'
    }
  },
  {
    id: 'forest_cave',
    name: 'Caverna de Cristal',
    description: 'Uma caverna iluminada por cristais mágicos que mudam de cor.',
    difficulty: 2,
    backgroundId: 'forest',
    enemyTypes: ['bat', 'spider', 'snake', 'gem'],
    parentScenarioId: 'forest_realm',
    exits: {
      west: 'forest_mushroom',
      south: 'forest_deep'
    }
  },
  {
    id: 'forest_deep',
    name: 'Coração da Floresta',
    description: 'O centro sagrado da floresta, protegido pelo mais poderoso guardião.',
    difficulty: 3,
    backgroundId: 'forest',
    enemyTypes: ['fox', 'owl', 'bear'],
    parentScenarioId: 'forest_realm',
    hasBossFight: true,
    bossType: 'bear',
    bossName: 'Guardião Ancestral da Floresta',
    exits: {
      north: 'forest_cave',
      west: 'forest_pond'
    },
    nextScenarioId: 'castle_realm'
  }
];

// Sub-cenários do Castelo
const castleSubScenarios: GameLocation[] = [
  {
    id: 'castle_gate',
    name: 'Portão do Castelo',
    description: 'A entrada majestosa do castelo, guardada por estátuas mágicas.',
    difficulty: 2,
    backgroundId: 'castle',
    enemyTypes: ['owl', 'cat', 'book'],
    parentScenarioId: 'castle_realm',
    exits: {
      north: 'castle_courtyard',
      west: 'castle_garden'
    }
  },
  {
    id: 'castle_courtyard',
    name: 'Pátio do Castelo',
    description: 'Um grande pátio onde os aprendizes praticam feitiços básicos.',
    difficulty: 2,
    backgroundId: 'castle',
    enemyTypes: ['owl', 'cat', 'rat', 'ghost'],
    parentScenarioId: 'castle_realm',
    exits: {
      south: 'castle_gate',
      north: 'castle_hall',
      east: 'castle_tower'
    }
  },
  {
    id: 'castle_garden',
    name: 'Jardim Encantado',
    description: 'Um jardim mágico com plantas que reagem à presença de magia.',
    difficulty: 2,
    backgroundId: 'castle',
    enemyTypes: ['rabbit', 'toad', 'lizard'],
    parentScenarioId: 'castle_realm',
    exits: {
      east: 'castle_gate',
      north: 'castle_fountain'
    }
  },
  {
    id: 'castle_fountain',
    name: 'Fonte de Mana',
    description: 'Uma fonte mágica que recupera o mana dos magos que bebem sua água.',
    difficulty: 2,
    backgroundId: 'castle',
    enemyTypes: ['cat', 'rat', 'golem'],
    parentScenarioId: 'castle_realm',
    exits: {
      south: 'castle_garden',
      east: 'castle_hall'
    }
  },
  {
    id: 'castle_hall',
    name: 'Grande Salão',
    description: 'O salão principal do castelo, onde os magos se reúnem para eventos importantes.',
    difficulty: 3,
    backgroundId: 'castle',
    enemyTypes: ['owl', 'cat', 'peacock'],
    parentScenarioId: 'castle_realm',
    exits: {
      south: 'castle_courtyard',
      west: 'castle_fountain',
      north: 'castle_library',
      east: 'castle_classroom'
    }
  },
  {
    id: 'castle_tower',
    name: 'Torre de Observação',
    description: 'Uma torre alta de onde se vê toda a região mágica.',
    difficulty: 3,
    backgroundId: 'castle',
    enemyTypes: ['owl', 'bat'],
    parentScenarioId: 'castle_realm',
    exits: {
      west: 'castle_courtyard',
      north: 'castle_classroom'
    }
  },
  {
    id: 'castle_classroom',
    name: 'Sala de Aula',
    description: 'Onde os jovens magos aprendem feitiços e poções mágicas.',
    difficulty: 3,
    backgroundId: 'castle',
    enemyTypes: ['cat', 'rat', 'owl'],
    parentScenarioId: 'castle_realm',
    exits: {
      west: 'castle_hall',
      south: 'castle_tower',
      north: 'castle_chamber'
    }
  },
  {
    id: 'castle_library',
    name: 'Biblioteca Arcana',
    description: 'Uma vasta biblioteca com livros mágicos flutuantes.',
    difficulty: 3,
    backgroundId: 'castle',
    enemyTypes: ['owl', 'rat'],
    parentScenarioId: 'castle_realm',
    exits: {
      south: 'castle_hall',
      east: 'castle_chamber'
    }
  },
  {
    id: 'castle_chamber',
    name: 'Câmara do Arquimago',
    description: 'O sanctum do poderoso mago que guarda os segredos do castelo.',
    difficulty: 4,
    backgroundId: 'castle',
    enemyTypes: ['owl', 'cat', 'peacock'],
    parentScenarioId: 'castle_realm',
    hasBossFight: true,
    bossType: 'owl',
    bossName: 'Arquimago Estelar',
    exits: {
      west: 'castle_library',
      south: 'castle_classroom'
    },
    nextScenarioId: 'city_realm'
  }
];

// Sub-cenários da Cidade
const citySubScenarios: GameLocation[] = [
  {
    id: 'city_entrance',
    name: 'Portão da Cidade',
    description: 'A entrada principal da cidade mágica, sempre cheia de visitantes.',
    difficulty: 3,
    backgroundId: 'city',
    enemyTypes: ['dog', 'rat'],
    parentScenarioId: 'city_realm',
    exits: {
      north: 'city_market',
      east: 'city_park'
    }
  },
  {
    id: 'city_market',
    name: 'Mercado Mágico',
    description: 'Um mercado vibrante onde se vende todo tipo de item mágico.',
    difficulty: 3,
    backgroundId: 'city',
    enemyTypes: ['dog', 'cat', 'rat'],
    parentScenarioId: 'city_realm',
    exits: {
      south: 'city_entrance',
      east: 'city_square',
      north: 'city_temple'
    }
  },
  {
    id: 'city_park',
    name: 'Parque Encantado',
    description: 'Um belo parque onde os magos descansam e treinam magia recreativa.',
    difficulty: 3,
    backgroundId: 'city',
    enemyTypes: ['peacock', 'rabbit'],
    parentScenarioId: 'city_realm',
    exits: {
      west: 'city_entrance',
      north: 'city_square'
    }
  },
  {
    id: 'city_square',
    name: 'Praça Central',
    description: 'O coração da cidade, onde ocorrem festivais e demonstrações de magia.',
    difficulty: 3,
    backgroundId: 'city',
    enemyTypes: ['dog', 'peacock', 'fox'],
    parentScenarioId: 'city_realm',
    exits: {
      west: 'city_market',
      south: 'city_park',
      north: 'city_academy',
      east: 'city_tower'
    }
  },
  {
    id: 'city_temple',
    name: 'Templo da Sabedoria',
    description: 'Um templo antigo onde os magos meditam e buscam iluminação mágica.',
    difficulty: 3,
    backgroundId: 'city',
    enemyTypes: ['owl', 'peacock'],
    parentScenarioId: 'city_realm',
    exits: {
      south: 'city_market',
      east: 'city_academy'
    }
  },
  {
    id: 'city_academy',
    name: 'Academia de Magia',
    description: 'A prestigiosa academia onde se formam os melhores magos.',
    difficulty: 4,
    backgroundId: 'city',
    enemyTypes: ['dog', 'owl', 'lizard'],
    parentScenarioId: 'city_realm',
    exits: {
      west: 'city_temple',
      south: 'city_square',
      east: 'city_laboratory'
    }
  },
  {
    id: 'city_tower',
    name: 'Torre dos Elementos',
    description: 'Uma torre onde os magos estudam e controlam os elementos básicos.',
    difficulty: 4,
    backgroundId: 'city',
    enemyTypes: ['lizard', 'dragon'],
    parentScenarioId: 'city_realm',
    exits: {
      west: 'city_square',
      north: 'city_laboratory'
    }
  },
  {
    id: 'city_laboratory',
    name: 'Laboratório Arcano',
    description: 'Um laboratório cheio de experimentos mágicos perigosos.',
    difficulty: 4,
    backgroundId: 'city',
    enemyTypes: ['lizard', 'dragon', 'bat'],
    parentScenarioId: 'city_realm',
    hasBossFight: true,
    bossType: 'dragon',
    bossName: 'Draconius o Alquimista Elemental',
    exits: {
      west: 'city_academy',
      south: 'city_tower'
    },
    nextScenarioId: 'mountain_realm'
  }
];

// Sub-cenários da Montanha
const mountainSubScenarios: GameLocation[] = [
  {
    id: 'mountain_base',
    name: 'Base da Montanha',
    description: 'O início da jornada pela montanha mágica de cristal.',
    difficulty: 4,
    backgroundId: 'mountain',
    enemyTypes: ['bear', 'fox', 'eagle'],
    parentScenarioId: 'mountain_realm',
    exits: {
      north: 'mountain_path',
      east: 'mountain_cave'
    }
  },
  {
    id: 'mountain_path',
    name: 'Trilha da Montanha',
    description: 'Um caminho sinuoso que sobe pela montanha.',
    difficulty: 4,
    backgroundId: 'mountain',
    enemyTypes: ['eagle', 'bear'],
    parentScenarioId: 'mountain_realm',
    exits: {
      south: 'mountain_base',
      north: 'mountain_bridge',
      east: 'mountain_forest'
    }
  },
  {
    id: 'mountain_cave',
    name: 'Caverna de Cristal',
    description: 'Uma caverna repleta de cristais mágicos que amplificam feitiços.',
    difficulty: 4,
    backgroundId: 'mountain',
    enemyTypes: ['bat', 'spider', 'dragon'],
    parentScenarioId: 'mountain_realm',
    exits: {
      west: 'mountain_base',
      north: 'mountain_forest'
    }
  },
  {
    id: 'mountain_forest',
    name: 'Floresta Alpina',
    description: 'Uma floresta mágica que cresce nas encostas da montanha.',
    difficulty: 4,
    backgroundId: 'mountain',
    enemyTypes: ['fox', 'bear', 'owl'],
    parentScenarioId: 'mountain_realm',
    exits: {
      west: 'mountain_path',
      south: 'mountain_cave',
      north: 'mountain_lake'
    }
  },
  {
    id: 'mountain_bridge',
    name: 'Ponte Suspensa',
    description: 'Uma ponte mágica que cruza um abismo profundo.',
    difficulty: 5,
    backgroundId: 'mountain',
    enemyTypes: ['eagle', 'dragon'],
    parentScenarioId: 'mountain_realm',
    exits: {
      south: 'mountain_path',
      north: 'mountain_plateau'
    }
  },
  {
    id: 'mountain_lake',
    name: 'Lago do Reflexo',
    description: 'Um lago cujas águas mostram reflexos de outros mundos.',
    difficulty: 5,
    backgroundId: 'mountain',
    enemyTypes: ['toad', 'dragon'],
    parentScenarioId: 'mountain_realm',
    exits: {
      south: 'mountain_forest',
      west: 'mountain_plateau'
    }
  },
  {
    id: 'mountain_plateau',
    name: 'Platô do Vento',
    description: 'Um platô ventoso onde os magos do ar treinam suas habilidades.',
    difficulty: 5,
    backgroundId: 'mountain',
    enemyTypes: ['eagle', 'dragon'],
    parentScenarioId: 'mountain_realm',
    exits: {
      south: 'mountain_bridge',
      east: 'mountain_lake',
      north: 'mountain_peak'
    }
  },
  {
    id: 'mountain_peak',
    name: 'Pico do Cristal',
    description: 'O ponto mais alto da montanha, onde reside o poderoso mago supremo.',
    difficulty: 5,
    backgroundId: 'mountain',
    enemyTypes: ['dragon', 'eagle'],
    parentScenarioId: 'mountain_realm',
    hasBossFight: true,
    bossType: 'dragon',
    bossName: 'Arcanis o Mago Supremo',
    exits: {
      south: 'mountain_plateau'
    }
  }
];

// Combinando todos os cenários
export const gameLocations: GameLocation[] = [
  ...mainScenarios,
  ...forestSubScenarios,
  ...castleSubScenarios,
  ...citySubScenarios,
  ...mountainSubScenarios
];

// Helper function to get location by ID
export const getLocationById = (id: string): GameLocation | undefined => {
  return gameLocations.find(location => location.id === id);
};

// Helper function to get available locations based on player's progress
export const getAvailableLocations = (gold: number, defeatedBosses: string[] = []): GameLocation[] => {
  return gameLocations.filter(location => {
    // Se não tiver requisito, está disponível
    if (!location.unlockRequirement) return true;
    
    // Verificar requisito de ouro
    if (location.unlockRequirement.gold && gold < location.unlockRequirement.gold) return false;
    
    // Verificar requisito de chefe derrotado
    if (location.unlockRequirement.bossDefeated && 
        !defeatedBosses.includes(location.unlockRequirement.bossDefeated)) {
      return false;
    }
    
    return true;
  });
};

// Função para obter locais conectados ao local atual
export const getConnectedLocations = (currentLocationId: string): GameLocation[] => {
  const currentLocation = getLocationById(currentLocationId);
  if (!currentLocation || !currentLocation.exits) return [];
  
  const connectedIds = Object.values(currentLocation.exits).filter(id => id) as string[];
  return connectedIds.map(id => getLocationById(id)).filter(loc => loc) as GameLocation[];
};

// Função para verificar se um local tem um chefe
export const locationHasBoss = (locationId: string): boolean => {
  const location = getLocationById(locationId);
  return !!location?.hasBossFight;
};

// Função para obter o local inicial de um cenário principal
export const getInitialLocationForScenario = (mainScenarioId: string): GameLocation | undefined => {
  // Primeiro local do cenário principal que não tem requisitos especiais
  return gameLocations.find(loc => 
    loc.parentScenarioId === mainScenarioId && 
    (!loc.unlockRequirement || Object.keys(loc.unlockRequirement).length === 0)
  );
};

// Função para obter todos os sub-cenários de um cenário principal
export const getSubLocationsForScenario = (mainScenarioId: string): GameLocation[] => {
  return gameLocations.filter(loc => loc.parentScenarioId === mainScenarioId);
};

// Função para obter todos os cenários principais
export const getMainScenarios = (): GameLocation[] => {
  return gameLocations.filter(loc => loc.isMainScenario);
};

// Função para obter a direção com base nas coordenadas
export const getDirectionFromCoords = (x: number, y: number, mapWidth: number, mapHeight: number): 'north' | 'south' | 'east' | 'west' | null => {
  if (y === 0) return 'north';
  if (y === mapHeight - 1) return 'south';
  if (x === 0) return 'west';
  if (x === mapWidth - 1) return 'east';
  return null;
};