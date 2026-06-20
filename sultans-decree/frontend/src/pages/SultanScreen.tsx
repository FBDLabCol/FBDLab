import React from 'react';
import { useGame } from '../context/GameContext';
import { BookOpen, Crown, Sparkles, Trophy } from 'lucide-react';

export const SultanScreen: React.FC = () => {
  const { stats, flags, selectedTitle, setSelectedTitle, currentSultan } = useGame();

  // Cosmetic titles available to unlock based on game accomplishments (flags)
  const availableTitles = [
    { id: 'the_just', name: 'The Just (Adil)', desc: 'Sovereign of peace, justice, and community welfare.', req: 'None' },
    { id: 'the_conqueror', name: 'The Conqueror (Fatih)', desc: 'Unlocked by conquering Constantinople.', req: 'conquered_constantinople' },
    { id: 'the_magnificent', name: 'The Magnificent (Muhteşem)', desc: 'Unlocked by holding Belgrade & Vienna.', req: 'conquered_vienna' },
    { id: 'the_caliph', name: 'The Caliph (Halife)', desc: 'Unlocked by annexing Egypt & Syria.', req: 'caliph_title' },
    { id: 'the_lawgiver', name: 'The Lawgiver (Kanuni)', desc: 'Unlocked by establishing constitutional rule.', req: 'constitutional_era' },
  ];

  const isTitleUnlocked = (req: string) => {
    if (req === 'None') return true;
    return flags.includes(req);
  };

  // Determine which historical sultan matches the player's current stats & choices
  const getHistoricalComparison = () => {
    const { gold, army, stability, prestige } = stats;

    if (flags.includes('conquered_constantinople') && prestige > 80) {
      return {
        name: 'Mehmed II (The Conqueror)',
        desc: 'A brilliant polyglot, strategic mastermind, and legendary visionary. You shattered the thousand-year walls of Constantinople, unified Europe and Asia, and ruled with absolute, unyielding sovereign authority.',
        matchScore: '96%',
        portrait: '👑',
        accentColor: 'border-[#C8102E] text-[#C8102E]',
        bgGlow: 'bg-[#C8102E]/5',
      };
    } else if (flags.includes('caliph_title') || army > 75) {
      return {
        name: 'Selim I (The Grim)',
        desc: 'An indomitable force of expansion who doubled the empire’s territory in less than a decade. You annexed Syria and Egypt, claimed the Holy Caliphate, and ruled with absolute, iron-fisted military discipline.',
        matchScore: '90%',
        portrait: '⚔️',
        accentColor: 'border-red-600 text-red-500',
        bgGlow: 'bg-red-600/5',
      };
    } else if (prestige > 75 && stability > 70) {
      return {
        name: 'Suleiman I (The Magnificent)',
        desc: 'The zenith of Ottoman majesty. You codify fair laws, expand borders deep into Central Europe, sponsor extraordinary architectural masterpieces (designed by Sinan), and rule a golden imperial era with matchless prestige.',
        matchScore: '87%',
        portrait: '🌟',
        accentColor: 'border-[#D4A843] text-[#D4A843]',
        bgGlow: 'bg-[#D4A843]/5',
      };
    } else if (flags.includes('constitutional_era') || stability > 75) {
      return {
        name: 'Abdulmejid I (The Lawgiver Reformer)',
        desc: 'A compassionate, progressive modernizer. You issue the Tanzimat decree, prioritize civil equality, legal reform, and cultural education, seeking to heal a changing empire with wisdom rather than iron.',
        matchScore: '84%',
        portrait: '📜',
        accentColor: 'border-emerald-600 text-emerald-500',
        bgGlow: 'bg-emerald-600/5',
      };
    } else if (gold > 70 && army < 45) {
      return {
        name: 'Bayezid II (The Mystic)',
        desc: 'A peaceful, highly introspective administrator. You prioritize trade, secure fiscal treasuries, patronize Islamic scholars, and prefer diplomatic settlement and religious refuge over blood-soaked campaigns.',
        matchScore: '81%',
        portrait: '🕌',
        accentColor: 'border-stone-500 text-stone-400',
        bgGlow: 'bg-stone-500/5',
      };
    } else {
      return {
        name: 'Osman I (The Ghazi Founder)',
        desc: 'The legendary seed of a world empire. You lead a brave clan of borderland horsemen, carving out a sovereign dream with absolute grit, loyalty, and frontier honor.',
        matchScore: '78%',
        portrait: '🏹',
        accentColor: 'border-[#D4A843] text-[#D4A843]',
        bgGlow: 'bg-[#D4A843]/5',
      };
    }
  };

  const persona = getHistoricalComparison();

  const getAchievementsList = () => {
    const list = [];
    if (flags.includes('ghazi_way')) list.push({ name: 'Path of the Ghazi', desc: 'Embraced borderland raiding roots.' });
    if (flags.includes('state_way')) list.push({ name: 'Sovereign Administrator', desc: 'Laid down formalized legal bureaucracy.' });
    if (flags.includes('conquered_constantinople')) list.push({ name: 'Kaiser of Rome', desc: 'Captured Constantinople, ending the Middle Ages.' });
    if (flags.includes('caliph_title')) list.push({ name: 'Protector of the Holy Sanctuaries', desc: 'Claimed the supreme title of Islamic Caliph.' });
    if (flags.includes('constitutional_era')) list.push({ name: 'Imperial Democrat', desc: 'Ratified a Constitution and shared power with an elected Parliament.' });
    if (flags.includes('conquered_vienna')) list.push({ name: 'Conqueror of the Golden Apple', desc: 'Did what Suleiman could not: breached Vienna!' });
    return list;
  };

  const achievements = getAchievementsList();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
      {/* SULTAN PORTRAIT & STATS (Left Column) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        {/* Sultan Portrait Card */}
        <div className="bg-[#1A1A1A] border border-[#D4A843]/30 rounded-lg p-6 shadow-xl text-center relative overflow-hidden">
          <div className="absolute top-3 left-3 text-xs text-[#D4A843]/40">⚜</div>
          <div className="absolute top-3 right-3 text-xs text-[#D4A843]/40">⚜</div>

          {/* Sultan Avatar Icon */}
          <div className="w-24 h-24 rounded-full bg-[#121212] border-2 border-[#D4A843] flex items-center justify-center text-5xl mx-auto mb-4 shadow-inner">
            {persona.portrait}
          </div>

          <h2 className="font-serif font-black text-xl text-white">
            Sultan {currentSultan?.name || 'Osman I'}
          </h2>
          <p className="text-xs text-[#D4A843] uppercase tracking-widest font-semibold font-serif mt-1">
            {currentSultan?.title || 'The Founder'}
          </p>

          <div className="w-16 h-[1.5px] bg-[#D4A843]/30 mx-auto my-3" />

          {/* Historical Info */}
          <div className="text-left bg-black/25 p-3.5 rounded border border-neutral-800 text-xs">
            <span className="font-bold text-[#D4A843] block mb-1">Historical Reign:</span>
            <p className="text-neutral-400 mb-2">{currentSultan?.reign || '1299-1324'}</p>
            <p className="text-[#F4EAD4]/80 leading-relaxed italic">
              "{currentSultan?.historical_context || 'The father of our empire.'}"
            </p>
          </div>
        </div>

        {/* Change Cosmetic Title Screen */}
        <div className="bg-[#1A1A1A] border border-[#D4A843]/30 rounded-lg p-5 shadow-xl">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#D4A843]/20">
            <Crown className="w-4 h-4 text-[#D4A843]" />
            <h3 className="font-serif uppercase tracking-widest text-xs font-bold text-[#D4A843]">
              Honorific Title
            </h3>
          </div>
          <p className="text-xs text-[#F4EAD4]/70 mb-4 leading-relaxed">
            Select an honorific title to represent your dynasty. Perform grand campaigns to unlock legendary titles.
          </p>

          <div className="space-y-2">
            {availableTitles.map((title) => {
              const unlocked = isTitleUnlocked(title.req);
              return (
                <button
                  key={title.id}
                  disabled={!unlocked}
                  onClick={() => setSelectedTitle(title.name.split(' (')[0])}
                  className={`w-full p-2.5 rounded text-left text-xs border transition-all flex items-center justify-between ${
                    selectedTitle === title.name.split(' (')[0]
                      ? 'bg-[#C8102E]/10 border-[#C8102E] text-[#D4A843]'
                      : unlocked
                      ? 'bg-neutral-900 border-neutral-800 text-white hover:bg-neutral-800 hover:border-neutral-700'
                      : 'bg-neutral-950 border-neutral-900 text-neutral-600 cursor-not-allowed'
                  }`}
                >
                  <div>
                    <span className="font-serif font-bold block">{title.name}</span>
                    <span className="text-[10px] text-neutral-400 block mt-0.5">{title.desc}</span>
                  </div>
                  {!unlocked && (
                    <span className="text-[8px] uppercase tracking-wider px-1 bg-red-950 text-red-400 border border-red-900 rounded">
                      Locked
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SULTAN PERSONA COMPARISON & ACHIEVEMENTS (Right Column) */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        {/* Historical Match Card */}
        <div className={`border rounded-lg p-6 shadow-xl relative overflow-hidden ${persona.accentColor} ${persona.bgGlow}`}>
          {/* Sparkly badge watermark */}
          <div className="absolute top-4 right-4 bg-[#D4A843]/10 border border-[#D4A843]/30 px-3 py-1 rounded-full text-xs font-bold text-[#D4A843] flex items-center gap-1.5 shadow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Match: {persona.matchScore}</span>
          </div>

          <span className="text-xs uppercase font-serif tracking-widest text-[#D4A843] block mb-1">
            Historical Persona Alignment
          </span>
          <h3 className="font-serif font-black text-2xl md:text-3xl text-[#D4A843] mb-4">
            {persona.name}
          </h3>

          <div className="w-full h-[1px] bg-neutral-800 my-3" />

          <p className="text-sm leading-relaxed text-[#F4EAD4]/90 font-light mb-4">
            {persona.desc}
          </p>
        </div>

        {/* Achievements list */}
        <div className="bg-[#1A1A1A] border border-[#D4A843]/30 rounded-lg p-6 shadow-xl">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#D4A843]/20">
            <Trophy className="w-4 h-4 text-[#D4A843]" />
            <h3 className="font-serif uppercase tracking-widest text-xs font-bold text-[#D4A843]">
              Imperial Achievements
            </h3>
          </div>

          {achievements.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="bg-black/25 border border-[#D4A843]/25 rounded-md p-3.5 flex items-start gap-3 shadow-inner hover:border-[#D4A843]/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[#D4A843]/10 border border-[#D4A843]/30 flex items-center justify-center shrink-0">
                    🏆
                  </div>
                  <div>
                    <h4 className="font-serif font-black text-sm text-[#D4A843] leading-snug">{ach.name}</h4>
                    <p className="text-xs text-neutral-400 mt-1 leading-normal">{ach.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-stone-500 border border-dashed border-stone-800 rounded">
              <BookOpen className="w-8 h-8 mx-auto mb-2 text-stone-600" />
              <p className="text-xs font-serif uppercase tracking-widest">
                No achievements recorded in the imperial scrolls yet...
              </p>
              <p className="text-[11px] text-stone-600 mt-1 lowercase leading-normal">
                Make strategic decisions on the ferman board to unlock achievements.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
