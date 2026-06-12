import { useState, useEffect } from 'react';
import type { GameState, Season, ResourceStats, Choice, Vezir } from './types';
import { InteractiveMap } from './components/InteractiveMap';
import { SultanProfile } from './components/SultanProfile';
import { VezirScreen } from './components/VezirScreen';
import { DecisionCard } from './components/DecisionCard';
import { ShareCard } from './components/ShareCard';
import { decisions } from './data/decisions';
import {
  Coins,
  Shield,
  Heart,
  Award,
  Calendar,
  Compass,
  Users,
  Scroll,
  Crown,
  Volume2,
  VolumeX,
  BookOpen,
  ArrowRight,
  Sparkles,
  RotateCcw
} from 'lucide-react';

const INITIAL_STATS: ResourceStats = {
  treasury: 50,
  armyStrength: 45,
  publicSupport: 55,
  prestige: 40,
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    currentSeason: 'Foundations',
    currentYear: 1299,
    stats: { ...INITIAL_STATS },
    activeVezir: null,
    recruitedVezirs: [],
    conqueredProvinces: ['thrace'], // starts in Thrace
    activeDecisionId: 'osmans_dream', // starts with Osman's Dream
    historyLog: ['AH 1299: Osman’s Heir ascends the throne. The small beylik stands proud.'],
    madeDecisions: [],
    flags: [],
    gameEnded: false,
    gameVictory: false,
    endingReason: '',
  });

  const [activeTab, setActiveTab] = useState<'decisions' | 'map' | 'court' | 'palace'>('decisions');
  const [selectedTitle, setSelectedTitle] = useState<string>('the Padishah');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  
  // Transition overlay state
  const [transitioningSeason, setTransitioningSeason] = useState<Season | null>(null);
  
  // Consequence popup state
  const [pendingChoice, setPendingChoice] = useState<Choice | null>(null);

  // Initialize with Alaeddin Pasha as available candidate
  useEffect(() => {
    // Optionally pre-recruit or pre-appoint a Vezir if desired, but starting without one is fine!
  }, []);

  // Check state limits and trigger loss
  const checkLossConditions = (stats: ResourceStats) => {
    if (stats.treasury <= 0) {
      return { lost: true, reason: 'Treasury Bankruptcy! Your empire ran out of gold coins to pay the Janissaries and court. Scribes record a sudden bank collapse, triggering a general default. You are quietly deposed by lenders.' };
    }
    if (stats.armyStrength <= 0) {
      return { lost: true, reason: 'Military Collapse! Your standing army has been decimated. Bordering kingdoms and European crusaders took advantage of your weakness, launching a combined invasion that partitioned your realm.' };
    }
    if (stats.publicSupport <= 0) {
      return { lost: true, reason: 'Popular Rebellion! Massive riots erupted in Istanbul and the provinces. Celali rebels and peasants storm the Topkapı Palace gates, ending your lineage and establishing a new order.' };
    }
    if (stats.prestige <= 0) {
      return { lost: true, reason: 'Dynastic Coup! Your lack of prestige and authority made you a laughing stock among foreign courts. A coalition of corrupt Pashas and Janissary commanders depose you in favor of your cousin.' };
    }
    return { lost: false, reason: '' };
  };

  // Appoint a new Grand Vezir
  const handleAppointVezir = (vezir: Vezir) => {
    // Pay recruitment salary first
    if (gameState.stats.treasury < vezir.salary) return;

    setGameState((prev) => {
      const updatedStats = {
        ...prev.stats,
        treasury: prev.stats.treasury - vezir.salary,
      };

      // Apply initial recruitment log
      const logEntry = `AH ${prev.currentYear}: Appointed ${vezir.name} (${vezir.title}) as Grand Vezir.`;

      return {
        ...prev,
        stats: updatedStats,
        activeVezir: vezir,
        recruitedVezirs: [...prev.recruitedVezirs, vezir],
        historyLog: [logEntry, ...prev.historyLog],
      };
    });
  };

  // Dismiss current Grand Vezir
  const handleDismissVezir = () => {
    if (!gameState.activeVezir) return;
    
    setGameState((prev) => {
      const logEntry = `AH ${prev.currentYear}: Dismissed Grand Vezir ${prev.activeVezir?.name}. Administrative chaos ensues.`;
      return {
        ...prev,
        activeVezir: null,
        historyLog: [logEntry, ...prev.historyLog],
      };
    });
  };

  // Triggered when clicking a choice button
  const handleSelectChoice = (choice: Choice) => {
    setPendingChoice(choice);
  };

  // Executes the state transition after reading the consequence
  const handleExecuteDecree = () => {
    if (!pendingChoice) return;

    const choice = pendingChoice;
    setPendingChoice(null);

    setGameState((prev) => {
      // 1. Calculate base effects
      let dtTreasury = choice.effects.treasury;
      let dtArmy = choice.effects.armyStrength;
      let dtSupport = choice.effects.publicSupport;
      let dtPrestige = choice.effects.prestige;

      // 2. Modify effects based on active Vezir's specialty!
      if (prev.activeVezir) {
        // e.g., if army strength is boosted, military Grand Vezir amplifies the benefit
        if (dtArmy > 0) dtArmy = Math.round(dtArmy * (1 + prev.activeVezir.military * 0.05));
        // administrative Vezir saves treasury or increases gains
        if (dtTreasury > 0) dtTreasury = Math.round(dtTreasury * (1 + prev.activeVezir.admin * 0.05));
        if (dtTreasury < 0) dtTreasury = Math.round(dtTreasury * (1 - prev.activeVezir.admin * 0.03));
        // diplomatic Vezir amplifies prestige
        if (dtPrestige > 0) dtPrestige = Math.round(dtPrestige * (1 + prev.activeVezir.diplomacy * 0.05));
      }

      const nextStats: ResourceStats = {
        treasury: Math.max(0, Math.min(100, prev.stats.treasury + dtTreasury)),
        armyStrength: Math.max(0, Math.min(100, prev.stats.armyStrength + dtArmy)),
        publicSupport: Math.max(0, Math.min(100, prev.stats.publicSupport + dtSupport)),
        prestige: Math.max(0, Math.min(100, prev.stats.prestige + dtPrestige)),
      };

      // 3. Handle Provinces conquest/loss
      let nextProvinces = [...prev.conqueredProvinces];
      if (choice.effects.conqueredProvinces) {
        choice.effects.conqueredProvinces.forEach((pId) => {
          if (!nextProvinces.includes(pId)) nextProvinces.push(pId);
        });
      }
      if (choice.effects.lostProvinces) {
        nextProvinces = nextProvinces.filter((pId) => !choice.effects.lostProvinces?.includes(pId));
      }

      // 4. Handle Flags
      let nextFlags = [...prev.flags];
      if (choice.effects.addFlags) {
        choice.effects.addFlags.forEach((f) => {
          if (!nextFlags.includes(f)) nextFlags.push(f);
        });
      }
      if (choice.effects.removeFlags) {
        nextFlags = nextFlags.filter((f) => !choice.effects.removeFlags?.includes(f));
      }

      // 5. Check game over conditions
      const lossCheck = checkLossConditions(nextStats);
      if (lossCheck.lost) {
        return {
          ...prev,
          stats: nextStats,
          conqueredProvinces: nextProvinces,
          flags: nextFlags,
          gameEnded: true,
          endingReason: lossCheck.reason,
          historyLog: [`AH ${prev.currentYear}: ${lossCheck.reason.split('!')[0]}.`, ...prev.historyLog],
        };
      }

      // 6. Chronicle history log
      const logEntry = `AH ${prev.currentYear}: Decreed "${choice.text}". ${choice.consequencesText}`;
      const nextHistory = [logEntry, ...prev.historyLog];

      // 7. Advance Years & Handle Seasons
      let nextYear = prev.currentYear;
      let nextSeason = prev.currentSeason;
      let nextDecisionId = prev.activeDecisionId;

      // Find index of current decision
      const currentDecIndex = decisions.findIndex((d) => d.id === prev.activeDecisionId);
      const nextDecision = decisions[currentDecIndex + 1];

      if (nextDecision && nextDecision.season === prev.currentSeason) {
        nextDecisionId = nextDecision.id;
        nextYear = nextDecision.year;
      } else {
        // Season boundary reached!
        if (prev.currentSeason === 'Foundations') {
          setTransitioningSeason('GoldenAge');
          nextSeason = 'GoldenAge';
          // Find first Golden Age decision
          const firstGoldenAge = decisions.find((d) => d.season === 'GoldenAge');
          nextDecisionId = firstGoldenAge ? firstGoldenAge.id : null;
          nextYear = firstGoldenAge ? firstGoldenAge.year : 1453;
          // Apply historical bonus or reset active advisor (as eras change)
          return {
            ...prev,
            stats: nextStats,
            activeVezir: null, // advisor expires on epoch
            conqueredProvinces: nextProvinces,
            madeDecisions: [...prev.madeDecisions, { decisionId: prev.activeDecisionId!, choiceId: choice.id, year: prev.currentYear }],
            flags: nextFlags,
            historyLog: [`AH ${prev.currentYear}: The Era of the Foundations closes. Constantine's walls lie shattered.`, ...nextHistory],
            currentSeason: nextSeason,
            currentYear: nextYear,
            activeDecisionId: nextDecisionId,
          };
        } else if (prev.currentSeason === 'GoldenAge') {
          setTransitioningSeason('Sunset');
          nextSeason = 'Sunset';
          const firstSunset = decisions.find((d) => d.season === 'Sunset');
          nextDecisionId = firstSunset ? firstSunset.id : null;
          nextYear = firstSunset ? firstSunset.year : 1683;
          return {
            ...prev,
            stats: nextStats,
            activeVezir: null, // advisor expires on epoch
            conqueredProvinces: nextProvinces,
            madeDecisions: [...prev.madeDecisions, { decisionId: prev.activeDecisionId!, choiceId: choice.id, year: prev.currentYear }],
            flags: nextFlags,
            historyLog: [`AH ${prev.currentYear}: The Golden Age peak closes at Vienna's gates. Modernization beckons.`, ...nextHistory],
            currentSeason: nextSeason,
            currentYear: nextYear,
            activeDecisionId: nextDecisionId,
          };
        } else {
          // Sunset completed, final game victory reached!
          return {
            ...prev,
            stats: nextStats,
            conqueredProvinces: nextProvinces,
            flags: nextFlags,
            gameEnded: true,
            gameVictory: true,
            endingReason: 'Victory! You successfully navigated 600 years of Ottoman destiny, adapting to reform, conquering legendary realms, and ensuring the empire’s final legacy survived on your own terms.',
            historyLog: [`AH ${prev.currentYear}: Successfully steered the Imperial Vessel to the Modern Horizon!`, ...nextHistory],
          };
        }
      }

      return {
        ...prev,
        stats: nextStats,
        conqueredProvinces: nextProvinces,
        flags: nextFlags,
        madeDecisions: [...prev.madeDecisions, { decisionId: prev.activeDecisionId!, choiceId: choice.id, year: prev.currentYear }],
        historyLog: nextHistory,
        currentYear: nextYear,
        activeDecisionId: nextDecisionId,
      };
    });

    // Auto-switch to maps on conquest decisions to let them observe map redraw!
    if (choice.effects.conqueredProvinces && choice.effects.conqueredProvinces.length > 0) {
      setTimeout(() => {
        setActiveTab('map');
      }, 500);
    }
  };

  const handleRestart = () => {
    setGameState({
      currentSeason: 'Foundations',
      currentYear: 1299,
      stats: { ...INITIAL_STATS },
      activeVezir: null,
      recruitedVezirs: [],
      conqueredProvinces: ['thrace'],
      activeDecisionId: 'osmans_dream',
      historyLog: ['AH 1299: Osman’s Heir ascends the throne. The small beylik stands proud.'],
      madeDecisions: [],
      flags: [],
      gameEnded: false,
      gameVictory: false,
      endingReason: '',
    });
    setActiveTab('decisions');
    setSelectedTitle('the Padishah');
  };

  const currentDecision = decisions.find((d) => d.id === gameState.activeDecisionId);

  return (
    <div className="min-h-screen bg-ottoman-dark text-ottoman-cream flex flex-col font-sans relative pb-12">
      {/* Top Header Panel (HUD) */}
      <header className="sticky top-0 z-30 bg-ottoman-black border-b border-ottoman-gold px-4 py-3 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo Title & Banner */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-imperial-red border border-ottoman-gold flex items-center justify-center text-white text-xl shadow-lg">
              👑
            </div>
            <div className="text-left">
              <h1 className="font-display font-extrabold text-base md:text-xl text-white tracking-widest leading-none flex items-center gap-2">
                SULTAN'S DECREE
                <span className="text-[10px] bg-ottoman-gold/20 text-ottoman-gold px-2 py-0.5 rounded border border-ottoman-gold/40">
                  v1.0.0
                </span>
              </h1>
              <span className="text-[10px] text-gray-400 font-serif block mt-1 uppercase tracking-wider">
                Interactive Ottoman Dynasty RPG
              </span>
            </div>
          </div>

          {/* Core HUD Resource Counters */}
          <div className="flex items-center gap-2 md:gap-4 flex-wrap justify-center">
            {/* Year Block */}
            <div className="bg-ottoman-dark border border-ottoman-gold/30 rounded px-2.5 py-1 flex items-center gap-1.5 shadow-inner">
              <Calendar className="w-4 h-4 text-ottoman-gold" />
              <div className="text-left">
                <span className="text-[8px] text-gray-400 block uppercase font-bold leading-none">Year</span>
                <span className="font-display text-xs md:text-sm text-white font-bold">AH {gameState.currentYear}</span>
              </div>
            </div>

            {/* Treasury Block */}
            <div className="bg-ottoman-dark border border-ottoman-gold/30 rounded px-2.5 py-1 flex items-center gap-1.5 shadow-inner" title="Treasury: Must stay above 0">
              <Coins className="w-4 h-4 text-ottoman-gold animate-pulse" />
              <div className="text-left">
                <span className="text-[8px] text-gray-400 block uppercase font-bold leading-none">Treasury</span>
                <span className="font-display text-xs md:text-sm text-white font-bold">{gameState.stats.treasury} / 100</span>
              </div>
            </div>

            {/* Army Strength Block */}
            <div className="bg-ottoman-dark border border-ottoman-gold/30 rounded px-2.5 py-1 flex items-center gap-1.5 shadow-inner" title="Army Strength: Must stay above 0">
              <Shield className="w-4 h-4 text-imperial-red" />
              <div className="text-left">
                <span className="text-[8px] text-gray-400 block uppercase font-bold leading-none">Army</span>
                <span className="font-display text-xs md:text-sm text-white font-bold">{gameState.stats.armyStrength} / 100</span>
              </div>
            </div>

            {/* Public Support Block */}
            <div className="bg-ottoman-dark border border-ottoman-gold/30 rounded px-2.5 py-1 flex items-center gap-1.5 shadow-inner" title="Public Support: Must stay above 0">
              <Heart className="w-4 h-4 text-emerald-400" />
              <div className="text-left">
                <span className="text-[8px] text-gray-400 block uppercase font-bold leading-none">Support</span>
                <span className="font-display text-xs md:text-sm text-white font-bold">{gameState.stats.publicSupport} / 100</span>
              </div>
            </div>

            {/* Prestige Block */}
            <div className="bg-ottoman-dark border border-ottoman-gold/30 rounded px-2.5 py-1 flex items-center gap-1.5 shadow-inner" title="Prestige: Must stay above 0">
              <Award className="w-4 h-4 text-amber-400" />
              <div className="text-left">
                <span className="text-[8px] text-gray-400 block uppercase font-bold leading-none">Prestige</span>
                <span className="font-display text-xs md:text-sm text-white font-bold">{gameState.stats.prestige} / 100</span>
              </div>
            </div>
          </div>

          {/* Sound Toggle */}
          <div className="hidden md:block">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-1.5 bg-ottoman-dark hover:bg-ottoman-gold/10 border border-ottoman-gold/30 rounded text-ottoman-gold transition"
              title={soundEnabled ? 'Mute Music' : 'Enable Music'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </header>

      {/* Main Game Interface Body */}
      <main className="max-w-6xl mx-auto flex-1 w-full px-4 mt-6 flex flex-col gap-6">
        
        {/* Navigation Tabs Bar */}
        <div className="flex border-b border-ottoman-gold/30">
          <button
            onClick={() => setActiveTab('decisions')}
            className={`flex-1 md:flex-initial px-4 md:px-6 py-3 font-display font-bold text-xs md:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all border-b-2 ${
              activeTab === 'decisions'
                ? 'border-imperial-red text-white bg-ottoman-black/50'
                : 'border-transparent text-gray-400 hover:text-white hover:bg-ottoman-black/20'
            }`}
          >
            <Scroll className="w-4 h-4" />
            ⚜ DECREES
          </button>
          <button
            onClick={() => setActiveTab('map')}
            className={`flex-1 md:flex-initial px-4 md:px-6 py-3 font-display font-bold text-xs md:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all border-b-2 ${
              activeTab === 'map'
                ? 'border-imperial-red text-white bg-ottoman-black/50'
                : 'border-transparent text-gray-400 hover:text-white hover:bg-ottoman-black/20'
            }`}
          >
            <Compass className="w-4 h-4" />
            🗺 INTERACTIVE MAP
          </button>
          <button
            onClick={() => setActiveTab('court')}
            className={`flex-1 md:flex-initial px-4 md:px-6 py-3 font-display font-bold text-xs md:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all border-b-2 ${
              activeTab === 'court'
                ? 'border-imperial-red text-white bg-ottoman-black/50'
                : 'border-transparent text-gray-400 hover:text-white hover:bg-ottoman-black/20'
            }`}
          >
            <Users className="w-4 h-4" />
            🏛 DIVAN COURT
          </button>
          <button
            onClick={() => setActiveTab('palace')}
            className={`flex-1 md:flex-initial px-4 md:px-6 py-3 font-display font-bold text-xs md:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all border-b-2 ${
              activeTab === 'palace'
                ? 'border-imperial-red text-white bg-ottoman-black/50'
                : 'border-transparent text-gray-400 hover:text-white hover:bg-ottoman-black/20'
            }`}
          >
            <Crown className="w-4 h-4" />
            👑 THE PALACE
          </button>
        </div>

        {/* Tab Routing Container */}
        <div className="flex-1">
          {/* GAME ENDED SUMMARY CARD SCREEN */}
          {gameState.gameEnded ? (
            <div className="max-w-2xl mx-auto ornate-border bg-ottoman-black p-6 md:p-8 rounded-md text-center flex flex-col items-center gap-6 animate-fermanFlip">
              <div className="w-20 h-20 rounded-full border-2 border-ottoman-gold bg-ottoman-dark flex items-center justify-center text-4xl shadow-lg">
                {gameState.gameVictory ? '🏆' : '💀'}
              </div>
              <div>
                <h2 className="font-display font-extrabold text-2xl text-ottoman-gold uppercase tracking-wider">
                  {gameState.gameVictory ? 'IMPERIAL DESTINY FULFILLED!' : 'THE DYNASTY FALLS'}
                </h2>
                <p className="font-serif italic text-sm text-gray-300 mt-2 leading-relaxed px-4">
                  {gameState.endingReason}
                </p>
              </div>

              {/* Shareable Card Embedded Component */}
              <div className="w-full max-w-sm mt-4">
                <ShareCard gameState={gameState} selectedTitle={selectedTitle} />
              </div>

              <button
                onClick={handleRestart}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-imperial-red to-imperial-red-hover hover:brightness-110 text-white font-display font-bold uppercase tracking-widest rounded border border-ottoman-gold transition-all shadow flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                Ascend Once More
              </button>
            </div>
          ) : (
            <>
              {/* TAB 1: ACTIVE DECREE CARD */}
              {activeTab === 'decisions' && (
                <div className="flex flex-col gap-6">
                  {/* Active Decision Panel */}
                  {currentDecision ? (
                    <DecisionCard
                      decision={currentDecision}
                      onSelectChoice={handleSelectChoice}
                      activeVezirName={gameState.activeVezir?.name || null}
                    />
                  ) : (
                    <div className="text-center py-16 bg-ottoman-black border border-ottoman-gold/20 rounded max-w-xl mx-auto p-6">
                      <Scroll className="w-12 h-12 text-ottoman-gold mx-auto mb-4 animate-spin" />
                      <h4 className="font-display font-bold text-lg text-white">THE COURT LULLS</h4>
                      <p className="text-sm text-gray-400 mt-2 font-serif italic">
                        The empire holds its breath. No pressing decrees are scheduled. Look to your maps or advise with the Divan until destiny calls.
                      </p>
                    </div>
                  )}

                  {/* Historical Log list at the bottom of decisions tab */}
                  <div className="bg-ottoman-black border border-ottoman-gold/20 p-4 rounded max-w-2xl mx-auto w-full text-left">
                    <h5 className="font-display font-bold text-xs text-ottoman-gold uppercase tracking-wider mb-3 flex items-center gap-1.5 border-b border-ottoman-gold/10 pb-1.5">
                      <BookOpen className="w-4 h-4" />
                      IMPERIAL SCRIBES LOG (CHRONICLES)
                    </h5>
                    <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                      {gameState.historyLog.map((log, idx) => (
                        <div key={idx} className="text-xs text-gray-300 flex gap-2 border-b border-gray-900/40 pb-1.5">
                          <span className="text-ottoman-gold shrink-0">✒️</span>
                          <p>{log}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: INTERACTIVE MAP */}
              {activeTab === 'map' && (
                <div className="h-full">
                  <InteractiveMap conqueredProvinces={gameState.conqueredProvinces} activeSeason={gameState.currentSeason} />
                </div>
              )}

              {/* TAB 3: VEZIR COURT SCREEN */}
              {activeTab === 'court' && (
                <VezirScreen
                  gameState={gameState}
                  onAppointVezir={handleAppointVezir}
                  onDismissVezir={handleDismissVezir}
                />
              )}

              {/* TAB 4: SULTAN PALACE PROFILE */}
              {activeTab === 'palace' && (
                <SultanProfile
                  gameState={gameState}
                  selectedTitle={selectedTitle}
                  setSelectedTitle={setSelectedTitle}
                />
              )}
            </>
          )}
        </div>
      </main>

      {/* CONSEQUENCE DECISION MODAL / OVERLAY */}
      {pendingChoice && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-fadeIn">
          <div className="ornate-border bg-ottoman-cream text-ottoman-black max-w-md w-full p-6 rounded shadow-2xl relative"
               style={{ backgroundImage: 'radial-gradient(ellipse at center, #FDF9F0 0%, #F4EAD4 100%)' }}>
            <div className="absolute top-2 right-2 text-ottoman-gold text-lg">⚜</div>
            
            <h4 className="font-display font-extrabold text-lg text-imperial-red border-b border-ottoman-gold/30 pb-2 uppercase tracking-wider mb-4">
              CONSEQUENCE DECREED
            </h4>
            
            <p className="font-serif italic text-sm text-stone-800 leading-relaxed mb-6">
              "{pendingChoice.consequencesText}"
            </p>

            {/* Stats impact indicators */}
            <div className="grid grid-cols-4 gap-2 mb-6 text-center text-[10px]">
              <div className="bg-[#FAF5E6] border border-[#D9C49C] p-2 rounded">
                <span className="text-stone-500 block uppercase font-bold">Gold</span>
                <span className={`font-bold text-xs ${pendingChoice.effects.treasury >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {pendingChoice.effects.treasury >= 0 ? `+${pendingChoice.effects.treasury}` : pendingChoice.effects.treasury}
                </span>
              </div>
              <div className="bg-[#FAF5E6] border border-[#D9C49C] p-2 rounded">
                <span className="text-stone-500 block uppercase font-bold">Army</span>
                <span className={`font-bold text-xs ${pendingChoice.effects.armyStrength >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {pendingChoice.effects.armyStrength >= 0 ? `+${pendingChoice.effects.armyStrength}` : pendingChoice.effects.armyStrength}
                </span>
              </div>
              <div className="bg-[#FAF5E6] border border-[#D9C49C] p-2 rounded">
                <span className="text-stone-500 block uppercase font-bold">Support</span>
                <span className={`font-bold text-xs ${pendingChoice.effects.publicSupport >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {pendingChoice.effects.publicSupport >= 0 ? `+${pendingChoice.effects.publicSupport}` : pendingChoice.effects.publicSupport}
                </span>
              </div>
              <div className="bg-[#FAF5E6] border border-[#D9C49C] p-2 rounded">
                <span className="text-stone-500 block uppercase font-bold">Prestige</span>
                <span className={`font-bold text-xs ${pendingChoice.effects.prestige >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {pendingChoice.effects.prestige >= 0 ? `+${pendingChoice.effects.prestige}` : pendingChoice.effects.prestige}
                </span>
              </div>
            </div>

            {/* Conquest indicators */}
            {pendingChoice.effects.conqueredProvinces && pendingChoice.effects.conqueredProvinces.length > 0 && (
              <div className="mb-6 p-2.5 bg-emerald-950/10 border border-emerald-900/30 text-emerald-800 text-xs rounded text-center font-bold">
                🎉 Conquered province: {pendingChoice.effects.conqueredProvinces.map(p => p.toUpperCase()).join(', ')}!
              </div>
            )}

            <button
              onClick={handleExecuteDecree}
              className="w-full py-3 bg-gradient-to-r from-imperial-red to-imperial-red-hover text-white font-display font-semibold uppercase tracking-wider rounded border border-ottoman-gold transition duration-200 flex items-center justify-center gap-1 hover:brightness-110"
            >
              Continue Reign
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SEASON TRANSITION SCREEN OVERLAY */}
      {transitioningSeason && (
        <div className="fixed inset-0 bg-black/95 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="max-w-xl text-center flex flex-col items-center gap-6 animate-fermanFlip">
            <span className="text-xs uppercase tracking-widest text-ottoman-gold font-display">THE HISTORICAL CHRONICLE EVOLVES</span>
            
            <div className="w-24 h-24 rounded-full border border-ottoman-gold bg-ottoman-dark flex items-center justify-center text-5xl shadow-2xl relative">
              <Sparkles className="w-24 h-24 text-ottoman-gold/20 absolute rotate-45" />
              {transitioningSeason === 'GoldenAge' ? '🕌' : '🔫'}
            </div>

            <div>
              <h3 className="font-display font-extrabold text-3xl text-white tracking-widest uppercase">
                {transitioningSeason === 'GoldenAge' ? 'ENTER THE GOLDEN AGE!' : 'ENTER THE SUNSET ERA'}
              </h3>
              <p className="font-serif italic text-sm text-gray-300 mt-3 leading-relaxed">
                {transitioningSeason === 'GoldenAge' 
                  ? 'We have expanded from a local Beylik to a massive empire. Constantinople is now our beating heart. As Suleiman rules, peak prestige and glorious conquests await!'
                  : 'The peak has passed; the Siege of Vienna has collapsed our northward momentum. European modernization forces us to adapt reform, or crumble under pressure.'
                }
              </p>
            </div>

            <button
              onClick={() => setTransitioningSeason(null)}
              className="px-6 py-3 bg-gradient-to-r from-ottoman-gold to-ottoman-gold-hover text-ottoman-black font-display font-bold uppercase tracking-widest rounded border border-white transition-all shadow-lg flex items-center gap-1.5 hover:bg-white hover:text-black"
            >
              Begin New Season
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Styled Footer */}
      <footer className="absolute bottom-0 left-0 right-0 py-2.5 bg-ottoman-black/80 border-t border-ottoman-gold/20 text-center text-[10px] text-gray-500 font-serif">
        <span>© Sultan's Decree RPG • Topkapı Court Scribes • Deeply Grounded Ottoman History</span>
      </footer>
    </div>
  );
}
