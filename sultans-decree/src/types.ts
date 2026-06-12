export type Season = 'Foundations' | 'GoldenAge' | 'Sunset';

export interface ResourceStats {
  treasury: number; // 0 to 100 or in absolute thousands
  armyStrength: number; // 0 to 100
  publicSupport: number; // 0 to 100
  prestige: number; // 0 to 100
}

export interface Choice {
  id: string;
  text: string;
  consequencesText: string;
  effects: {
    treasury: number;
    armyStrength: number;
    publicSupport: number;
    prestige: number;
    conqueredProvinces?: string[]; // list of province IDs conquered
    lostProvinces?: string[]; // list of province IDs lost
    addFlags?: string[]; // custom event flags unlocked
    removeFlags?: string[];
  };
}

export interface Decision {
  id: string;
  title: string;
  description: string;
  season: Season;
  year: number;
  illustration: string; // keyword for rendering iconic historical SVGs/graphics
  choices: Choice[];
  requiredFlags?: string[];
  forbiddenFlags?: string[];
}

export interface Vezir {
  id: string;
  name: string;
  title: string;
  season: Season;
  admin: number; // 1-10
  military: number; // 1-10
  diplomacy: number; // 1-10
  salary: number; // gold per year
  specialAbility: string;
  description: string;
  portrait: string; // dynamic graphic keyword or emoji/avatar index
}

export interface Province {
  id: string;
  name: string;
  svgPath: string; // SVG path command for rendering
  centerX: number; // for label positioning
  centerY: number;
  baseOwner: 'Ottoman' | 'Neutral' | 'Hostile';
  region: 'Anatolia' | 'Balkans' | 'Arabia' | 'Egypt' | 'North Africa' | 'Europe';
  description: string;
  tradeRoute?: boolean;
}

export interface GameState {
  currentSeason: Season;
  currentYear: number;
  stats: ResourceStats;
  activeVezir: Vezir | null;
  recruitedVezirs: Vezir[];
  conqueredProvinces: string[]; // List of currently held province IDs
  activeDecisionId: string | null;
  historyLog: string[];
  madeDecisions: { decisionId: string; choiceId: string; year: number }[];
  flags: string[];
  gameEnded: boolean;
  gameVictory: boolean;
  endingReason: string;
}
