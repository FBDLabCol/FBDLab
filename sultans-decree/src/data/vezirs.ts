import type { Vezir } from '../types';

export const vezirs: Vezir[] = [
  // --- SEASON 1: FOUNDATIONS (1299 - 1453) ---
  {
    id: 'alaeddin_pasha',
    name: 'Alaeddin Pasha',
    title: 'The Sultan’s Brother',
    season: 'Foundations',
    admin: 9,
    military: 5,
    diplomacy: 6,
    salary: 5,
    specialAbility: 'Dynastic Accord: Reduces upkeep costs of the standing army by 20%.',
    description: 'Osman’s loyal brother. Instead of fighting for the throne, he accepted the role of Grand Vezir and organized the empire’s first laws, coinage, and standing army.',
    portrait: '📜'
  },
  {
    id: 'candarli_halil_elder',
    name: 'Çandarlı Halil Pasha (The Elder)',
    title: 'The Dynastic Scribe',
    season: 'Foundations',
    admin: 7,
    military: 4,
    diplomacy: 9,
    salary: 7,
    specialAbility: 'Scribe’s Registry: Decreases the Treasury penalty of diplomatic agreements by 50%.',
    description: 'Founder of the influential Çandarlı family. A mastermind of bureaucracy, he formalized judicial administration and designed the early Janissary registration system.',
    portrait: '✒️'
  },
  {
    id: 'zaganos_pasha',
    name: 'Zağanos Pasha',
    title: 'The Steel Devshirme',
    season: 'Foundations',
    admin: 4,
    military: 10,
    diplomacy: 4,
    salary: 10,
    specialAbility: 'Janissary Fury: Increases Army Strength by +20% during sieges, but increases treasury drain.',
    description: 'An iron-willed general of Christian origin. Loyal mentor to Mehmed II, he aggressively championed the conquest of Constantinople and the expansion of maritime power.',
    portrait: '⚔️'
  },

  // --- SEASON 2: GOLDEN AGE (1453 - 1683) ---
  {
    id: 'pargali_ibrahim',
    name: 'Pargalı Ibrahim Pasha',
    title: 'The Magnificent Favorite',
    season: 'GoldenAge',
    admin: 8,
    military: 8,
    diplomacy: 10,
    salary: 15,
    specialAbility: 'Grand Embassy: Secures foreign alliances for 30% cheaper and boosts Prestige by +15.',
    description: 'Enslaved boy from Parga who rose to become Suleiman the Magnificent’s closest companion and brother-in-law. A multilingual diplomat and strategist who rivaled European kings in wealth and patronized the arts.',
    portrait: '🎨'
  },
  {
    id: 'sokollu_mehmed',
    name: 'Sokollu Mehmed Pasha',
    title: 'The Anchor of State',
    season: 'GoldenAge',
    admin: 10,
    military: 7,
    diplomacy: 8,
    salary: 12,
    specialAbility: 'Grand Vizierate Legacy: Stabilizes Public Support at a minimum of 40% regardless of losses.',
    description: 'A towering statesman from Bosnia. Served as Grand Vezir under three Sultans, effectively running the entire empire during their later, secluded years. Orchestrated massive canal projects and secured trade.',
    portrait: '🏛️'
  },
  {
    id: 'koprulu_mehmed',
    name: 'Köprülü Mehmed Pasha',
    title: 'The Iron Reformer',
    season: 'GoldenAge',
    admin: 9,
    military: 8,
    diplomacy: 3,
    salary: 8,
    specialAbility: 'Purge of Corruption: Boosts Treasury by +25 instantly but causes a temporary -10 Public Support drop.',
    description: 'Appointed in his late 70s during a period of deep decay. He demanded absolute authority from the Queen Regent and mercilessly purged corrupt officials, ending rebellions and restoring imperial prestige.',
    portrait: '⚖️'
  },

  // --- SEASON 3: SUNSET (1683 - 1922) ---
  {
    id: 'alemdar_mustafa',
    name: 'Alemdar Mustafa Pasha',
    title: 'The Coup Maker',
    season: 'Sunset',
    admin: 5,
    military: 9,
    diplomacy: 4,
    salary: 10,
    specialAbility: 'Sekban Discipline: Instantly restores +25 Army Strength, ignoring conservative janissary bans.',
    description: 'A powerful local warlord (Ayan) who marched on Istanbul with his private army to rescue the reformist Sultan Selim III. He forced the court to accept military modernization.',
    portrait: '🔫'
  },
  {
    id: 'mustafa_resid',
    name: 'Mustafa Reşid Pasha',
    title: 'The Architect of Tanzimat',
    season: 'Sunset',
    admin: 9,
    military: 2,
    diplomacy: 10,
    salary: 12,
    specialAbility: 'European Guarantees: Prevents territory loss in defeats if diplomatic ties are maintained with England or France.',
    description: 'A brilliant reformist diplomat. He drafted the historic Tanzimat Edict, guaranteeing civil rights for all Ottoman subjects and seeking Western alliances to protect the sick man of Europe.',
    portrait: '🖋️'
  },
  {
    id: 'midhat_pasha',
    name: 'Midhat Pasha',
    title: 'The Father of the Constitution',
    season: 'Sunset',
    admin: 10,
    military: 3,
    diplomacy: 7,
    salary: 14,
    specialAbility: 'Constitutional Charter: Increases Public Support by +30 and unlocks democratic event chains.',
    description: 'The progressive mastermind who drafted the first-ever Ottoman Constitution of 1876. He established schools, agricultural credit cooperatives, and fought for parliamentary oversight.',
    portrait: '📜'
  }
];
