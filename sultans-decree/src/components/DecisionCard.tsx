import React from 'react';
import type { Decision, Choice } from '../types';
import { Scroll, ChevronRight } from 'lucide-react';

interface DecisionCardProps {
  decision: Decision;
  onSelectChoice: (choice: Choice) => void;
  activeVezirName: string | null;
}

export const DecisionCard: React.FC<DecisionCardProps> = ({
  decision,
  onSelectChoice,
  activeVezirName,
}) => {
  // Render illustration based on keyword
  const getIllustrationEmoji = (type: string) => {
    switch (type) {
      case 'tree': return '🌳';
      case 'city-gate': return '🏯';
      case 'soldier': return '💂';
      case 'cannon': return '💣';
      case 'pyramid': return '🏜️';
      case 'fortress': return '🏰';
      case 'harem': return '🕌';
      case 'vienna-siege': return '🏹';
      case 'drill': return '📐';
      case 'cannons-firing': return '💥';
      case 'scroll': return '📜';
      case 'parliament': return '🏛️';
      default: return '📜';
    }
  };

  // Helper to get stat shift indicator
  const renderStatShift = (val: number) => {
    if (val === 0) return null;
    const isPositive = val > 0;
    return (
      <span className={`text-[10px] px-1 rounded font-bold ${
        isPositive ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-900/50' : 'bg-red-950/40 text-red-400 border border-red-900/50'
      }`}>
        {isPositive ? `+${val}` : val}
      </span>
    );
  };

  return (
    <div className="max-w-2xl mx-auto ferman-appear">
      {/* Scroll Ornate Frame */}
      <div className="relative bg-ottoman-cream text-ottoman-black p-6 md:p-8 rounded-md shadow-2xl border-4 double border-ottoman-gold/80"
           style={{
             backgroundImage: 'radial-gradient(ellipse at center, #FDF9F0 0%, #F4EAD4 100%)',
             boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), inset 0 0 40px rgba(139, 94, 26, 0.15)'
           }}>
        
        {/* Ribbon Seal Decoration */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-imperial-red border border-ottoman-gold text-white text-[9px] font-display font-bold uppercase tracking-widest px-4 py-1 shadow-md rounded">
          IMPERIAL FERMAN
        </div>

        {/* Top Scroll Roll Decors */}
        <div className="absolute -left-3 -top-1 w-6 h-full bg-gradient-to-r from-gray-800 to-transparent opacity-10 pointer-events-none" />
        <div className="absolute -right-3 -top-1 w-6 h-full bg-gradient-to-l from-gray-800 to-transparent opacity-10 pointer-events-none" />

        {/* Frame corner ornaments */}
        <div className="absolute top-2 left-2 text-ottoman-gold/40 text-sm">⚜</div>
        <div className="absolute top-2 right-2 text-ottoman-gold/40 text-sm">⚜</div>
        <div className="absolute bottom-2 left-2 text-ottoman-gold/40 text-sm">⚜</div>
        <div className="absolute bottom-2 right-2 text-ottoman-gold/40 text-sm">⚜</div>

        {/* Card Content */}
        <div className="text-center">
          <span className="text-[10px] tracking-wider text-imperial-red font-display font-semibold uppercase block mb-1">
            Decree Year: AH {decision.year}
          </span>
          <h3 className="font-display font-extrabold text-lg md:text-2xl text-ottoman-black mb-4 tracking-wide border-b border-ottoman-gold/30 pb-3">
            {decision.title}
          </h3>

          {/* Central Emblem Illustration */}
          <div className="w-16 h-16 rounded-full bg-[#EADCBF] border border-ottoman-gold/50 flex items-center justify-center text-3xl mx-auto my-4 shadow-inner">
            {getIllustrationEmoji(decision.illustration)}
          </div>

          <p className="font-serif text-sm md:text-base leading-relaxed text-stone-800 italic px-2 md:px-4 mb-6">
            "{decision.description}"
          </p>

          {activeVezirName && (
            <div className="mb-6 inline-flex items-center gap-1.5 bg-ottoman-gold/15 border border-ottoman-gold/30 px-3 py-1 rounded text-xs text-[#8B5E1A]">
              <Scroll className="w-3.5 h-3.5" />
              <span>Grand Vezir <strong>{activeVezirName}</strong> stands ready to advise...</span>
            </div>
          )}

          {/* Options List */}
          <div className="space-y-3 mt-6 text-left">
            {decision.choices.map((choice) => (
              <button
                key={choice.id}
                onClick={() => onSelectChoice(choice)}
                className="w-full bg-[#FAF5E6] hover:bg-[#F2E7C9] border border-[#D9C49C] hover:border-ottoman-gold p-4 rounded text-left transition duration-200 group flex justify-between items-center gap-4 relative overflow-hidden"
              >
                {/* Accent line on left */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-imperial-red transition-all" />

                <div className="flex-1 pl-1">
                  <h4 className="font-display font-bold text-xs md:text-sm text-stone-900 group-hover:text-imperial-red transition-colors flex items-center gap-1">
                    <ChevronRight className="w-4 h-4 text-ottoman-gold group-hover:translate-x-1 transition-transform" />
                    {choice.text}
                  </h4>
                  <p className="text-[11px] text-stone-600 mt-0.5 pr-2">
                    {choice.consequencesText.split('.')[0]}.
                  </p>
                </div>

                {/* Stat shifts preview */}
                <div className="flex flex-col items-end gap-1 shrink-0 bg-stone-200/40 p-1.5 rounded border border-stone-300/30">
                  <span className="text-[8px] uppercase tracking-wider text-stone-500 font-bold">Est. Impact</span>
                  <div className="flex gap-1">
                    {renderStatShift(choice.effects.treasury) && <span>💰{renderStatShift(choice.effects.treasury)}</span>}
                    {renderStatShift(choice.effects.armyStrength) && <span>⚔️{renderStatShift(choice.effects.armyStrength)}</span>}
                    {renderStatShift(choice.effects.publicSupport) && <span>✊{renderStatShift(choice.effects.publicSupport)}</span>}
                    {renderStatShift(choice.effects.prestige) && <span>🌟{renderStatShift(choice.effects.prestige)}</span>}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
