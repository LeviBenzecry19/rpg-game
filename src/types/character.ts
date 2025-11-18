// Ordem Paranormal RPG Character Types

export interface Attribute {
  name: string;
  value: number;
  modifier: number;
}

export interface Attributes {
  agility: Attribute;
  strength: Attribute;
  intelligence: Attribute;
  presence: Attribute;
  vigor: Attribute;
}

export interface Stats {
  currentHP: number;
  maxHP: number;
  currentSanity: number;
  maxSanity: number;
  currentPE: number;
  maxPE: number;
}

export interface Skill {
  name: string;
  trained: boolean;
  attribute: keyof Attributes;
}

export interface Power {
  id: string;
  name: string;
  circle: number;
  cost: number;
  description: string;
  damage?: string;
  range?: string;
  duration?: string;
}

export interface Item {
  id: string;
  name: string;
  category: 'weapon' | 'armor' | 'consumable' | 'misc';
  quantity: number;
  description?: string;
  damage?: string;
  defense?: number;
}

export interface StatusEffect {
  id: string;
  name: string;
  description: string;
  duration: number; // -1 for permanent
  type: 'buff' | 'debuff' | 'condition';
  appliedBy?: string; // GM or power name
}

export interface Character {
  id: string;
  name: string;
  class: string;
  origin: string;
  nex: number; // Exposure level
  attributes: Attributes;
  stats: Stats;
  skills: Skill[];
  powers: Power[];
  inventory: Item[];
  statusEffects: StatusEffect[];
  notes: string;
}

export interface Session {
  id: string;
  name: string;
  gmId: string;
  players: Character[];
  createdAt: number;
  updatedAt: number;
}
