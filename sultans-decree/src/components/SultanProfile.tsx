import React from 'react';
import type { GameState } from '../types';
import { Award, BookOpen, Crown, ShieldAlert, Sparkles, Trophy } from 'lucide-react';

interface SultanProfileProps {
  gameState: GameState;
  selectedTitle: string;
  setSelectedTitle: (title: string) => void;
}

export const SultanProfile: React.FC<SultanProfileProps> = ({
  gameState,
  selectedTitle,
  setSelectedTitle,
}) => {
  const { currentYear, stats, madeDecisions, flags } = gameState;

  // Available cosmetic titles based on achievements
  const availableTitles = [
    { id: 'the_just', name: 'The Just (Adil)', desc: 'For rulers who value public peace and welfare.', req: 'None' },
    { id: 'the_conqueror', name: 'The Conqueror (Fatih)', desc: 'Unlocked by conquering Constantinople.', req: 'conquered_constantinople' },
    { id: 'the_magnificent', name: 'The Magnificent (Muhteşem)', desc: 'Unlocked by holding Belgrade and high prestige.', req: 'belgrade_secured' },
    { id: 'the_caliph', name: 'The Caliph (Halife)', desc: 'Unlocked by conquering Egypt and Syria.', req: 'caliph_title' },
    { id: 'the_constitutional', name: 'The Lawgiver (Kanuni)', desc: 'Unlocked by ratifying the constitution.', req: 'constitutional_era' },
  ];

  // Check if title requirement is met
  const isTitleUnlocked = (req: string) => {
    if (req === 'None') return true;
    return flags.includes(req);
  };

  // Determine historical comparison persona
  const getHistoricalComparison = () => {
    const { treasury, armyStrength, publicSupport, prestige } = stats;

    if (flags.includes('conquered_constantinople') && prestige > 80) {
      return {
        name: 'Mehmed II (The Conqueror)',
        desc: 'A visionary intellectual, polyglot, and military genius. You bridge empires, conquer legendary fortresses, and patronize the arts with absolute sovereign authority.',
        matchScore: '95%',
        portrait: '👑',
        accentColor: '#C8102E',
      };
    } else if (flags.includes('caliph_title') && armyStrength > 75) {
      return {
        name: 'Selim I (The Grim)',
        desc: 'An unyielding expansionist who doubled the empire’s territory in just 8 years. You crushed Eastern rivals, claimed the Caliphate, and consolidated absolute military power.',
        matchScore: '90%',
        portrait: '⚔️',
        accentColor: '#A00D25',
      };
    } else if (prestige > 75 && publicSupport > 70) {
      return {
        name: 'Suleiman I (The Magnificent)',
        desc: 'The peak of imperial majesty. You codify fair laws, lead grand campaigns to the gates of Europe, sponsor golden ages of poetry and architecture, and rule with unparalleled prestige.',
        matchScore: '85%',
        portrait: '🌟',
        accentColor: '#D4A843',
      };
    } else if (flags.includes('constitutional_era') || publicSupport > 80) {
      return {
        name: 'Midhat-influenced Reformer (Sultan Abdulmejid I)',
        desc: 'A compassionate modernizer. You value civil rights, administrative efficiency, and constitutional limits over brutal conquest, striving to heal a changing empire.',
        matchScore: '88%',
        portrait: '📜',
        accentColor: '#0F5257',
      };
    } else if (treasury > 75 && armyStrength < 40) {
      return {
        name: 'Bayezid II (The Mystic)',
        desc: 'A peaceful, pious bureaucrat. You prioritize trade, secure fiscal treasuries, settle religious refugees, and prefer statecraft and quiet contemplation over massive expansion.',
        matchScore: '82%',
        portrait: '🕌',
        accentColor: '#8c7853',
      };
    } else {
      return {
        name: 'Osman I (The Ghazi)',
        desc: 'The pioneering founder. A brave leader of nomadic warriors, carving out a sovereign dream from the borderlands with absolute grit, loyalty, and faith.',
        matchScore: '75%',
        portrait: '🏹',
        accentColor: '#D4A843',
      };
    }
  };

  const persona = getHistoricalComparison();

  // Get achievements list
  const getAchievements = () => {
    const list = [];
    if (flags.includes('ghazi_way')) list.push({ name: 'Path of the Ghazi', desc: 'Embraced holy raiding origins.' });
    if (flags.includes('state_way')) list.push({ name: 'Sovereign Scribe', desc: 'Founded organized administrative rule.' });
    if (flags.includes('conquered_constantinople')) list.push({ name: 'Kaiser of Rome', desc: 'Shattered the walls of Byzantium and made Istanbul our capital.' });
    if (flags.includes('caliph_title')) list.push({ name: 'Protector of the Holy Sanctuaries', desc: 'Marched to Egypt and Syria, claiming the supreme Islamic Caliphate.' });
    if (flags.includes('constitutional_era')) list.push({ name: 'Imperial Democrat', desc: 'Surrendered absolute power to the first elected Parliament.' });
    if (flags.includes('janissaries_abolished')) list.push({ name: 'The Auspicious Purge', desc: 'Abolished the corrupt and ancient Janissary Corps.' });
    if (flags.includes('conquered_vienna')) list.push({ name: 'Sack of the Golden Apple', desc: 'Did what Suleiman could not: conquered Vienna!' });
    if (flags.includes('harem_power')) list.push({ name: 'Imperial Union', desc: 'Legally married Hürrem, elevating the power of the Harem.' });
    
    return list;
  };

  const achievements = getAchievements();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* COLUMN 1: Profile & Title Selection */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        {/* Ornate Sultan Card */}
        <div className="ornate-border bg-ottoman-black p-6 rounded-md relative text-center flex flex-col items-center">
          <div className="absolute top-3 right-3 flex items-center gap-1 text-[10px] text-ottoman-gold bg-ottoman-dark border border-ottoman-gold/30 px-2 py-0.5 rounded">
            <Crown className="w-3 h-3" />
            <span>PADISHAH</span>
          </div>

          {/* Styled Calligraphy Monogram (Tughra Emblem) */}
          <div className="w-28 h-28 rounded-full border-2 border-dashed border-ottoman-gold flex items-center justify-center my-4 bg-ottoman-dark shadow-inner text-4xl">
            {persona.portrait}
          </div>

          <h3 className="font-display font-bold text-xl text-ottoman-gold tracking-wide">
            Sultan {selectedTitle}
          </h3>
          <p className="font-serif italic text-sm text-gray-400 mt-1">
            Reigning since 1299 • {currentYear - 1299} Years on the Throne
          </p>

          <div className="w-full h-[1px] bg-ottoman-gold/30 my-4" />

          {/* Current Key Stats Grid */}
          <div className="grid grid-cols-2 gap-3 w-full text-left">
            <div className="bg-ottoman-dark p-2 rounded border border-ottoman-gold/10">
              <span className="text-[10px] text-gray-400 block uppercase">Treasury</span>
              <span className="font-display font-semibold text-sm text-ottoman-gold">💰 {stats.treasury} / 100</span>
            </div>
            <div className="bg-ottoman-dark p-2 rounded border border-ottoman-gold/10">
              <span className="text-[10px] text-gray-400 block uppercase">Army Strength</span>
              <span className="font-display font-semibold text-sm text-ottoman-gold">⚔️ {stats.armyStrength} / 100</span>
            </div>
            <div className="bg-ottoman-dark p-2 rounded border border-ottoman-gold/10">
              <span className="text-[10px] text-gray-400 block uppercase">Public Support</span>
              <span className="font-display font-semibold text-sm text-ottoman-gold">✊ {stats.publicSupport} / 100</span>
            </div>
            <div className="bg-ottoman-dark p-2 rounded border border-ottoman-gold/10">
              <span className="text-[10px] text-gray-400 block uppercase">Prestige</span>
              <span className="font-display font-semibold text-sm text-ottoman-gold">🌟 {stats.prestige} / 100</span>
            </div>
          </div>
        </div>

        {/* Title Selector (Skins) */}
        <div className="bg-ottoman-black p-4 rounded border border-ottoman-gold/30">
          <h4 className="font-display font-semibold text-sm text-ottoman-gold mb-3 flex items-center gap-1.5 border-b border-ottoman-gold/20 pb-2">
            <Sparkles className="w-4 h-4" />
            SELECT IMPERIAL HONORIFIC (TITLE)
          </h4>
          <div className="flex flex-col gap-2">
            {availableTitles.map((title) => {
              const unlocked = isTitleUnlocked(title.req);
              const active = selectedTitle === title.name.split(' ')[1] || (selectedTitle === 'the Padishah' && title.id === 'the_just');

              return (
                <button
                  key={title.id}
                  disabled={!unlocked}
                  onClick={() => setSelectedTitle(title.name.split(' ')[1].replace(/[()]/g, ''))}
                  className={`w-full text-left p-2.5 rounded text-xs border transition flex justify-between items-center ${
                    active
                      ? 'bg-imperial-red/20 border-ottoman-gold text-white font-bold'
                      : unlocked
                      ? 'bg-ottoman-dark border-ottoman-gold/25 hover:border-ottoman-gold text-ottoman-cream hover:bg-ottoman-black'
                      : 'bg-gray-900 border-gray-800 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1">
                      <span>{title.name}</span>
                      {!unlocked && <span className="text-[9px] bg-red-950/40 text-red-400 px-1.5 py-0.2 rounded border border-red-900/50">Locked</span>}
                    </div>
                    <p className="text-[10px] text-gray-400 font-normal mt-0.5">{title.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* COLUMN 2: Historical Persona Match */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {/* Historical Persona Match Banner */}
        <div className="bg-gradient-to-r from-ottoman-black to-ottoman-dark p-6 rounded border border-ottoman-gold/30 flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-5 h-5 text-ottoman-gold" />
              <span className="text-xs uppercase tracking-widest text-ottoman-gold font-display">SULTAN PERSONA MATCH</span>
            </div>
            <h4 className="font-display font-bold text-2xl text-white mb-2" style={{ color: persona.accentColor }}>
              {persona.name}
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">
              {persona.desc}
            </p>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-gray-400">Match Affinity:</span>
              <span className="font-display font-bold px-2 py-0.5 rounded bg-ottoman-gold/20 text-ottoman-gold border border-ottoman-gold/30">
                {persona.matchScore}
              </span>
            </div>
          </div>
          <div className="w-24 h-24 flex items-center justify-center text-6xl rounded-full bg-ottoman-black border-2 border-ottoman-gold p-4 shrink-0 shadow-lg">
            {persona.portrait}
          </div>
        </div>

        {/* Accomplished Achievements Grid */}
        <div className="bg-ottoman-black p-5 rounded border border-ottoman-gold/20">
          <h4 className="font-display font-semibold text-sm text-ottoman-gold mb-3 flex items-center gap-1.5 border-b border-ottoman-gold/20 pb-2">
            <Award className="w-4 h-4" />
            RECORDS OF TRIUMPH ({achievements.length})
          </h4>
          {achievements.length === 0 ? (
            <div className="text-center py-6 text-gray-500 text-xs flex flex-col items-center gap-2">
              <ShieldAlert className="w-8 h-8 text-gray-600" />
              Your legacy is still being forged. Complete decisions and expand your realm to unlock Triumphs.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {achievements.map((ach, idx) => (
                <div key={idx} className="bg-ottoman-dark p-3 rounded border border-ottoman-gold/15 flex items-start gap-2.5">
                  <div className="text-lg mt-0.5">⭐</div>
                  <div>
                    <h5 className="font-display font-bold text-xs text-ottoman-cream">{ach.name}</h5>
                    <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">{ach.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Chronicle Scroll (Decision History Journal) */}
        <div className="bg-ottoman-black p-5 rounded border border-ottoman-gold/20 flex-1 flex flex-col">
          <h4 className="font-display font-semibold text-sm text-ottoman-gold mb-3 flex items-center gap-1.5 border-b border-ottoman-gold/20 pb-2">
            <BookOpen className="w-4 h-4" />
            THE CHRONICLE JOURNAL (DECISION SCROLLS)
          </h4>
          
          <div className="flex-1 overflow-y-auto max-h-[250px] space-y-4 pr-1">
            {madeDecisions.length === 0 ? (
              <p className="text-center py-8 text-gray-500 text-xs italic">
                The scribes have not yet recorded any decrees. Your decisions will appear here as you rule.
              </p>
            ) : (
              madeDecisions.map((dec, idx) => (
                <div key={dec.decisionId} className="relative pl-6 border-l border-ottoman-gold/30 pb-2">
                  {/* Bullet marker */}
                  <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-ottoman-dark border-2 border-ottoman-gold" />
                  
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-display font-semibold text-xs text-ottoman-gold">
                      Decree #{idx + 1}
                    </span>
                    <span className="text-[10px] bg-ottoman-dark px-2 py-0.5 rounded text-gray-400 border border-ottoman-gold/10">
                      AH {dec.year}
                    </span>
                  </div>
                  
                  <p className="text-[11px] text-gray-400 italic">
                    Decision ID: {dec.decisionId.replace(/_/g, ' ')}
                  </p>
                  <p className="text-xs text-ottoman-cream mt-1 leading-relaxed">
                    You chose option: <span className="text-ottoman-gold font-bold">"{dec.choiceId.split('_').pop()?.toUpperCase()}"</span>.
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
