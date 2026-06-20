import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import type { SeasonKey } from '../context/GameContext';

export const HomeScreen: React.FC = () => {
  const { startNewGame, loading } = useGame();
  const navigate = useNavigate();

  const handleSelectSeason = async (season: SeasonKey) => {
    await startNewGame(season);
    navigate('/game');
  };

  const seasons = [
    {
      key: 'Foundations' as SeasonKey,
      title: 'The Foundations',
      years: '1299–1453',
      desc: 'Rise from a small Anatolian beylik to a powerful regional empire. Walk the path of Osman I, Orhan Ghazi, and Mehmed II as you lay the structural foundations of Ottoman power and aim for Constantinople.',
      highlights: ['Conquer Bursa', 'Cross the Dardanelles', 'Form the Janissaries', 'Shatter Byzantine walls'],
      accent: 'border-[#D4A843] bg-gradient-to-br from-[#1A1A1A] via-[#121212] to-[#D4A843]/10',
      icon: '🏹',
    },
    {
      key: 'GoldenAge' as SeasonKey,
      title: 'The Golden Age',
      years: '1453–1683',
      desc: 'Rule the peak of the empire. Command the oceans, fight European coalitions, expand deep into the Balkans, manage court intrigues of the Harem, and push the borders of sovereign authority to the gates of Vienna.',
      highlights: ['Conquer Belgrade', 'Rule as Suleiman', 'Harem Politics', 'Push to the Gates of Vienna'],
      accent: 'border-[#C8102E] bg-gradient-to-br from-[#1A1A1A] via-[#121212] to-[#C8102E]/10',
      icon: '👑',
    },
    {
      key: 'Sunset' as SeasonKey,
      title: 'The Sunset',
      years: '1683–1922',
      desc: 'Steer the imperial vessel through the turbulent waters of decline, reform, and revolution. Modernize the army, handle rising nationalism, engage in the Tanzimat reforms, and navigate the final dramatic centuries.',
      highlights: ['Modernize the Army', 'Abolish Janissaries', 'Erect a Parliament', 'Navigate World War I'],
      accent: 'border-emerald-600 bg-gradient-to-br from-[#1A1A1A] via-[#121212] to-emerald-950/20',
      icon: '📜',
    },
  ];

  return (
    <div className="min-h-screen bg-[#121212] text-[#F4EAD4] font-sans flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Ornate decorative frame on screen edge */}
      <div className="absolute inset-4 border border-[#D4A843]/10 pointer-events-none rounded-lg" />
      <div className="absolute inset-5 border border-[#D4A843]/20 pointer-events-none rounded-lg" />

      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto z-10 mb-10 mt-6">
        <span className="text-xs md:text-sm font-serif uppercase tracking-widest text-[#D4A843] block mb-2 font-bold gold-text-glow">
          Interactive Historical RPG
        </span>
        <h1 className="font-serif font-black text-4xl md:text-6xl tracking-widest text-[#D4A843] gold-text-glow leading-tight">
          SULTAN'S DECREE
        </h1>
        <div className="w-40 h-[1.5px] bg-[#D4A843] mx-auto my-3 relative">
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rotate-45 border border-[#D4A843] bg-[#121212]" />
        </div>
        <p className="text-sm md:text-base text-[#F4EAD4]/80 leading-relaxed font-light">
          Step into the imperial boots of the Ottoman Sultan. Declare war, navigate court intrigue, appoint advisors, manage the grand treasury, and make historically-grounded decisions that reshape world geography in real-time.
        </p>
      </div>

      {/* Loading overlay if fetching */}
      {loading && (
        <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center z-50">
          <div className="w-16 h-16 border-4 border-t-[#C8102E] border-r-transparent border-b-[#D4A843] border-l-transparent rounded-full animate-spin mb-4" />
          <p className="font-serif text-[#D4A843] tracking-widest uppercase animate-pulse">
            Scribes are preparing the imperial decree scrolls...
          </p>
        </div>
      )}

      {/* Season Selection Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl w-full z-10 mb-10">
        {seasons.map((season) => (
          <div
            key={season.key}
            className={`flex flex-col border-2 rounded-lg p-6 shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl group relative ${season.accent}`}
          >
            {/* Crown/Sword Watermark background */}
            <div className="absolute right-4 bottom-4 opacity-5 text-8xl pointer-events-none group-hover:scale-110 transition-transform duration-300">
              {season.icon}
            </div>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{season.icon}</span>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#D4A843]">
                  Season {season.key === 'Foundations' ? 'I' : season.key === 'GoldenAge' ? 'II' : 'III'}
                </span>
                <h2 className="font-serif font-bold text-xl leading-tight text-[#D4A843] group-hover:text-white transition-colors duration-200">
                  {season.title}
                </h2>
              </div>
            </div>

            <div className="mb-4">
              <span className="inline-block px-2.5 py-0.5 bg-[#C8102E]/20 border border-[#C8102E]/40 rounded text-xs font-bold text-white font-serif tracking-wider">
                {season.years}
              </span>
            </div>

            <p className="text-xs text-[#F4EAD4]/80 leading-relaxed mb-6 flex-1">
              {season.desc}
            </p>

            <div className="mb-6">
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#D4A843]/70 block mb-2">Era Highlights:</span>
              <ul className="space-y-1.5 text-xs text-[#F4EAD4]/90">
                {season.highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-[#D4A843] rotate-45" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => handleSelectSeason(season.key)}
              className="w-full py-2.5 bg-[#1A1A1A] hover:bg-[#C8102E] text-white border border-[#D4A843] hover:border-transparent rounded font-serif uppercase tracking-widest text-xs font-bold transition-all duration-300 shadow hover:shadow-[#C8102E]/20"
            >
              Ascend Throne
            </button>
          </div>
        ))}
      </div>

      {/* Footer Branding */}
      <footer className="z-10 text-[10px] uppercase tracking-widest text-[#D4A843]/50 text-center">
        © Sultan's Decree • Sublime Porte Productions
      </footer>
    </div>
  );
};
