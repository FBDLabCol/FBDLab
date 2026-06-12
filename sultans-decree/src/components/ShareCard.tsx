import React, { useState } from 'react';
import type { GameState } from '../types';
import { Copy, Check, Download, Landmark, Users, Flame, Award } from 'lucide-react';

interface ShareCardProps {
  gameState: GameState;
  selectedTitle: string;
}

export const ShareCard: React.FC<ShareCardProps> = ({
  gameState,
  selectedTitle,
}) => {
  const [copied, setCopied] = useState(false);
  const { stats, currentSeason, currentYear, flags } = gameState;

  // Generate a share text
  const shareText = `👑 I ruled the Ottoman Empire in "Sultan's Decree" RPG! 👑
My Title: Sultan ${selectedTitle}
Season Reached: ${currentSeason} (AH ${currentYear})
My Achievements:
💰 Treasury: ${stats.treasury}/100
⚔️ Army Strength: ${stats.armyStrength}/100
✊ Public Support: ${stats.publicSupport}/100
🌟 Prestige: ${stats.prestige}/100

Play now and step into the boots of the Sultan! #SultansDecree #HistoryRPG`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Determine Persona badge
  const getPersonaBadge = () => {
    if (flags.includes('conquered_constantinople')) return 'Mehmed II (Conqueror) Ally';
    if (flags.includes('caliph_title')) return 'Selim I (Grim) Ally';
    if (stats.prestige > 80) return 'Suleiman (Magnificent) Match';
    if (flags.includes('constitutional_era')) return 'Constitutional Modernizer';
    return 'Osman I (Ghazi Pioneer)';
  };

  return (
    <div className="max-w-md mx-auto bg-ottoman-dark border-2 border-ottoman-gold p-6 rounded-md shadow-2xl relative overflow-hidden"
         style={{
           backgroundImage: 'linear-gradient(135deg, #1A1A1A 0%, #121212 100%)',
         }}>
      
      {/* Decorative Gold Border Corners */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-ottoman-gold rounded-tl" />
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ottoman-gold rounded-tr" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-ottoman-gold rounded-bl" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-ottoman-gold rounded-br" />

      {/* Header */}
      <div className="text-center border-b border-ottoman-gold/20 pb-4 mb-4">
        <span className="text-[10px] text-ottoman-gold uppercase font-display tracking-widest block mb-1">
          OFFICIAL IMPERIAL DECREE CARD
        </span>
        <h3 className="font-display font-extrabold text-xl text-white">
          Sultan {selectedTitle}
        </h3>
        <span className="inline-block bg-imperial-red text-white text-[9px] font-bold px-2 py-0.5 rounded mt-1.5 uppercase tracking-wide">
          {getPersonaBadge()}
        </span>
      </div>

      {/* Imperial Stats Display Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-ottoman-black p-2.5 rounded border border-ottoman-gold/10 flex items-center gap-2.5 text-left">
          <Landmark className="w-5 h-5 text-ottoman-gold" />
          <div>
            <span className="text-[9px] text-gray-400 block uppercase">Treasury</span>
            <span className="font-display font-bold text-xs text-white">{stats.treasury} / 100</span>
          </div>
        </div>
        <div className="bg-ottoman-black p-2.5 rounded border border-ottoman-gold/10 flex items-center gap-2.5 text-left">
          <Flame className="w-5 h-5 text-imperial-red animate-pulse" />
          <div>
            <span className="text-[9px] text-gray-400 block uppercase">Army Power</span>
            <span className="font-display font-bold text-xs text-white">{stats.armyStrength} / 100</span>
          </div>
        </div>
        <div className="bg-ottoman-black p-2.5 rounded border border-ottoman-gold/10 flex items-center gap-2.5 text-left">
          <Users className="w-5 h-5 text-[#0F5257]" />
          <div>
            <span className="text-[9px] text-gray-400 block uppercase">Public Support</span>
            <span className="font-display font-bold text-xs text-white">{stats.publicSupport} / 100</span>
          </div>
        </div>
        <div className="bg-ottoman-black p-2.5 rounded border border-ottoman-gold/10 flex items-center gap-2.5 text-left">
          <Award className="w-5 h-5 text-ottoman-gold" />
          <div>
            <span className="text-[9px] text-gray-400 block uppercase">Prestige</span>
            <span className="font-display font-bold text-xs text-white">{stats.prestige} / 100</span>
          </div>
        </div>
      </div>

      {/* Historical Epoch Reached */}
      <div className="bg-ottoman-black/50 p-3 rounded border border-gray-800 text-center mb-5 text-xs">
        <span className="text-gray-400 font-serif">Historical Reign Epoch Reached:</span>
        <p className="font-display font-bold text-ottoman-gold mt-0.5 uppercase tracking-wider">
          {currentSeason} • AH {currentYear}
        </p>
      </div>

      {/* Signature & Seal */}
      <div className="flex justify-between items-center bg-ottoman-black p-3.5 rounded border border-ottoman-gold/15 mb-6 text-left">
        <div>
          <span className="text-[8px] text-gray-500 uppercase block font-display">Tughra Hand Sign</span>
          <span className="font-serif italic text-xs text-gray-300">"Always Victorious"</span>
        </div>
        {/* Dynamic wax seal look */}
        <div className="w-10 h-10 rounded-full bg-imperial-red border-2 border-ottoman-gold flex items-center justify-center text-white text-xs font-bold font-display shadow-inner">
          SEAL
        </div>
      </div>

      {/* Share / Copy Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleCopy}
          className="flex-1 bg-gradient-to-r from-ottoman-gold to-ottoman-gold-hover text-ottoman-black text-xs font-display font-bold uppercase tracking-wider py-2.5 rounded flex items-center justify-center gap-1.5 border border-ottoman-gold transition duration-200"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-900" />
              Copied Decree!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Scroll
            </>
          )}
        </button>
        <button
          onClick={() => {
            alert("Image download initiated! (In-game feature mocking scroll capture PNG)");
          }}
          className="bg-ottoman-black border border-ottoman-gold text-ottoman-gold hover:text-white hover:bg-imperial-red p-2.5 rounded transition"
          title="Download Decree Scroll Image"
        >
          <Download className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
