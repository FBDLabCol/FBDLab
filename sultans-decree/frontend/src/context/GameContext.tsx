import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { JSONSeasonContent, JSONDecision, JSONVezir, JSONSultan } from '../types';

export type SeasonKey = 'Foundations' | 'GoldenAge' | 'Sunset';

export interface GameStats {
  gold: number;       // 0 to 100
  army: number;       // 0 to 100
  stability: number;  // 0 to 100
  prestige: number;   // 0 to 100
  territory: number;  // 0 to 100
}

export interface GameContextType {
  currentSeason: SeasonKey;
  seasonData: JSONSeasonContent | null;
  loading: boolean;
  currentYear: number;
  stats: GameStats;
  activeDecisionIndex: number;
  currentDecision: JSONDecision | null;
  activeVezir: JSONVezir | null;
  recruitedVezirs: JSONVezir[];
  conqueredProvinces: string[];
  historyLog: string[];
  madeDecisions: { decisionId: string; optionText: string; year: number }[];
  flags: string[];
  gameEnded: boolean;
  gameVictory: boolean;
  endingReason: string;
  selectedTitle: string;
  setSelectedTitle: (title: string) => void;
  startNewGame: (season: SeasonKey) => Promise<void>;
  makeChoice: (choiceText: string, effect: any, outcome: string) => void;
  appointVezir: (vezir: JSONVezir) => void;
  dismissVezir: () => void;
  triggerNextDecision: () => void;
  currentSultan: JSONSultan | null;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const SEASON_FILES: Record<SeasonKey, string> = {
  Foundations: '/content/season1_foundations.json',
  GoldenAge: '/content/season2_golden_age.json',
  Sunset: '/content/season3_sunset.json',
};

// Initial state helpers based on season
const getStartingStats = (season: SeasonKey): GameStats => {
  switch (season) {
    case 'Foundations':
      return { gold: 50, army: 40, stability: 55, prestige: 40, territory: 10 };
    case 'GoldenAge':
      return { gold: 60, army: 65, stability: 50, prestige: 60, territory: 40 };
    case 'Sunset':
      return { gold: 40, army: 45, stability: 40, prestige: 45, territory: 60 };
  }
};

const getStartingProvinces = (season: SeasonKey): string[] => {
  switch (season) {
    case 'Foundations':
      return ['anatolia', 'thrace'];
    case 'GoldenAge':
      return ['anatolia', 'thrace', 'constantinople', 'greece'];
    case 'Sunset':
      return ['anatolia', 'thrace', 'constantinople', 'greece', 'belgrade', 'hungary', 'crimea', 'syria'];
  }
};

const getStartingYear = (season: SeasonKey): number => {
  switch (season) {
    case 'Foundations': return 1299;
    case 'GoldenAge': return 1453;
    case 'Sunset': return 1683;
  }
};

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [currentSeason, setCurrentSeason] = useState<SeasonKey>('Foundations');
  const [seasonData, setSeasonData] = useState<JSONSeasonContent | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [currentYear, setCurrentYear] = useState<number>(1299);
  const [stats, setStats] = useState<GameStats>({ gold: 50, army: 40, stability: 55, prestige: 40, territory: 10 });
  const [activeDecisionIndex, setActiveDecisionIndex] = useState<number>(0);
  const [activeVezir, setActiveVezir] = useState<JSONVezir | null>(null);
  const [recruitedVezirs, setRecruitedVezirs] = useState<JSONVezir[]>([]);
  const [conqueredProvinces, setConqueredProvinces] = useState<string[]>(['anatolia', 'thrace']);
  const [historyLog, setHistoryLog] = useState<string[]>([]);
  const [madeDecisions, setMadeDecisions] = useState<{ decisionId: string; optionText: string; year: number }[]>([]);
  const [flags, setFlags] = useState<string[]>([]);
  const [gameEnded, setGameEnded] = useState<boolean>(false);
  const [gameVictory, setGameVictory] = useState<boolean>(false);
  const [endingReason, setEndingReason] = useState<string>('');
  const [selectedTitle, setSelectedTitle] = useState<string>('the Padishah');

