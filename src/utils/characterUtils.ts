import type { Attribute, Attributes, Character, Stats } from '../types/character';

// Calculate attribute modifier based on Ordem Paranormal rules
export function calculateModifier(value: number): number {
  return Math.floor((value - 10) / 2);
}

// Create default attributes
export function createDefaultAttributes(): Attributes {
  const createAttribute = (name: string, value: number = 10): Attribute => ({
    name,
    value,
    modifier: calculateModifier(value),
  });

  return {
    agility: createAttribute('Agilidade', 10),
    strength: createAttribute('Força', 10),
    intelligence: createAttribute('Intelecto', 10),
    presence: createAttribute('Presença', 10),
    vigor: createAttribute('Vigor', 10),
  };
}

// Calculate max HP based on Vigor and NEX
export function calculateMaxHP(vigor: number, nex: number): number {
  const baseHP = vigor + calculateModifier(vigor);
  const nexBonus = Math.floor(nex / 5);
  return baseHP + nexBonus;
}

// Calculate max Sanity based on Presence
export function calculateMaxSanity(presence: number): number {
  return presence + calculateModifier(presence);
}

// Calculate max PE based on Presence and NEX
export function calculateMaxPE(presence: number, nex: number): number {
  const basePE = presence + calculateModifier(presence);
  const nexBonus = Math.floor(nex / 5);
  return basePE + nexBonus;
}

// Create default stats
export function createDefaultStats(vigor: number, presence: number, nex: number): Stats {
  const maxHP = calculateMaxHP(vigor, nex);
  const maxSanity = calculateMaxSanity(presence);
  const maxPE = calculateMaxPE(presence, nex);

  return {
    currentHP: maxHP,
    maxHP,
    currentSanity: maxSanity,
    maxSanity,
    currentPE: maxPE,
    maxPE,
  };
}

// Update attribute and recalculate modifier
export function updateAttribute(attribute: Attribute, newValue: number): Attribute {
  return {
    ...attribute,
    value: newValue,
    modifier: calculateModifier(newValue),
  };
}

// Default skills based on Ordem Paranormal
export const DEFAULT_SKILLS = [
  { name: 'Acrobacia', attribute: 'agility' as const, trained: false },
  { name: 'Adestramento', attribute: 'presence' as const, trained: false },
  { name: 'Artes', attribute: 'presence' as const, trained: false },
  { name: 'Atletismo', attribute: 'strength' as const, trained: false },
  { name: 'Atualidades', attribute: 'intelligence' as const, trained: false },
  { name: 'Ciências', attribute: 'intelligence' as const, trained: false },
  { name: 'Diplomacia', attribute: 'presence' as const, trained: false },
  { name: 'Enganação', attribute: 'presence' as const, trained: false },
  { name: 'Fortitude', attribute: 'vigor' as const, trained: false },
  { name: 'Furtividade', attribute: 'agility' as const, trained: false },
  { name: 'Iniciativa', attribute: 'agility' as const, trained: false },
  { name: 'Intimidação', attribute: 'presence' as const, trained: false },
  { name: 'Intuição', attribute: 'presence' as const, trained: false },
  { name: 'Investigação', attribute: 'intelligence' as const, trained: false },
  { name: 'Luta', attribute: 'strength' as const, trained: false },
  { name: 'Medicina', attribute: 'intelligence' as const, trained: false },
  { name: 'Ocultismo', attribute: 'intelligence' as const, trained: false },
  { name: 'Percepção', attribute: 'presence' as const, trained: false },
  { name: 'Pilotagem', attribute: 'agility' as const, trained: false },
  { name: 'Pontaria', attribute: 'agility' as const, trained: false },
  { name: 'Profissão', attribute: 'intelligence' as const, trained: false },
  { name: 'Reflexos', attribute: 'agility' as const, trained: false },
  { name: 'Religião', attribute: 'presence' as const, trained: false },
  { name: 'Sobrevivência', attribute: 'intelligence' as const, trained: false },
  { name: 'Táctica', attribute: 'intelligence' as const, trained: false },
  { name: 'Tecnologia', attribute: 'intelligence' as const, trained: false },
  { name: 'Vontade', attribute: 'presence' as const, trained: false },
];

// Create a new character with default values
export function createNewCharacter(id: string, name: string): Character {
  const attributes = createDefaultAttributes();
  const stats = createDefaultStats(attributes.vigor.value, attributes.presence.value, 5);

  return {
    id,
    name,
    class: 'Combatente',
    origin: 'Acadêmico',
    nex: 5,
    attributes,
    stats,
    skills: [...DEFAULT_SKILLS],
    powers: [],
    inventory: [],
    statusEffects: [],
    notes: '',
  };
}
