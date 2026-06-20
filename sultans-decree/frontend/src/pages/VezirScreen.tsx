import React from 'react';
import { useGame } from '../context/GameContext';
import { Users, Sparkles, Scroll } from 'lucide-react';
import type { JSONVezir } from '../types';

export const VezirScreen: React.FC = () => {
  const { seasonData, stats, activeVezir, appointVezir, dismissVezir } = useGame();

  // Get other available vezirs in this season (who are NOT currently active)
  const availableVezirs = seasonData?.vezirs.filter((v: JSONVezir) => v.name !== activeVezir?.name) || [];

  const renderSkillStars = (val: number) => {
    return (
      <div className="flex gap-0.5" title={`${val}/10 rating`}>
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className={`text-[10px] ${i < val ? 'text-[#D4A843]' : 'text-neutral-700'}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
      {/* ACTIVE GRAND VEZIR (Left Column / Top Panel) */}
      <div className="lg:col-span-5">
        <div className="bg-[#1A1A1A] border-2 border-[#D4A843] rounded-lg p-6 shadow-xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-[#D4A843]/5 pointer-events-none" />

          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#D4A843]/20 relative z-10">
            <Users className="w-5 h-5 text-[#D4A843]" />
            <h3 className="font-serif uppercase tracking-widest text-sm font-bold text-[#D4A843]">
              Active Grand Vezir (Sadrazam)
            </h3>
          </div>

          {activeVezir ? (
            <div className="relative z-10 text-center md:text-left flex flex-col md:flex-row gap-5 items-center">
              {/* Avatar portrait */}
              <div className="w-20 h-20 rounded-full border-2 border-[#D4A843] bg-neutral-900 flex items-center justify-center text-4xl shrink-0 shadow-inner">
                👴
              </div>

              <div className="flex-1 text-left">
                <h4 className="font-serif font-black text-xl text-white leading-tight">
                  {activeVezir.name}
                </h4>
                <span className="text-[10px] text-[#D4A843] font-bold uppercase tracking-wider block mt-0.5">
                  {activeVezir.role} • {activeVezir.period}
                </span>

                <div className="w-full h-[1px] bg-neutral-800 my-2.5" />

                {/* Skills ratings */}
                <div className="space-y-1.5 text-xs text-[#F4EAD4]/80">
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-neutral-400 font-semibold font-serif">Administration:</span>
                    {renderSkillStars(activeVezir.skills.administration)}
                  </div>
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-neutral-400 font-semibold font-serif">Military Command:</span>
                    {renderSkillStars(activeVezir.skills.military)}
                  </div>
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-neutral-400 font-semibold font-serif">Diplomacy:</span>
                    {renderSkillStars(activeVezir.skills.diplomacy)}
                  </div>
                </div>

                <div className="w-full h-[1px] bg-neutral-800 my-2.5" />

                <div className="mb-4 bg-black/35 p-3 rounded border border-neutral-800">
                  <span className="text-[10px] uppercase font-bold text-[#D4A843] flex items-center gap-1 mb-1">
                    <Sparkles className="w-3 h-3 text-[#C8102E]" />
                    Sadrazam Specialty Buff
                  </span>
                  <p className="text-xs text-white leading-normal italic font-serif">
                    "{activeVezir.special_ability}"
                  </p>
                </div>

                <p className="text-xs text-[#F4EAD4]/70 leading-normal mb-5">
                  {activeVezir.description}
                </p>

                <button
                  onClick={dismissVezir}
                  className="w-full md:w-auto px-5 py-2 bg-[#C8102E]/10 border border-[#C8102E] text-white hover:bg-[#C8102E] rounded font-serif uppercase tracking-widest text-xs font-bold transition-all"
                >
                  Dismiss sadness from Divan
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-stone-500 relative z-10 border border-dashed border-stone-800 rounded">
              <Scroll className="w-12 h-12 mx-auto mb-3 text-stone-600 animate-pulse" />
              <p className="font-serif text-sm uppercase tracking-widest text-stone-400">
                Divan Throne is Empty
              </p>
              <p className="text-xs text-stone-600 max-w-xs mx-auto mt-2 leading-relaxed">
                Appoint a Grand Vezir from the Divan Candidate scrolls on the right to advise your decisions and modify state resource yields!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* RECRUIT DIVAN CANDIDATES (Right Column / Bottom Panel) */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        <div className="bg-[#1A1A1A] border border-[#D4A843]/30 rounded-lg p-5 shadow-xl">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#D4A843]/20">
            <Users className="w-4 h-4 text-[#D4A843]" />
            <h3 className="font-serif uppercase tracking-widest text-xs font-bold text-[#D4A843]">
               Sadrazam Candidates
            </h3>
          </div>

          {availableVezirs.length > 0 ? (
            <div className="space-y-4">
              {availableVezirs.map((vezir: JSONVezir, index: number) => {
                const cost = 15; // standard gold cost to recruit
                const canAfford = stats.gold >= cost;

                return (
                  <div
                    key={index}
                    className="bg-black/25 border border-[#D4A843]/20 hover:border-[#D4A843]/40 rounded-lg p-4 transition-colors flex flex-col sm:flex-row justify-between items-start gap-4 shadow-sm"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xl">👳</span>
                        <h4 className="font-serif font-black text-md text-[#D4A843] leading-snug">
                          {vezir.name}
                        </h4>
                      </div>
                      <span className="text-[10px] text-neutral-400 block font-semibold mb-2">
                        {vezir.role} • {vezir.period}
                      </span>

                      <p className="text-xs text-[#F4EAD4]/80 leading-relaxed mb-3">
                        {vezir.description}
                      </p>

                      {/* Mini skill grid */}
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 bg-black/20 p-2 rounded border border-neutral-900 max-w-xs">
                        <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider font-serif">Admin: {vezir.skills.administration}/10</span>
                        <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider font-serif">Military: {vezir.skills.military}/10</span>
                        <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider font-serif">Diplomacy: {vezir.skills.diplomacy}/10</span>
                        <span className="text-[10px] text-[#D4A843] font-bold uppercase tracking-wider font-serif">Loyalty: {vezir.loyalty}/10</span>
                      </div>
                    </div>

                    <div className="shrink-0 flex flex-col items-stretch sm:items-end justify-between self-stretch gap-3">
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] uppercase font-bold text-neutral-500 font-serif">Divan Fee</span>
                        <span className="font-bold text-[#D4A843] text-sm">15k Gold</span>
                      </div>

                      <button
                        disabled={!canAfford}
                        onClick={() => appointVezir(vezir)}
                        className={`px-4 py-2 text-xs font-serif uppercase tracking-widest font-bold rounded transition-all text-center ${
                          canAfford
                            ? 'bg-neutral-900 border border-[#D4A843] text-[#D4A843] hover:bg-[#D4A843] hover:text-[#1A1A1A]'
                            : 'bg-neutral-950 text-neutral-600 border border-neutral-900 cursor-not-allowed'
                        }`}
                      >
                        {canAfford ? 'Appoint Grand Vezir' : 'Need Gold'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-stone-600 italic text-center py-6 text-xs">
              No further Sadrazam scrolls found in this era's High Divan.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
