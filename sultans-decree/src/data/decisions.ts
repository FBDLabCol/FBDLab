import type { Decision } from '../types';

export const decisions: Decision[] = [
  // ==========================================
  // --- SEASON 1: THE FOUNDATIONS (1299-1453) ---
  // ==========================================
  {
    id: 'osmans_dream',
    title: 'The Dream of Osman',
    description: 'A holy dervish, Sheikh Edebali, tells you of a vision: a mighty tree growing from your chest, its shadow covering the world, its rivers feeding four continents. Your small border beylik (principality) stands at a crossroads. How do we build the foundations of our state?',
    season: 'Foundations',
    year: 1299,
    illustration: 'tree',
    choices: [
      {
        id: 'osmans_dream_ghazi',
        text: 'Embrace the Ghazi Code',
        consequencesText: 'We focus entirely on holy raiding and military plunder. Turkmen nomads flock to our banner, raising our military power, but the state lacks administrative order.',
        effects: {
          treasury: 10,
          armyStrength: 25,
          publicSupport: 15,
          prestige: 10,
          addFlags: ['ghazi_way']
        }
      },
      {
        id: 'osmans_dream_bureaucracy',
        text: 'Establish Settled Law and Order',
        consequencesText: 'We seek the aid of Islamic scholars (Ulema) and guilds to establish taxation and registries. The nomadic raiders grumble, but our coffers fill.',
        effects: {
          treasury: 25,
          armyStrength: 5,
          publicSupport: 10,
          prestige: 15,
          addFlags: ['state_way']
        }
      }
    ]
  },
  {
    id: 'conquest_of_bursa',
    title: 'The Capture of Bursa',
    description: 'After years of blockade, the Byzantine stronghold of Bursa is ready to surrender on the condition of safe passage for its citizens. How shall the first major Christian city under our rule be treated?',
    season: 'Foundations',
    year: 1326,
    illustration: 'city-gate',
    choices: [
      {
        id: 'bursa_peaceful',
        text: 'Integrate Peacefully and Tax',
        consequencesText: 'We allow the Greek merchants to stay and guarantee their safety in exchange for the Jizya tax. Bursa becomes a thriving trade capital. Anatolia province is fully secured!',
        effects: {
          treasury: 30,
          armyStrength: -5,
          publicSupport: 15,
          prestige: 10,
          conqueredProvinces: ['anatolia'],
          addFlags: ['bursa_cosmopolitan']
        }
      },
      {
        id: 'bursa_plunder',
        text: 'Seize Wealth to Fund the Army',
        consequencesText: 'We pillage the city’s treasury and distribute the spoils to our soldiers. The army is ecstatic and ready for war, but the locals resent us.',
        effects: {
          treasury: 15,
          armyStrength: 25,
          publicSupport: -15,
          prestige: 15,
          conqueredProvinces: ['anatolia'],
          addFlags: ['bursa_pillaged']
        }
      }
    ]
  },
  {
    id: 'janissary_corps',
    title: 'The Devshirme and Janissaries',
    description: 'To break our reliance on erratic nomadic cavalry, Grand Vezir Alaeddin Pasha proposes the "Devshirme": collecting a tax of Christian boys from the Balkans to be educated, converted, and trained as an elite, loyal standing infantry loyal only to the Sultan—the Janissaries (Yeniçeri).',
    season: 'Foundations',
    year: 1362,
    illustration: 'soldier',
    choices: [
      {
        id: 'janissary_accept',
        text: 'Create the Janissary Corps',
        consequencesText: 'An elite force is born! Our army strength surges, and we gain the ultimate weapon of conquest, but training them drains our treasury continuously.',
        effects: {
          treasury: -20,
          armyStrength: 35,
          publicSupport: 5,
          prestige: 20,
          addFlags: ['has_janissaries']
        }
      },
      {
        id: 'janissary_reject',
        text: 'Rely on Traditional Ghazi Cavalry',
        consequencesText: 'We maintain our alliance with nomadic beys and dervishes. Our treasury is spared, but our army remains unstructured compared to European armies.',
        effects: {
          treasury: 15,
          armyStrength: -10,
          publicSupport: 15,
          prestige: -5,
          addFlags: ['traditional_army']
        }
      }
    ]
  },
  {
    id: 'siege_of_constantinople',
    title: 'The Queen of Cities: Constantinople',
    description: 'The ancient capital of the Byzantines stands surrounded. You, Mehmed II, have prepared massive cannons designed by Urban the Hungarian and built the Rumelihisarı fortress. Christian Europe is terrified, but the city’s massive walls are legendary. How will you execute the assault?',
    season: 'Foundations',
    year: 1453,
    illustration: 'cannon',
    choices: [
      {
        id: 'const_assault',
        text: 'Haul Ships Overland & Direct Assault',
        consequencesText: 'In a stroke of genius, you drag 70 warships over the hills of Galata into the Golden Horn! The walls are breached by heavy artillery, and we storm the city. CONSTANTINOPLE IS CONQUERED! We are now an Empire.',
        effects: {
          treasury: -15,
          armyStrength: 15,
          publicSupport: 25,
          prestige: 40,
          conqueredProvinces: ['constantinople'],
          addFlags: ['conquered_constantinople', 'fatih_title']
        }
      },
      {
        id: 'const_diplomacy',
        text: 'Offer Terms of Vassalage and Tributary',
        consequencesText: 'You demand massive annual tribute, sparing the army. The Emperor refuses, and the siege drags on, draining our army’s morale. A Western relief fleet is rumored to be sailing.',
        effects: {
          treasury: -10,
          armyStrength: -20,
          publicSupport: -10,
          prestige: -15,
          addFlags: ['siege_failed']
        }
      }
    ]
  },

  // ==========================================
  // --- SEASON 2: THE GOLDEN AGE (1453-1683) ---
  // ==========================================
  {
    id: 'mamluk_rivalry',
    title: 'The Conquest of Egypt',
    description: 'The Mamluk Sultanate of Cairo holds the Holy Cities of Mecca and Medina, and controls the spice trade, but their military is stagnant and relies on outdated chivalry. Shall we declare war and march south through Syria?',
    season: 'GoldenAge',
    year: 1517,
    illustration: 'pyramid',
    choices: [
      {
        id: 'mamluk_war',
        text: 'March South and Claim the Caliphate',
        consequencesText: 'Using our superior firearms and cannons, we smash the Mamluk cavalry at Marj Dabiq. We conquer Syria, Cairo, and Egypt! The Holy Cities surrender, and you are declared Caliph. Massive wealth floods our treasury.',
        effects: {
          treasury: 45,
          armyStrength: 15,
          publicSupport: 10,
          prestige: 35,
          conqueredProvinces: ['syria', 'egypt'],
          addFlags: ['caliph_title', 'mamluks_fallen']
        }
      },
      {
        id: 'mamluk_peace',
        text: 'Focus on Consolidating the Balkans',
        consequencesText: 'We secure a peace treaty with Cairo and focus on European borders. Trade remains stable, but we miss a historic opportunity to control the Islamic world’s heartlands.',
        effects: {
          treasury: 15,
          armyStrength: 10,
          publicSupport: 5,
          prestige: -5,
          addFlags: ['peaceful_east']
        }
      }
    ]
  },
  {
    id: 'belgrade_gateway',
    title: 'The Bastion of Belgrade',
    description: 'Suleiman, the road to Central Europe is blocked by Belgrade, the heavily fortified fortress on the Danube. Previous sieges by your grandfather failed. How shall we approach this campaign?',
    season: 'GoldenAge',
    year: 1521,
    illustration: 'fortress',
    choices: [
      {
        id: 'belgrade_siege',
        text: 'Launch a Combined Land-River Siege',
        consequencesText: 'We build massive pontoon bridges and deploy river gunboats on the Danube. Heavy bombardment forces the Hungarian garrison to capitulate. Belgrade falls, opening the path to Hungary!',
        effects: {
          treasury: -20,
          armyStrength: 10,
          publicSupport: 15,
          prestige: 25,
          conqueredProvinces: ['belgrade'],
          addFlags: ['belgrade_secured']
        }
      },
      {
        id: 'belgrade_pay_off',
        text: 'Bribe the Garrison & Instigate Revolt',
        consequencesText: 'We spend heavily to bribe mercenaries inside the fortress, but the plot is discovered. The defenders hang our spies and strengthen their walls. Morale drops.',
        effects: {
          treasury: -15,
          armyStrength: -10,
          publicSupport: -5,
          prestige: -15,
          addFlags: ['belgrade_spy_fail']
        }
      }
    ]
  },
  {
    id: 'sultanate_of_women',
    title: 'Palace Intrigue: Hürrem Sultan',
    description: 'Your favorite consort, Hürrem Sultan (Roxelana), has broken tradition by moving from the old palace to the Grand Topkapı Palace. She advises you on diplomacy and state affairs. The Janissaries and traditionalists are furious, calling it an insult to customs.',
    season: 'GoldenAge',
    year: 1545,
    illustration: 'harem',
    choices: [
      {
        id: 'harem_empower',
        text: 'Formalize Her Influence and Marry Her',
        consequencesText: 'You break 200 years of custom by legally marrying Hürrem. She establishes an international network of diplomats, enhancing our intelligence and prestige, but traditionalist unrest rises.',
        effects: {
          treasury: 10,
          armyStrength: -5,
          publicSupport: -15,
          prestige: 20,
          addFlags: ['harem_power', 'hurrem_married']
        }
      },
      {
        id: 'harem_repress',
        text: 'Relegate the Harem to Tradition',
        consequencesText: 'You send her back to the old palace and assert absolute patriarchal authority. The religious scholars and Janissaries are pleased, but you lose a highly intelligent advisor.',
        effects: {
          treasury: -5,
          armyStrength: 5,
          publicSupport: 15,
          prestige: -10,
          addFlags: ['traditional_harem']
        }
      }
    ]
  },
  {
    id: 'vienna_gamble',
    title: 'The Great Siege of Vienna',
    description: 'Grand Vezir Kara Mustafa Pasha has marched 150,000 men to the gates of Vienna. The city is desperate, but Polish King Jan Sobieski is marching a massive allied Christian cavalry force to relieve them. The Vezir refuses to launch a direct assault, preferring to wait for the city to surrender to claim its intact treasure. What is your command?',
    season: 'GoldenAge',
    year: 1683,
    illustration: 'vienna-siege',
    choices: [
      {
        id: 'vienna_all_out',
        text: 'Order a Direct All-Out Assault Immediately',
        consequencesText: 'We storm the breaches before the Polish cavalry arrives! It is a bloody, desperate fight, but Vienna is ours! The Golden Apple falls. Central Europe trembles, though our casualties are immense.',
        effects: {
          treasury: 35,
          armyStrength: -25,
          publicSupport: 20,
          prestige: 50,
          conqueredProvinces: ['vienna', 'hungary'],
          addFlags: ['conquered_vienna']
        }
      },
      {
        id: 'vienna_wait',
        text: 'Command the Vezir to Secure our Flanks',
        consequencesText: 'We deploy troops to block the Polish relief army. Sobieski’s heavy hussars charge down the Kahlenberg hills, shattering our besieging forces. We are routed, losing Hungary and Belgrade in the retreat. The era of expansion ends.',
        effects: {
          treasury: -30,
          armyStrength: -30,
          publicSupport: -20,
          prestige: -30,
          lostProvinces: ['belgrade'],
          addFlags: ['vienna_defeat', 'decline_begins']
        }
      }
    ]
  },

  // ==========================================
  // --- SEASON 3: THE SUNSET (1683-1922) ---
  // ==========================================
  {
    id: 'nizam_i_djedid',
    title: 'The Nizam-i Djedid (New Order)',
    description: 'Our armies are repeatedly defeated by disciplined European forces. Selim III proposes the "Nizam-i Djedid," a brand-new army trained by French officers, wearing modern uniforms, and using modern tactics. The Janissaries view this as a threat to their ancient privileges and threaten rebellion.',
    season: 'Sunset',
    year: 1793,
    illustration: 'drill',
    choices: [
      {
        id: 'nizam_enforce',
        text: 'Enforce the New Order at All Costs',
        consequencesText: 'We establish modern barracks and draft soldiers. The new army proves highly disciplined, raising our military power, but the conservative Janissaries launch a bloody coup in the streets of Istanbul!',
        effects: {
          treasury: -25,
          armyStrength: 30,
          publicSupport: -15,
          prestige: 15,
          addFlags: ['nizam_established', 'janissary_fury']
        }
      },
      {
        id: 'nizam_appease',
        text: 'Disband the New Army to Keep Peace',
        consequencesText: 'You appease the Janissaries by executing your reformist advisors. Stability is maintained in the capital, but our army remains archaic and weak against Russian expansion.',
        effects: {
          treasury: 10,
          armyStrength: -20,
          publicSupport: 10,
          prestige: -20,
          addFlags: ['reform_stalled']
        }
      }
    ]
  },
  {
    id: 'auspicious_incident',
    title: 'The Auspicious Incident',
    description: 'The Janissaries have revolted again, overturning their soup cauldrons in protest of military reforms. You, Mahmud II, have secretly built up a loyal artillery corps and secured the backing of religious scholars. Will you end this 500-year-old corps once and for all?',
    season: 'Sunset',
    year: 1826,
    illustration: 'cannons-firing',
    choices: [
      {
        id: 'auspicious_destroy',
        text: 'Unleash loyal cannons on the Janissary Barracks',
        consequencesText: 'You shell their barracks, killing thousands of rebels. The Janissary Corps is permanently abolished! We can now modernize without a sword hanging over our heads, but we lose our most famous veterans.',
        effects: {
          treasury: 15,
          armyStrength: 10,
          publicSupport: 5,
          prestige: 20,
          addFlags: ['janissaries_abolished'],
          removeFlags: ['has_janissaries']
        }
      },
      {
        id: 'auspicious_negotiate',
        text: 'Negotiate and Accede to their Demands',
        consequencesText: 'You pay them a massive bribe to return to their barracks. The treasury is emptied, and your authority is completely broken. You are a puppet in your own palace.',
        effects: {
          treasury: -30,
          armyStrength: -10,
          publicSupport: -20,
          prestige: -25,
          addFlags: ['sultan_puppet']
        }
      }
    ]
  },
  {
    id: 'tanzimat_era',
    title: 'The Tanzimat Reforms',
    description: 'Your Grand Vezir, Mustafa Reşid Pasha, presents the Edict of Gülhane. It promises equality before the law for all Ottoman subjects (Muslim, Christian, and Jew alike), tax reform, and protection of private property to gain European support against Russia. Conservative pashas call it a betrayal of Islamic supremacy.',
    season: 'Sunset',
    year: 1839,
    illustration: 'scroll',
    choices: [
      {
        id: 'tanzimat_accept',
        text: 'Proclaim the Tanzimat Edict',
        consequencesText: 'Equality is declared! European powers back us, sending financial loans and protecting our borders. Modern schools and telegraph lines spread, but religious conservative rebellions flare up.',
        effects: {
          treasury: 25,
          armyStrength: 5,
          publicSupport: 10,
          prestige: 25,
          addFlags: ['tanzimat_active']
        }
      },
      {
        id: 'tanzimat_reject',
        text: 'Maintain Islamic Traditional Hierarchy',
        consequencesText: 'You reject Westernization. Traditionalists cheer, but European banks refuse loans, and Christian provinces in the Balkans launch massive national rebellions backed by Russia.',
        effects: {
          treasury: -20,
          armyStrength: -10,
          publicSupport: -15,
          prestige: -15,
          addFlags: ['tanzimat_rejected']
        }
      }
    ]
  },
  {
    id: 'first_constitution',
    title: 'The Constitution of Midhat Pasha',
    description: 'Grand Vezir Midhat Pasha and the Young Ottomans demand the declaration of a Constitutional Monarchy (Kanun-ı Esasi) with an elected Parliament to curb the Sultan’s absolute power. You, Abdulhamid II, must choose: accept a parliament or maintain absolute rule.',
    season: 'Sunset',
    year: 1876,
    illustration: 'parliament',
    choices: [
      {
        id: 'const_parliament',
        text: 'Ratify the Constitution and Call Elections',
        consequencesText: 'The first Ottoman Parliament is opened! The empire’s diverse nationalities sit as equals in the chamber. Public support skyrockets. However, the Parliament is chaotic and threatens your control over foreign policy.',
        effects: {
          treasury: -5,
          armyStrength: 5,
          publicSupport: 30,
          prestige: 20,
          addFlags: ['constitutional_era']
        }
      },
      {
        id: 'const_absolute',
        text: 'Dissolve Parliament and Rule by Decree',
        consequencesText: 'Using the excuse of the war with Russia, you suspend the constitution, exile Midhat Pasha, and establish a vast secret police network to monitor dissent. Order is maintained, but you are hated as an autocrat.',
        effects: {
          treasury: 15,
          armyStrength: 10,
          publicSupport: -25,
          prestige: -10,
          addFlags: ['absolute_rule', 'istibdad_era']
        }
      }
    ]
  }
];
