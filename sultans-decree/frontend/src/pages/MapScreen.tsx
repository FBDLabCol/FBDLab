import React from 'react';
import { useGame } from '../context/GameContext';
import { InteractiveMap } from '../components/InteractiveMap';

export const MapScreen: React.FC = () => {
  const { conqueredProvinces, currentSeason } = useGame();

  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-6 animate-fade-in">
      <div className="flex items-center gap-3 border-b border-[#D4A843]/20 pb-4">
        <div className="w-10 h-10 rounded-full border border-[#D4A843] flex items-center justify-center bg-[#C8102E]/10 text-xl shadow-inner">
          🗺️
        </div>
        <div>
          <h2 className="font-serif font-black text-2xl text-white tracking-wide">
            IMPERIAL ATLAS (HARITA)
          </h2>
          <p className="text-xs text-[#D4A843] uppercase tracking-widest font-semibold font-serif mt-0.5">
            Territories and Conquest Tracking
          </p>
        </div>
      </div>

      <div className="w-full">
        {/* Render our gorgeous interactive SVG map */}
        <InteractiveMap
          conqueredProvinces={conqueredProvinces}
          activeSeason={currentSeason}
        />
      </div>
    </div>
  );
};
