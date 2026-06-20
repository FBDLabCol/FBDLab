import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { Scroll, ChevronRight, CheckCircle } from 'lucide-react';
import { ShareCard } from '../components/ShareCard';

export const GameScreen: React.FC = () => {
  const {
    currentYear,
    currentDecision,
    makeChoice,
    activeVezir,
    historyLog,
    gameEnded,
    gameVictory,
    endingReason,
    startNewGame,
    currentSeason,
    stats,
    flags,
    selectedTitle,
  } = useGame();

  const navigate = useNavigate();

  // State to manage the transition result modal/overlay
  const [lastOutcome, setLastOutcome] = useState<{
    optionText: string;
    outcomeText: string;
    statsChanges: string[];
  } | null>(null);

  const handleSelectOption = (option: any) => {
    // Collect formatted stat changes to display in the outcome modal
    const changes: string[] = [];
    if (option.effect.gold) changes.push(`Gold: ${option.effect.gold > 0 ? '+' : ''}${option.effect.gold}k`);
    if (option.effect.army) changes.push(`Army Strength: ${option.effect.army > 0 ? '+' : ''}${option.effect.army}%`);
    if (option.effect.stability) changes.push(`Stability: ${option.effect.stability > 0 ? '+' : ''}${option.effect.stability}%`);
    if (option.effect.prestige) changes.push(`Prestige: ${option.effect.prestige > 0 ? '+' : ''}${option.effect.prestige}%`);
    if (option.effect.territory) changes.push(`Territory: ${option.effect.territory > 0 ? '+' : ''}${option.effect.territory}%`);

    setLastOutcome({
      optionText: option.text,
      outcomeText: option.outcome,
      statsChanges: changes,
    });

    // Apply the choice to the game state
    makeChoice(option.text, option.effect, option.outcome);
  };

  const renderStatShiftPreview = (val: number | undefined) => {
    if (!val || val === 0) return null;
    const isPositive = val > 0;
    return (
      <span className={`text-[10px] px-1 rounded font-bold ${
        isPositive ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/50' : 'bg-red-950/40 text-red-400 border border-red-900/50'
      }`}>
        {isPositive ? `+${val}` : val}
      </span>
    );
  };

  const handleRestart = async () => {
    setLastOutcome(null);
    await startNewGame(currentSeason);
  };

  // If game is over, render the victory/defeat banner
  if (gameEnded) {
    return (
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[70vh] py-8 text-center animate-fade-in">
        <div className="relative bg-[#1A1A1A] border-4 border-[#D4A843] rounded-lg p-8 md:p-12 w-full shadow-2xl">
          {/* Decorative icons */}
          <div className="absolute top-4 left-4 text-xs opacity-35">⚜</div>
          <div className="absolute top-4 right-4 text-xs opacity-35">⚜</div>

          {gameVictory ? (
            <>
              <div className="w-20 h-20 bg-emerald-500/10 border-2 border-emerald-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-inner animate-bounce">
                🏆
              </div>
              <h2 className="font-serif font-black text-3xl md:text-5xl text-[#D4A843] mb-4 tracking-wider uppercase">
                Glorious Victory!
              </h2>
            </>
          ) : (
            <>
              <div className="w-20 h-20 bg-red-500/10 border-2 border-red-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-inner">
                💀
              </div>
              <h2 className="font-serif font-black text-3xl md:text-5xl text-[#C8102E] mb-4 tracking-wider uppercase">
                The Throne Falls
              </h2>
            </>
          )}

          <div className="w-24 h-[1px] bg-[#D4A843] mx-auto my-4" />

          <p className="font-serif text-sm md:text-lg text-[#F4EAD4]/90 italic leading-relaxed max-w-2xl mx-auto mb-8">
            "{endingReason}"
          </p>

          {/* Social share card is generated dynamically on victory/defeat */}
          {gameVictory && (
            <div className="my-8">
              <ShareCard
                gameState={{
                  currentSeason,
                  currentYear,
                  stats: {
                    treasury: stats.gold,
                    armyStrength: stats.army,
                    publicSupport: stats.stability,
                    prestige: stats.prestige,
                  },
                  flags,
                } as any}
                selectedTitle={selectedTitle}
              />
            </div>
          )}

          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={handleRestart}
              className="px-6 py-2.5 bg-[#C8102E] hover:bg-[#A00D25] border border-transparent rounded font-serif uppercase tracking-widest text-xs font-bold text-white transition-all shadow"
            >
              Start New Campaign
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2.5 bg-[#121212] hover:bg-[#1A1A1A] border border-[#D4A843] rounded font-serif uppercase tracking-widest text-xs font-bold text-[#D4A843] transition-all"
            >
              Return to Main Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Current Decision Ferman Scroll (Left Column) */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        {currentDecision ? (
          <div className="max-w-3xl mx-auto w-full ferman-appear">
            {/* Scroll Ornate Frame */}
            <div
              className="relative bg-[#F4EAD4] text-stone-900 p-6 md:p-10 rounded-md shadow-2xl border-4 border-double border-[#D4A843]"
              style={{
                backgroundImage: 'radial-gradient(ellipse at center, #FDF9F0 0%, #F4EAD4 100%)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), inset 0 0 40px rgba(139, 94, 26, 0.15)',
              }}
            >
              {/* Ribbon Seal Decoration */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#C8102E] border border-[#D4A843] text-white text-[10px] font-serif font-bold uppercase tracking-widest px-5 py-1.5 shadow-md rounded">
                IMPERIAL FERMAN
              </div>

              {/* Corner Ornaments */}
              <div className="absolute top-2 left-2 text-[#D4A843]/40 text-sm">⚜</div>
              <div className="absolute top-2 right-2 text-[#D4A843]/40 text-sm">⚜</div>
              <div className="absolute bottom-2 left-2 text-[#D4A843]/40 text-sm">⚜</div>
              <div className="absolute bottom-2 right-2 text-[#D4A843]/40 text-sm">⚜</div>

              {/* Card Content */}
              <div className="text-center">
                <span className="text-[10px] tracking-widest text-[#C8102E] font-serif font-bold uppercase block mb-1">
                  Decree Year: AH {currentYear}
                </span>
                <h3 className="font-serif font-black text-2xl md:text-3xl text-stone-900 mb-6 tracking-wide border-b border-[#D4A843]/30 pb-3 leading-snug">
                  {currentDecision.title}
                </h3>

                {/* Central Emblem Illustration */}
                <div className="w-20 h-20 rounded-full bg-[#EADCBF] border border-[#D4A843]/50 flex items-center justify-center text-4xl mx-auto my-4 shadow-inner">
                  📜
                </div>

                <p className="font-serif text-sm md:text-base leading-relaxed text-stone-800 italic px-2 md:px-6 mb-8">
                  "{currentDecision.description}"
                </p>

                {activeVezir && (
                  <div className="mb-6 inline-flex items-center gap-2 bg-[#D4A843]/10 border border-[#D4A843]/30 px-4 py-1.5 rounded-full text-xs text-stone-700">
                    <Scroll className="w-3.5 h-3.5 text-[#C8102E]" />
                    <span>Grand Vezir <strong>{activeVezir.name}</strong> stands ready to advise...</span>
                  </div>
                )}

                {/* Options List */}
                <div className="space-y-4 mt-8 text-left">
                  {currentDecision.options.map((option: any, index: number) => (
                    <button
                      key={index}
                      onClick={() => handleSelectOption(option)}
                      className="w-full bg-[#FAF5E6] hover:bg-[#F2E7C9] border border-[#D9C49C] hover:border-[#D4A843] p-4 rounded text-left transition duration-200 group flex justify-between items-center gap-4 relative overflow-hidden"
                    >
                      {/* Left side red highlight */}
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-transparent group-hover:bg-[#C8102E] transition-all" />

                      <div className="flex-1 pl-2">
                        <h4 className="font-serif font-black text-sm md:text-base text-stone-900 group-hover:text-[#C8102E] transition-colors flex items-center gap-1 leading-snug">
                          <ChevronRight className="w-4 h-4 text-[#D4A843] shrink-0 group-hover:translate-x-1 transition-transform" />
                          {option.text}
                        </h4>
                      </div>

                      {/* Stat shifts preview */}
                      <div className="flex flex-col items-end gap-1 shrink-0 bg-stone-200/40 p-1.5 rounded border border-stone-300/30">
                        <span className="text-[8px] uppercase tracking-wider text-stone-500 font-bold font-serif">Impact</span>
                        <div className="flex gap-1 flex-wrap justify-end">
                          {renderStatShiftPreview(option.effect.gold) && <span>💰{renderStatShiftPreview(option.effect.gold)}</span>}
                          {renderStatShiftPreview(option.effect.army) && <span>⚔️{renderStatShiftPreview(option.effect.army)}</span>}
                          {renderStatShiftPreview(option.effect.stability) && <span>✊{renderStatShiftPreview(option.effect.stability)}</span>}
                          {renderStatShiftPreview(option.effect.prestige) && <span>🌟{renderStatShiftPreview(option.effect.prestige)}</span>}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#1A1A1A] p-8 border border-[#D4A843]/30 rounded-lg text-center font-serif text-stone-400">
            No further decrees for this era. Complete your reign in other screens!
          </div>
        )}

        {/* Dynamic Outcome Result overlay/modal */}
        {lastOutcome && (
          <div className="bg-[#1A1A1A] border-2 border-[#D4A843] rounded-lg p-5 shadow-lg animate-fade-in">
            <div className="flex items-center gap-2 mb-2 text-emerald-500">
              <CheckCircle className="w-5 h-5" />
              <h4 className="font-serif font-bold text-sm uppercase tracking-wide">Decree Resolved Successfully</h4>
            </div>
            <p className="text-xs text-[#F4EAD4]/80 italic mb-3">
              "Your decree to: {lastOutcome.optionText}"
            </p>
            <p className="text-sm font-serif text-white mb-4 bg-black/30 p-3 rounded border border-neutral-800 leading-relaxed">
              {lastOutcome.outcomeText}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#D4A843]/80">
              <span className="font-semibold uppercase tracking-wider">Stat Adjustments:</span>
              <div className="flex gap-2 font-mono flex-wrap">
                {lastOutcome.statsChanges.map((sc, i) => (
                  <span key={i} className="px-2 py-0.5 bg-neutral-900 border border-neutral-800 rounded">
                    {sc}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Ornate Scribes Log Chronicle (Right Column) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        <div className="bg-[#1A1A1A] border border-[#D4A843]/30 rounded-lg p-4 shadow-xl flex flex-col max-h-[80vh]">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#D4A843]/20">
            <Scroll className="w-4 h-4 text-[#D4A843]" />
            <h3 className="font-serif uppercase tracking-widest text-xs font-bold text-[#D4A843]">
              Imperial Chronicle
            </h3>
          </div>

          {/* History stream */}
          <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 max-h-[60vh] scrollbar-thin scrollbar-thumb-stone-800">
            {historyLog.map((log, index) => (
              <div
                key={index}
                className={`text-xs leading-relaxed border-l-2 pl-2.5 py-1 ${
                  index === 0
                    ? 'border-[#C8102E] text-white font-medium bg-[#C8102E]/5 p-2 rounded-r'
                    : 'border-stone-700 text-[#F4EAD4]/75'
                }`}
              >
                {log}
              </div>
            ))}
            {historyLog.length === 0 && (
              <div className="text-stone-600 italic text-center py-8">
                The chronicle parchment is blank...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
