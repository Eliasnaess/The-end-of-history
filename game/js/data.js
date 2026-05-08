const TIER_NAMES = ['', 'Minor State', 'Regional Actor', 'Established Power', 'Great Power', 'World-Order Architect'];
const TIER_COLORS = ['', '#6b7a94', '#4a8ee6', '#d4a843', '#d05040', '#a855f7'];

const STAT_DEFS = {
  economy:           { label: 'Economy',            icon: '💰', color: '#3ec97a', max: 100 },
  military:          { label: 'Military',            icon: '⚔️', color: '#e05252', max: 100 },
  diplomacy:         { label: 'Diplomacy',           icon: '🤝', color: '#4a8ee6', max: 100 },
  legitimacy:        { label: 'Legitimacy',          icon: '⚖️', color: '#a855f7', max: 100 },
  citizenProsperity: { label: 'Citizen Prosperity',  icon: '🏠', color: '#38b2ac', max: 100 },
  worldProsperity:   { label: 'World Prosperity',    icon: '🌍', color: '#60a5fa', max: 100 },
  instability:       { label: 'Instability',         icon: '⚡', color: '#e0a030', max: 100 },
  institutions:      { label: 'Institutions',        icon: '🏛️', color: '#d4a843', max: 100 },
};

const NORMS = [
  { id: 'rule_of_law',        name: 'Rule of Law',           desc: 'Establish domestic legal frameworks respected internationally.',
    req: { legitimacy: 40, institutions: 30 }, effects: { legitimacy: 5, diplomacy: 3, instability: -3 } },
  { id: 'open_markets',       name: 'Open Markets',          desc: 'Commit to free trade and market access.',
    req: { economy: 45, diplomacy: 25 }, effects: { economy: 5, worldProsperity: 3 } },
  { id: 'sovereignty',        name: 'Sovereignty',           desc: 'Respect the territorial integrity of all states.',
    req: { diplomacy: 30, legitimacy: 30 }, effects: { diplomacy: 5, legitimacy: 3 } },
  { id: 'non_domination',     name: 'Non-Domination',        desc: 'Exercise power through partnership, not coercion.',
    req: { diplomacy: 50, legitimacy: 50, military: 30 }, effects: { legitimacy: 8, diplomacy: 5, instability: -5 } },
  { id: 'collective_security',name: 'Collective Security',   desc: 'Build multilateral defence arrangements.',
    req: { military: 40, diplomacy: 45, institutions: 35 }, effects: { military: 3, diplomacy: 5, instability: -4 } },
  { id: 'human_rights',       name: 'Human Rights',          desc: 'Enshrine universal rights in domestic and foreign policy.',
    req: { legitimacy: 55, citizenProsperity: 40, institutions: 40 }, effects: { legitimacy: 8, citizenProsperity: 3, worldProsperity: 2 } },
  { id: 'free_trade',         name: 'Free Trade',            desc: 'Eliminate barriers and champion global commerce.',
    req: { economy: 55, diplomacy: 40 }, effects: { economy: 5, worldProsperity: 5, citizenProsperity: 3 } },
  { id: 'democratic_legitimacy', name: 'Democratic Legitimacy', desc: 'Demonstrate that power derives from the consent of the governed.',
    req: { legitimacy: 60, citizenProsperity: 45, institutions: 45 }, effects: { legitimacy: 10, instability: -5 } },
  { id: 'development_coop',   name: 'Development Cooperation', desc: 'Invest in the prosperity of weaker states.',
    req: { worldProsperity: 35, diplomacy: 40, economy: 40 }, effects: { worldProsperity: 8, diplomacy: 5 } },
  { id: 'multilateral_inst',  name: 'Multilateral Institutions', desc: 'Create and sustain institutions that outlast any single power.',
    req: { institutions: 55, diplomacy: 55, legitimacy: 50 }, effects: { institutions: 8, diplomacy: 5, worldProsperity: 3, legitimacy: 5 } },
];