  // Load the first season's data on initial mount to be safe, but HomeScreen will override it
  useEffect(() => {
    startNewGame('Foundations');
  }, []);

  const startNewGame = async (season: SeasonKey) => {
    setLoading(true);
    try {
      const response = await fetch(SEASON_FILES[season]);
      if (!response.ok) {
        throw new Error(`Failed to fetch season data from ${SEASON_FILES[season]}`);
      }
      const data: JSONSeasonContent = await response.json();
      setSeasonData(data);
      setCurrentSeason(season);
      setCurrentYear(getStartingYear(season));
      setStats(getStartingStats(season));
      setActiveDecisionIndex(0);
      setActiveVezir(null);
      setRecruitedVezirs([]);
      setConqueredProvinces(getStartingProvinces(season));
      setMadeDecisions([]);
      setFlags([]);
      setGameEnded(false);
      setGameVictory(false);
      setEndingReason('');
      setSelectedTitle(season === 'Foundations' ? 'Gazi' : season === 'GoldenAge' ? 'Sultan' : 'Caliph');

      const bannerText = `AH ${getStartingYear(season)}: Ascended the Sublime Throne for ${data.title} (${data.years}). The state stands proud.`;
      setHistoryLog([bannerText]);
    } catch (error) {
      console.error('Error loading game season:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkLossConditions = (newStats: GameStats) => {
    if (newStats.gold <= 0) {
      return { lost: true, reason: 'Treasury Bankruptcy! Your empire ran out of gold coins to pay your soldiers and officials. Your lenders and Janissaries revolt, quietly deposing you.' };
    }
    if (newStats.army <= 0) {
      return { lost: true, reason: 'Military Collapse! Your standing army has been shattered. Hostile powers seize the moment and launch a grand crusade, partitioning the empire.' };
    }
    if (newStats.stability <= 0) {
      return { lost: true, reason: 'Popular Rebellion! Widespread civil wars and provincial riots break out. Angry peasants and rebel leaders storm the palace gates and depose you.' };
    }
    if (newStats.prestige <= 0) {
      return { lost: true, reason: 'Dynastic Coup! Your utter lack of authority has made you a laughingstock. The Pashas and religious scholars (Ulema) declare you unfit to rule.' };
    }
    return { lost: false, reason: '' };
  };

  const makeChoice = (choiceText: string, effect: any, outcome: string) => {
    if (!seasonData) return;

    // Apply resource stat changes
    setStats((prev) => {
      let dtGold = effect.gold || 0;
      let dtArmy = effect.army || 0;
      let dtStability = effect.stability || 0;
      let dtPrestige = effect.prestige || 0;
      let dtTerritory = effect.territory || 0;

      // Adjust using active Grand Vezir skills (0 to 10 scale)
      if (activeVezir) {
        if (dtGold > 0) dtGold = Math.round(dtGold * (1 + activeVezir.skills.administration * 0.05));
        if (dtGold < 0) dtGold = Math.round(dtGold * (1 - activeVezir.skills.administration * 0.03));
        if (dtArmy > 0) dtArmy = Math.round(dtArmy * (1 + activeVezir.skills.military * 0.05));
        if (dtPrestige > 0) dtPrestige = Math.round(dtPrestige * (1 + activeVezir.skills.diplomacy * 0.05));
      }

      const nextStats = {
        gold: Math.max(0, prev.gold + dtGold),
        army: Math.max(0, Math.min(100, prev.army + dtArmy)),
        stability: Math.max(0, Math.min(100, prev.stability + dtStability)),
        prestige: Math.max(0, Math.min(100, prev.prestige + dtPrestige)),
        territory: Math.max(0, Math.min(100, prev.territory + dtTerritory)),
      };

      const loss = checkLossConditions(nextStats);
      if (loss.lost) {
        setGameEnded(true);
        setEndingReason(loss.reason);
        setHistoryLog((prevLog) => [`AH ${currentYear}: DEPOSED! ${loss.reason}`, ...prevLog]);
      }

      return nextStats;
    });

    // Update active flags
    let newFlags = [...flags];
    if (effect.territory && effect.territory > 0) {
      // simulate conquering a region based on active decision
      const currentDec = seasonData.decisions[activeDecisionIndex];
      if (currentDec.id === 's1_d1' && choiceText.includes('Holy War')) {
        newFlags.push('ghazi_way');
      } else if (currentDec.id === 's1_d1') {
        newFlags.push('state_way');
      } else if (currentDec.id === 's1_d8') {
        newFlags.push('belgrade_secured');
      } else if (choiceText.includes('Constantinople')) {
        newFlags.push('conquered_constantinople');
        setConqueredProvinces((prev) => [...prev, 'constantinople']);
      } else if (choiceText.includes('Vienna')) {
        newFlags.push('conquered_vienna');
        setConqueredProvinces((prev) => [...prev, 'vienna']);
      } else if (choiceText.includes('Egypt') || choiceText.includes('Syria')) {
        newFlags.push('caliph_title');
      } else if (choiceText.includes('constitution') || choiceText.includes('Parliament')) {
        newFlags.push('constitutional_era');
      }
    }

    if (effect.vezirs && effect.vezirs < 0) {
      setActiveVezir(null);
    }

    setFlags(newFlags);

    // Record decision in history log
    const decision = seasonData.decisions[activeDecisionIndex];
    setMadeDecisions((prev) => [
      ...prev,
      { decisionId: decision.id, optionText: choiceText, year: currentYear },
    ]);

    const logMessage = `AH ${currentYear}: Decided "${choiceText}" on [${decision.title}]. Outcome: ${outcome}`;
    setHistoryLog((prev) => [logMessage, ...prev]);

    // Go to next decision index
    const nextIndex = activeDecisionIndex + 1;
    if (nextIndex < seasonData.decisions.length) {
      setActiveDecisionIndex(nextIndex);
      setCurrentYear(seasonData.decisions[nextIndex].year);
    } else {
      // Season victory!
      setGameEnded(true);
      setGameVictory(true);
      setEndingReason(`Season Victory! Scribes of the High Divan record your glorious reign. You successfully steered the empire across this era.`);
      setHistoryLog((prev) => [`AH ${currentYear}: Errant Campaign completes with glorious victory!`, ...prev]);
    }
  };

  const appointVezir = (vezir: JSONVezir) => {
    // Pay salary as a gold cost
    setStats((prev) => ({
      ...prev,
      gold: Math.max(0, prev.gold - (activeVezir ? 10 : 15)), // simple recruitment overhead
    }));
    setActiveVezir(vezir);
    setRecruitedVezirs((prev) => {
      if (prev.some((v) => v.name === vezir.name)) return prev;
      return [...prev, vezir];
    });
    setHistoryLog((prev) => [`AH ${currentYear}: Appointed Grand Vezir ${vezir.name} (${vezir.role}) to lead the High Divan.`, ...prev]);
  };

  const dismissVezir = () => {
    if (!activeVezir) return;
    setHistoryLog((prev) => [`AH ${currentYear}: Dismissed Grand Vezir ${activeVezir.name}. Administrative turmoil follows.`, ...prev]);
    setActiveVezir(null);
  };

  const triggerNextDecision = () => {
    // Standard manual advance if needed
  };

  // Compute current Sultan based on Year
  const currentSultan = (() => {
    if (!seasonData) return null;
    // Find the sultan whose reign covers currentYear
    const found = seasonData.sultans.find((s) => {
      const [start, end] = s.reign.split('–').map((y: string) => parseInt(y.trim()));
      return currentYear >= start && currentYear <= (end || 9999);
    });
    return found || seasonData.sultans[0] || null;
  })();

  const currentDecision = seasonData && activeDecisionIndex < seasonData.decisions.length
    ? seasonData.decisions[activeDecisionIndex]
    : null;

  return (
    <GameContext.Provider
      value={{
        currentSeason,
        seasonData,
        loading,
        currentYear,
        stats,
        activeDecisionIndex,
        currentDecision,
        activeVezir,
        recruitedVezirs,
        conqueredProvinces,
        historyLog,
        madeDecisions,
        flags,
        gameEnded,
        gameVictory,
        endingReason,
        selectedTitle,
        setSelectedTitle,
        startNewGame,
        makeChoice,
        appointVezir,
        dismissVezir,
        triggerNextDecision,
        currentSultan,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
