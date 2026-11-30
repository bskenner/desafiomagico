// Spell catalog data and helpers used by the live battle system (BattleScreen
// and SpellEffects). The old visual spell-book UI was removed together with the
// legacy GameCanvas/GameUI screens.

export interface Spell {
  id: string;
  name: string;
  keys: string[];
  manaCost: number;
  description: string;
  effect: string;
  color: string;
  power?: number; // Poder do feitiço baseado na quantidade de caracteres
}

// Helper function to calculate spell power based on key complexity
const calculateSpellPower = (keys: string[]): number => {
  // Count both letters and digits
  const letterCount = keys.filter(k => /^key[A-Z]$/i.test(k)).length;
  const digitCount = keys.filter(k => /^key\d$/i.test(k)).length;
  
  // Higher power for spells with numbers
  const basePower = keys.length * 5;
  const digitBonus = digitCount * 3;
  
  return basePower + digitBonus;
};

// Define all spells in the game
export const allSpells: Spell[] = [
  // Nível 1 - Feitiços Básicos (2 caracteres, apenas letras)
  {
    id: "light",
    name: "Luz",
    keys: ["keyL", "keyU"],
    manaCost: 10,
    description: "Cria uma luz mágica que ilumina lugares escuros.",
    effect: "light",
    color: "yellow",
    power: calculateSpellPower(["keyL", "keyU"])
  },
  {
    id: "water",
    name: "Água",
    keys: ["keyA", "keyG"],
    manaCost: 15,
    description: "Conjura um jato de água limpa.",
    effect: "water",
    color: "blue",
    power: calculateSpellPower(["keyA", "keyG"])
  },
  {
    id: "fire",
    name: "Fogo",
    keys: ["keyF", "keyO"],
    manaCost: 20,
    description: "Cria uma pequena chama controlada.",
    effect: "fire",
    color: "red",
    power: calculateSpellPower(["keyF", "keyO"])
  },
  {
    id: "wind",
    name: "Vento",
    keys: ["keyV", "keyE"],
    manaCost: 15,
    description: "Invoca uma brisa suave ou rajada forte.",
    effect: "wind",
    color: "teal",
    power: calculateSpellPower(["keyV", "keyE"])
  },
  
  // Nível 2 - Feitiços Intermediários (3 caracteres, letras e um número)
  {
    id: "growth",
    name: "Crescimento",
    keys: ["keyC", "keyR", "key1"],
    manaCost: 25,
    description: "Faz as plantas crescerem mais rápido e saudáveis.",
    effect: "growth",
    color: "green",
    power: calculateSpellPower(["keyC", "keyR", "key1"])
  },
  {
    id: "shield",
    name: "Escudo",
    keys: ["keyE", "keyS", "key2"],
    manaCost: 30,
    description: "Cria uma barreira mágica protetora.",
    effect: "shield",
    color: "indigo",
    power: calculateSpellPower(["keyE", "keyS", "key2"])
  },
  {
    id: "heal",
    name: "Cura",
    keys: ["keyC", "keyU", "key3"],
    manaCost: 35,
    description: "Cura ferimentos leves e proporciona conforto.",
    effect: "heal",
    color: "pink",
    power: calculateSpellPower(["keyC", "keyU", "key3"])
  },
  {
    id: "levitate",
    name: "Levitação",
    keys: ["keyL", "keyE", "key4"],
    manaCost: 30,
    description: "Faz objetos flutuarem no ar.",
    effect: "levitate",
    color: "cyan",
    power: calculateSpellPower(["keyL", "keyE", "key4"])
  },
  
  // Nível 3 - Feitiços Avançados (4+ caracteres, com múltiplos números)
  {
    id: "rainbow",
    name: "Arco-íris",
    keys: ["keyA", "keyR", "keyC", "key5"],
    manaCost: 45,
    description: "Cria um lindo arco-íris no céu.",
    effect: "rainbow",
    color: "purple",
    power: calculateSpellPower(["keyA", "keyR", "keyC", "key5"])
  },
  {
    id: "thunder",
    name: "Trovão",
    keys: ["keyT", "keyR", "keyO", "key6", "key7"],
    manaCost: 50,
    description: "Invoca um poderoso trovão do céu.",
    effect: "thunder",
    color: "blue",
    power: calculateSpellPower(["keyT", "keyR", "keyO", "key6", "key7"])
  },
  {
    id: "ice",
    name: "Gelo",
    keys: ["keyG", "keyE", "keyL", "key8", "key9"],
    manaCost: 55,
    description: "Congela o que tocar com poder mágico.",
    effect: "ice",
    color: "blue",
    power: calculateSpellPower(["keyG", "keyE", "keyL", "key8", "key9"])
  },
  {
    id: "earthquake",
    name: "Terremoto",
    keys: ["keyT", "keyE", "keyR", "keyR", "keyA", "key0", "key1", "key2"],
    manaCost: 70,
    description: "Causa um forte tremor que desequilibra os inimigos.",
    effect: "earth",
    color: "brown",
    power: calculateSpellPower(["keyT", "keyE", "keyR", "keyR", "keyA", "key0", "key1", "key2"])
  },
];

// Function to check if a set of keys activates a spell
export const getActiveSpell = (keys: string[]): Spell | null => {
  if (keys.length === 0) return null;
  
  // Check each spell to see if it matches the keys
  for (const spell of allSpells) {
    // Check if the keys match a spell's required key sequence
    const matches = spell.keys.every((spellKey, index) => {
      return index < keys.length && keys[keys.length - spell.keys.length + index] === spellKey;
    });
    
    if (matches && keys.length >= spell.keys.length) {
      return spell;
    }
  }
  
  return null;
};

// Helper to get the spell power (adding any additional modifiers)
export const getSpellPower = (spell: Spell): number => {
  return spell.power || 10; // Default to 10 if no power is defined
};
