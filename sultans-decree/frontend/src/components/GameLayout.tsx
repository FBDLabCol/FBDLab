import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import {
  Coins,
  Shield,
  Heart,
  Award,
  Crown,
  Compass,
  Users,
  Scroll,
  Home,
} from 'lucide-react';

export const GameLayout: React.FC = () => {
  const { currentYear, stats, seasonData, currentSultan } = useGame();
  const navigate = useNavigate();
  const location = useLocation();

  const activePath = location.pathname;

  // Custom styling for stats
  const statBadgeStyle = "flex items-center gap-1.5 px-3 py-1 bg-[#1A1A1A] border border-[#D4A843]/30 rounded-md shadow-sm";

  return (
    <div className="min-h-screen flex flex-col bg-[#121212] text-[#F4EAD4] font-sans selection:bg-[#C8102E] selection:text-white">
      {/* Ornate Top Bar */}
      <header className="relative w-full bg-[#1A1A1A] border-b-2 border-[#D4A843] shadow-md z-30">
        {/* Subtle background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C8102E]/5 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Logo & Sultan Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-[#D4A843] flex items-center justify-center bg-[#C8102E]/10 text-xl shadow-inner">
              👑
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg tracking-wider text-[#D4A843] gold-text-glow leading-tight">
                SULTAN'S DECREE
              </h1>
              <p className="text-xs text-[#F4EAD4]/70">
                Ruling as <span className="text-[#D4A843] font-semibold">{currentSultan?.name || 'the Padishah'}</span>
              </p>
            </div>
          </div>

          {/* Era and Year Tracker */}
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-xs font-serif uppercase tracking-widest text-[#D4A843]">
              {seasonData?.title || 'Ottoman Throne'}
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="px-2 py-0.5 bg-[#C8102E] text-white text-xs font-bold font-serif rounded tracking-wider shadow">
                AH {currentYear}
              </span>
              <span className="text-sm font-semibold text-[#F4EAD4]/90">
                ({Math.round(currentYear + 579)} AD)
              </span>
            </div>
          </div>

          {/* Core Stats Bar */}
          <div className="flex items-center gap-3 text-sm flex-wrap justify-center">
            {/* Gold */}
            <div className={statBadgeStyle} title="Treasury (Imperial Gold)">
              <Coins className="w-4 h-4 text-[#D4A843]" />
              <span className="font-semibold">{stats.gold}k</span>
            </div>

            {/* Army */}
            <div className={statBadgeStyle} title="Army Strength">
              <Shield className="w-4 h-4 text-[#C8102E]" />
              <span className="font-semibold">{stats.army}%</span>
              <div className="w-12 h-1.5 bg-neutral-800 rounded-full overflow-hidden hidden sm:block">
                <div className="bg-[#C8102E] h-full transition-all duration-300" style={{ width: `${stats.army}%` }} />
              </div>
            </div>

            {/* Stability */}
            <div className={statBadgeStyle} title="Imperial Stability">
              <Heart className="w-4 h-4 text-emerald-500" />
              <span className="font-semibold">{stats.stability}%</span>
              <div className="w-12 h-1.5 bg-neutral-800 rounded-full overflow-hidden hidden sm:block">
                <div className="bg-emerald-500 h-full transition-all duration-300" style={{ width: `${stats.stability}%` }} />
              </div>
            </div>

            {/* Prestige */}
            <div className={statBadgeStyle} title="Dynastic Prestige">
              <Award className="w-4 h-4 text-indigo-400" />
              <span className="font-semibold">{stats.prestige}%</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 pb-24 z-10">
        <Outlet />
      </main>

      {/* Persistent Footer Navigation */}
      <footer className="fixed bottom-0 left-0 right-0 bg-[#1A1A1A] border-t-2 border-[#D4A843] py-2 px-4 shadow-xl z-30">
        <div className="max-w-5xl mx-auto flex justify-between items-center gap-1">
          {/* Navigation Buttons */}
          <button
            onClick={() => navigate('/game')}
            className={`flex-1 flex flex-col items-center justify-center py-1.5 px-2 rounded-md transition-all duration-200 ${
              activePath === '/game'
                ? 'bg-[#C8102E]/15 text-[#D4A843] border border-[#D4A843]/30'
                : 'text-[#F4EAD4]/75 hover:text-[#D4A843] hover:bg-[#121212]'
            }`}
          >
            <Scroll className="w-5 h-5 mb-1" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider font-serif">Divan (Ferman)</span>
          </button>

          <button
            onClick={() => navigate('/map')}
            className={`flex-1 flex flex-col items-center justify-center py-1.5 px-2 rounded-md transition-all duration-200 ${
              activePath === '/map'
                ? 'bg-[#C8102E]/15 text-[#D4A843] border border-[#D4A843]/30'
                : 'text-[#F4EAD4]/75 hover:text-[#D4A843] hover:bg-[#121212]'
            }`}
          >
            <Compass className="w-5 h-5 mb-1" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider font-serif">Harita (Map)</span>
          </button>

          <button
            onClick={() => navigate('/vezir')}
            className={`flex-1 flex flex-col items-center justify-center py-1.5 px-2 rounded-md transition-all duration-200 ${
              activePath === '/vezir'
                ? 'bg-[#C8102E]/15 text-[#D4A843] border border-[#D4A843]/30'
                : 'text-[#F4EAD4]/75 hover:text-[#D4A843] hover:bg-[#121212]'
            }`}
          >
            <Users className="w-5 h-5 mb-1" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider font-serif">Vezir (Court)</span>
          </button>

          <button
            onClick={() => navigate('/sultan')}
            className={`flex-1 flex flex-col items-center justify-center py-1.5 px-2 rounded-md transition-all duration-200 ${
              activePath === '/sultan'
                ? 'bg-[#C8102E]/15 text-[#D4A843] border border-[#D4A843]/30'
                : 'text-[#F4EAD4]/75 hover:text-[#D4A843] hover:bg-[#121212]'
            }`}
          >
            <Crown className="w-5 h-5 mb-1" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider font-serif">Saray (Profile)</span>
          </button>

          <div className="w-[1px] h-8 bg-[#D4A843]/20 mx-1 hidden sm:block" />

          <button
            onClick={() => navigate('/')}
            className="flex-none flex flex-col items-center justify-center py-1.5 px-3 text-[#C8102E] hover:text-[#A00D25] hover:bg-red-500/5 rounded-md transition-all duration-200"
            title="Reset Game & Return to Menu"
          >
            <Home className="w-5 h-5 mb-1" />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider font-serif">Menu</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
