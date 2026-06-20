export type Season = 'Foundations' | 'GoldenAge' | 'Sunset';

export type SeasonKey = 'Foundations' | 'GoldenAge' | 'Sunset';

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

// New JSON Data Types loaded from season files
export interface JSONTimelineEvent {
  year: number | string;
  event: string;
  description: string;
  importance?: 'Critical' | 'Major' | 'Medium' | 'Minor';
}

export interface JSONDecisionOption {
  text: string;
  effect: {
    gold?: number;
    army?: number;
    stability?: number;
    prestige?: number;
    territory?: number;
    vezirs?: number;
  };
  outcome: string;
}

export interface JSONDecision {
  id: string;
  title: string;
  year: number;
  description: string;
  options: JSONDecisionOption[];
}

export interface JSONSultan {
  name: string;
  reign: string;
  title: string;
  portrait_description: string;
  traits: string[];
  strengths: string[];
  weaknesses: string[];
  historical_context: string;
}

export interface JSONVezir {
  name: string;
  role: string;
  period: string;
  skills: {
    administration: number;
    military: number;
    diplomacy: number;
  };
  loyalty: number;
  description: string;
  special_ability: string;
}

export interface JSONWarScenario {
  id: string;
  name: string;
  years: string;
  sides: {
    attackers: string;
    defenders: string;
  };
  context: string;
  outcomes: {
    condition: string;
    result: string;
  }[];
}

export interface JSONSeasonContent {
  season_id: string;
  title: string;
  years: string;
  timeline: JSONTimelineEvent[];
  decisions: JSONDecision[];
  sultans: JSONSultan[];
  vezirs: JSONVezir[];
  war_scenarios: JSONWarScenario[];
  flavor_text: {
    general: {
      loading_quotes: string[];
      game_over_text: string;
    };
    [key: string]: any;
  };
}
