import React from 'react';
import type { Vezir, GameState } from '../types';
import { vezirs } from '../data/vezirs';
import { Shield, Sparkles, Star, Users, Coins } from 'lucide-react';

interface VezirScreenProps {
  gameState: GameState;
  onAppointVezir: (vezir: Vezir) => void;
  onDismissVezir: () => void;
}

export const VezirScreen: React.FC<VezirScreenProps> = ({
  gameState,
  onAppointVezir,
  onDismissVezir,
}) => {
  const { currentSeason, activeVezir, stats } = gameState;

  // Filter candidates to those available in the current season, who are NOT already recruited
  const candidates = vezirs.filter(
    (v) => v.season === currentSeason && (!activeVezir || activeVezir.id !== v.id)
  );

  // Render stats bar with dots or colored meters
  const renderStatBar = (val: number, label: string, color: string) => {
    return (
      <div className="mb-2">
        <div className="flex justify-between text-[11px] mb-1">
          <span className="text-gray-400 font-medium">{label}</span>
          <span className="text-white font-bold">{val} / 10</span>
        </div>
        <div className="w-full bg-gray-900 h-2 rounded overflow-hidden border border-gray-800">
          <div
            className="h-full rounded transition-all duration-500"
            style={{ width: `${val * 10}%`, backgroundColor: color }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Imperial Divan Banner */}
      <div className="ornate-border bg-gradient-to-r from-ottoman-black via-ottoman-dark to-ottoman-black p-4 md:p-6 rounded text-center">
        <h3 className="font-display font-bold text-lg md:text-2xl text-ottoman-gold flex items-center justify-center gap-2">
          <Users className="w-6 h-6 text-ottoman-gold animate-bounce" />
          THE IMPERIAL COUNCIL (DIVAN-I HÜMAYUN)
        </h3>
        <p className="font-serif italic text-xs md:text-sm text-gray-300 max-w-2xl mx-auto mt-2">
          Gather the finest minds of the empire. Appoint a Grand Vezir (Sadrazam) to guide your hand in administration, military tactics, and foreign diplomacy. Their special abilities shape the empire's fate.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* COLUMN 1 & 2: ACTIVE GRAND VEZIR COURT */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-ottoman-black p-5 md:p-6 rounded border border-ottoman-gold/30 flex-1 flex flex-col justify-between">
            <div>
              <h4 className="font-display font-semibold text-sm text-ottoman-gold mb-4 border-b border-ottoman-gold/20 pb-2 flex items-center gap-1.5">
                <Star className="w-4 h-4 text-ottoman-gold" />
                ACTIVE GRAND VEZIR (SADRAZAM)
              </h4>

              {activeVezir ? (
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  {/* Portrait Area */}
                  <div className="flex flex-col items-center gap-2 shrink-0 w-full md:w-36">
                    <div className="w-24 h-24 md:w-28 md:h-28 rounded-md bg-ottoman-dark border-2 border-ottoman-gold flex items-center justify-center text-5xl md:text-6xl shadow-inner relative">
                      <span className="relative z-10">{activeVezir.portrait}</span>
                      <div className="absolute inset-1 border border-ottoman-gold/25 rounded" />
                    </div>
                    <div className="text-center">
                      <span className="text-[10px] bg-imperial-red text-white px-2 py-0.5 rounded uppercase tracking-wider font-semibold">
                        {activeVezir.title}
                      </span>
                    </div>
                  </div>

                  {/* Stats and Description */}
                  <div className="flex-1 w-full text-left">
                    <h5 className="font-display font-bold text-lg text-ottoman-cream leading-tight">
                      {activeVezir.name}
                    </h5>
                    <p className="text-xs text-gray-400 mt-1 mb-3 leading-relaxed font-serif">
                      {activeVezir.description}
                    </p>

                    {/* Stats Bars Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      {renderStatBar(activeVezir.admin, 'Bureaucracy (Admin)', '#0F5257')}
                      {renderStatBar(activeVezir.military, 'Swordplay (Military)', '#C8102E')}
                      {renderStatBar(activeVezir.diplomacy, 'Tongue (Diplomacy)', '#D4A843')}
                    </div>

                    {/* Special Ability Card */}
                    <div className="p-3 bg-ottoman-gold/10 border border-ottoman-gold/30 rounded flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-ottoman-gold shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] text-ottoman-gold font-bold block uppercase tracking-wide">
                          Special Decree Ability
                        </span>
                        <p className="text-xs text-ottoman-cream mt-0.5">
                          {activeVezir.specialAbility}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500 text-sm flex flex-col items-center gap-2 border border-dashed border-gray-800 rounded">
                  <span className="text-5xl">👤</span>
                  <p className="font-serif italic text-gray-400 max-w-sm">
                    No active Grand Vezir is currently appointed. Decisions are resolved without advisor modifiers, and your administration is sluggish.
                  </p>
                  <p className="text-xs text-ottoman-gold font-semibold mt-1">
                    Select an advisor from the candidate list to appoint!
                  </p>
                </div>
              )}
            </div>

            {/* Dismissal Panel */}
            {activeVezir && (
              <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-ottoman-gold/15 pt-4">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Coins className="w-4 h-4 text-ottoman-gold" />
                  <span>Annual Court Salary upkeep: <strong className="text-ottoman-gold">{activeVezir.salary} gold coins</strong></span>
                </div>
                <button
                  onClick={onDismissVezir}
                  className="px-4 py-2 bg-gradient-to-r from-imperial-red to-imperial-red-hover hover:brightness-110 text-white text-xs font-display font-semibold uppercase tracking-wider rounded border border-ottoman-gold/50 transition-all shadow shadow-red-950"
                >
                  Dismiss Advisor from the Divan
                </button>
              </div>
            )}
          </div>
        </div>

        {/* COLUMN 3: CANDIDATE LIST (SEASON FILTERED) */}
        <div className="lg:col-span-1">
          <div className="bg-ottoman-black p-5 rounded border border-ottoman-gold/30 h-full flex flex-col">
            <h4 className="font-display font-semibold text-sm text-ottoman-gold mb-3 border-b border-ottoman-gold/20 pb-2 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-ottoman-gold" />
              AVAILABLE CANDIDATES
            </h4>

            <div className="flex-1 overflow-y-auto max-h-[400px] space-y-3 pr-1">
              {candidates.length === 0 ? (
                <div className="text-center py-12 text-gray-500 text-xs italic">
                  All available advisors of this era are already in your service.
                </div>
              ) : (
                candidates.map((cand) => {
                  const canAfford = stats.treasury >= cand.salary;

                  return (
                    <div
                      key={cand.id}
                      className="bg-ottoman-dark p-3.5 rounded border border-ottoman-gold/15 flex flex-col justify-between hover:border-ottoman-gold transition duration-200"
                    >
                      <div className="flex gap-3 items-start">
                        {/* Candidate portrait mini */}
                        <div className="w-12 h-12 rounded bg-ottoman-black border border-ottoman-gold/30 flex items-center justify-center text-2xl shrink-0">
                          {cand.portrait}
                        </div>
                        <div>
                          <h5 className="font-display font-bold text-xs text-white leading-tight">
                            {cand.name}
                          </h5>
                          <span className="text-[9px] text-ottoman-gold uppercase font-semibold">
                            {cand.title}
                          </span>
                          <p className="text-[10px] text-gray-400 mt-1 line-clamp-2">
                            {cand.description}
                          </p>
                        </div>
                      </div>

                      {/* Small stats block */}
                      <div className="grid grid-cols-3 gap-1 my-2 bg-ottoman-black/50 p-1 rounded text-[9px] text-center border border-gray-800">
                        <div>
                          <span className="text-gray-500 block">ADM</span>
                          <span className="text-emerald-400 font-bold">{cand.admin}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block">MIL</span>
                          <span className="text-red-400 font-bold">{cand.military}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block">DIP</span>
                          <span className="text-amber-400 font-bold">{cand.diplomacy}</span>
                        </div>
                      </div>

                      {/* Recruitment Button */}
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-800">
                        <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                          Cost: <strong className="text-ottoman-gold">{cand.salary} gold</strong>
                        </span>
                        <button
                          disabled={!canAfford}
                          onClick={() => onAppointVezir(cand)}
                          className={`px-2.5 py-1 text-[10px] font-display font-bold rounded border uppercase tracking-wider transition ${
                            canAfford
                              ? 'bg-ottoman-gold text-ottoman-black border-ottoman-gold hover:bg-white hover:border-white'
                              : 'bg-gray-800 text-gray-500 border-gray-700 cursor-not-allowed'
                          }`}
                        >
                          Appoint
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