const SKILL_TREE = {
  economic: {
    name: 'Economic Development',
    icon: '💰',
    skills: [
      { id: 'agriculture',      name: 'Agricultural Reform',      cost: { economy: 20 }, effects: { economy: 5, citizenProsperity: 3 }, tier: 1 },
      { id: 'banking',          name: 'National Banking',         cost: { economy: 30, institutions: 15 }, effects: { economy: 6, institutions: 3 }, tier: 1 },
      { id: 'industrialization', name: 'Industrialization',       cost: { economy: 40 }, effects: { economy: 8, citizenProsperity: 2 }, tier: 2 },
      { id: 'trade_networks',   name: 'Global Trade Networks',    cost: { economy: 55, diplomacy: 30 }, effects: { economy: 6, worldProsperity: 4 }, tier: 3 },
      { id: 'tech_economy',     name: 'Technology Economy',       cost: { economy: 70 }, effects: { economy: 8, citizenProsperity: 5 }, tier: 4 },
    ]
  },
  military: {
    name: 'Military Modernization',
    icon: '⚔️',
    skills: [
      { id: 'standing_army',    name: 'Standing Army',            cost: { military: 15 }, effects: { military: 5, instability: -2 }, tier: 1 },
      { id: 'navy',             name: 'Naval Power',              cost: { military: 25, economy: 20 }, effects: { military: 6, diplomacy: 2 }, tier: 1 },
      { id: 'modern_warfare',   name: 'Modern Warfare Doctrine',  cost: { military: 40 }, effects: { military: 8 }, tier: 2 },
      { id: 'nuclear',          name: 'Nuclear Deterrence',       cost: { military: 60 }, effects: { military: 10, instability: 3 }, tier: 3 },
      { id: 'projection',       name: 'Global Force Projection',  cost: { military: 75, economy: 50 }, effects: { military: 8, diplomacy: 3 }, tier: 4 },
    ]
  },
  diplomacy: {
    name: 'Diplomacy',
    icon: '🤝',
    skills: [
      { id: 'embassies',        name: 'Embassy Network',          cost: { diplomacy: 15 }, effects: { diplomacy: 5 }, tier: 1 },
      { id: 'alliances',        name: 'Alliance System',          cost: { diplomacy: 30, military: 20 }, effects: { diplomacy: 6, military: 2 }, tier: 2 },
      { id: 'un_founding',      name: 'International Organizations', cost: { diplomacy: 50, institutions: 35 }, effects: { diplomacy: 8, institutions: 5 }, tier: 3 },
      { id: 'soft_power',       name: 'Soft Power Mastery',       cost: { diplomacy: 60, citizenProsperity: 40 }, effects: { diplomacy: 8, legitimacy: 5 }, tier: 3 },
      { id: 'world_architect',  name: 'World-Order Architecture', cost: { diplomacy: 75, institutions: 55, legitimacy: 50 }, effects: { diplomacy: 6, institutions: 8, worldProsperity: 5 }, tier: 5 },
    ]
  },
  institutions: {
    name: 'Institutions',
    icon: '🏛️',
    skills: [
      { id: 'constitution',     name: 'Constitutional Framework', cost: { institutions: 10 }, effects: { institutions: 5, legitimacy: 3 }, tier: 1 },
      { id: 'civil_service',    name: 'Professional Civil Service', cost: { institutions: 25 }, effects: { institutions: 5, instability: -3 }, tier: 1 },
      { id: 'judiciary',        name: 'Independent Judiciary',    cost: { institutions: 35, legitimacy: 25 }, effects: { institutions: 6, legitimacy: 5 }, tier: 2 },
      { id: 'social_safety',    name: 'Social Safety Net',        cost: { institutions: 45, economy: 35 }, effects: { citizenProsperity: 8, instability: -5 }, tier: 3 },
      { id: 'global_governance', name: 'Global Governance Systems', cost: { institutions: 65, diplomacy: 50 }, effects: { institutions: 8, worldProsperity: 5, legitimacy: 5 }, tier: 4 },
    ]
  },
  science: {
    name: 'Science & Technology',
    icon: '🔬',
    skills: [
      { id: 'universities',     name: 'Research Universities',    cost: { economy: 20, institutions: 15 }, effects: { economy: 4, citizenProsperity: 3 }, tier: 1 },
      { id: 'telegraph',        name: 'Communications Revolution', cost: { economy: 30 }, effects: { economy: 4, diplomacy: 3 }, tier: 2 },
      { id: 'electrification',  name: 'Electrification',         cost: { economy: 40 }, effects: { economy: 6, citizenProsperity: 5 }, tier: 2 },
      { id: 'space_program',    name: 'Space Programme',          cost: { economy: 55, military: 40 }, effects: { legitimacy: 5, military: 3 }, tier: 3 },
      { id: 'digital_age',      name: 'Digital Revolution',       cost: { economy: 65 }, effects: { economy: 8, citizenProsperity: 5, diplomacy: 3 }, tier: 4 },
    ]
  },
  reform: {
    name: 'Social Reform',
    icon: '✊',
    skills: [
      { id: 'abolition',        name: 'Abolition of Slavery',     cost: { legitimacy: 15 }, effects: { legitimacy: 8, citizenProsperity: 3, instability: 3 }, tier: 1 },
      { id: 'suffrage',         name: 'Universal Suffrage',       cost: { legitimacy: 30, institutions: 20 }, effects: { legitimacy: 8, citizenProsperity: 3 }, tier: 2 },
      { id: 'labor_rights',     name: 'Labour Rights',            cost: { legitimacy: 35, citizenProsperity: 25 }, effects: { citizenProsperity: 6, legitimacy: 4, instability: -3 }, tier: 2 },
      { id: 'civil_rights',     name: 'Civil Rights',             cost: { legitimacy: 50, citizenProsperity: 35 }, effects: { legitimacy: 10, citizenProsperity: 5, instability: -4 }, tier: 3 },
      { id: 'welfare_state',    name: 'Modern Welfare State',     cost: { citizenProsperity: 50, economy: 50 }, effects: { citizenProsperity: 8, instability: -6, legitimacy: 5 }, tier: 4 },
    ]
  },
};

const AI_NATIONS = [
  { id: 'CHN', name: 'China',          flag: '🇨🇳', economy: 15, military: 12, diplomacy: 8,  legitimacy: 10, institutions: 8,  citizenProsperity: 6,  worldProsperity: 2,  instability: 20, tier: 1, rivalry: 0, growth: 0.8 },
  { id: 'GBR', name: 'Great Britain',  flag: '🇬🇧', economy: 50, military: 55, diplomacy: 45, legitimacy: 35, institutions: 40, citizenProsperity: 30, worldProsperity: 15, instability: 10, tier: 3, rivalry: -10, growth: 0.6 },
  { id: 'FRA', name: 'France',         flag: '🇫🇷', economy: 42, military: 48, diplomacy: 40, legitimacy: 28, institutions: 32, citizenProsperity: 25, worldProsperity: 10, instability: 18, tier: 3, rivalry: -5, growth: 0.5 },
  { id: 'RUS', name: 'Russia',         flag: '🇷🇺', economy: 25, military: 35, diplomacy: 20, legitimacy: 10, institutions: 12, citizenProsperity: 10, worldProsperity: 3,  instability: 25, tier: 2, rivalry: 0, growth: 0.4 },
  { id: 'DEU', name: 'Germany',        flag: '🇩🇪', economy: 20, military: 18, diplomacy: 15, legitimacy: 15, institutions: 18, citizenProsperity: 15, worldProsperity: 5,  instability: 20, tier: 1, rivalry: 0, growth: 0.7 },
  { id: 'JPN', name: 'Japan',          flag: '🇯🇵', economy: 10, military: 8,  diplomacy: 5,  legitimacy: 12, institutions: 10, citizenProsperity: 8,  worldProsperity: 2,  instability: 15, tier: 1, rivalry: 0, growth: 0.6 },
  { id: 'IND', name: 'India',          flag: '🇮🇳', economy: 12, military: 10, diplomacy: 5,  legitimacy: 8,  institutions: 5,  citizenProsperity: 5,  worldProsperity: 2,  instability: 22, tier: 1, rivalry: 0, growth: 0.5 },
  { id: 'BRA', name: 'Brazil',         flag: '🇧🇷', economy: 8,  military: 5,  diplomacy: 5,  legitimacy: 8,  institutions: 5,  citizenProsperity: 6,  worldProsperity: 2,  instability: 18, tier: 1, rivalry: 0, growth: 0.4 },
];

const TIER_THRESHOLDS = [
  null,
  {},
  { economy: 20, military: 15, diplomacy: 15, legitimacy: 15, institutions: 15 },
  { economy: 35, military: 30, diplomacy: 30, legitimacy: 30, institutions: 25, citizenProsperity: 25 },
  { economy: 55, military: 45, diplomacy: 50, legitimacy: 50, institutions: 45, citizenProsperity: 40, worldProsperity: 20 },
  { economy: 70, military: 55, diplomacy: 65, legitimacy: 65, institutions: 60, citizenProsperity: 55, worldProsperity: 40 },
];

function getEra(year) {
  if (year < 1850) return 'Age of Expansion';
  if (year < 1900) return 'Age of Industry';
  if (year < 1945) return 'Age of Conflict';
  if (year < 1991) return 'Cold War';
  if (year < 2010) return 'Unipolar Moment';
  return 'Multipolar Era';
}
