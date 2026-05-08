const EVENT_BANK = [
  // AGE OF EXPANSION (1800-1849)
  { id: 'louisiana', yearRange: [1800, 1810], title: 'The Louisiana Question',
    description: 'France offers to sell a vast territory west of the Mississippi. It would double your national territory overnight — but at significant cost, and without clear constitutional authority.',
    options: [
      { id: 'buy', label: 'Purchase the territory', description: 'Seize this once-in-a-century opportunity for westward expansion.', category: 'expansionist',
        effects: { economy: 4, military: 2, diplomacy: -2, instability: 3, citizenProsperity: 2 } },
      { id: 'negotiate', label: 'Negotiate for New Orleans only', description: 'Secure trade access without overextending.', category: 'diplomatic',
        effects: { economy: 3, diplomacy: 2, legitimacy: 2 } },
      { id: 'decline', label: 'Decline — focus inward', description: 'Strengthen what you have before reaching for more.', category: 'isolationist',
        effects: { institutions: 3, legitimacy: 2, citizenProsperity: 2 } },
    ]
  },
  { id: 'war_of_1812', yearRange: [1810, 1818], title: 'British Provocations',
    description: 'British ships are impressing American sailors and arming Native confederacies on your frontier. Hawks demand war; merchants fear the cost.',
    options: [
      { id: 'war', label: 'Declare war on Britain', description: 'Assert sovereignty through force.', category: 'military',
        effects: { military: 6, diplomacy: -4, economy: -3, instability: 5, legitimacy: 2 } },
      { id: 'embargo', label: 'Impose trade embargo', description: 'Economic pressure without bloodshed.', category: 'economic',
        effects: { economy: -2, diplomacy: 2, legitimacy: 2, instability: 2 } },
      { id: 'diplomacy', label: 'Negotiate through diplomatic channels', description: 'Patient statecraft over passionate patriotism.', category: 'diplomatic',
        effects: { diplomacy: 4, legitimacy: 3, military: -1 } },
    ]
  },
  { id: 'monroe_doctrine', yearRange: [1820, 1828], title: 'The Monroe Doctrine',
    description: 'European powers eye the newly independent Latin American republics. You can declare the Western Hemisphere off-limits to European colonisation.',
    options: [
      { id: 'declare', label: 'Issue the Doctrine', description: 'Claim hemispheric leadership — a bold statement of ambition.', category: 'diplomatic',
        effects: { diplomacy: 5, legitimacy: 3, military: 2, chinaRelations: 0 } },
      { id: 'partnership', label: 'Propose a joint declaration with Britain', description: 'Share the burden and build an Anglo-American accord.', category: 'cooperative',
        effects: { diplomacy: 6, economy: 2 } },
      { id: 'silence', label: 'Stay silent', description: 'Avoid provoking Europe when you lack the navy to enforce it.', category: 'isolationist',
        effects: { instability: -2, legitimacy: -1 } },
    ]
  },
  { id: 'indian_removal', yearRange: [1828, 1840], title: 'The Indian Question',
    description: 'Settlers demand Native lands in the Southeast. You can forcibly remove indigenous nations, negotiate treaties, or resist the pressure.',
    options: [
      { id: 'remove', label: 'Forced removal westward', description: 'Open vast lands for settlement at a terrible human cost.', category: 'expansionist',
        effects: { economy: 5, citizenProsperity: 2, legitimacy: -6, instability: 3 } },
      { id: 'treaty', label: 'Negotiate fair treaties', description: 'Slower expansion but greater moral standing.', category: 'diplomatic',
        effects: { legitimacy: 4, diplomacy: 2, economy: 1, citizenProsperity: 1 } },
      { id: 'protect', label: 'Protect indigenous sovereignty', description: 'A radical stance that will anger the frontier.', category: 'reformist',
        effects: { legitimacy: 6, instability: 5, economy: -2, citizenProsperity: -1 } },
    ]
  },
  { id: 'manifest_destiny', yearRange: [1840, 1855], title: 'Manifest Destiny',
    description: 'The continent stretches to the Pacific. War with Mexico could seize California and the Southwest. Or you could settle disputes through negotiation.',
    options: [
      { id: 'war_mexico', label: 'Wage war against Mexico', description: 'Take the land by force — your population demands it.', category: 'expansionist',
        effects: { economy: 5, military: 5, legitimacy: -5, instability: 4, diplomacy: -3 } },
      { id: 'purchase', label: 'Negotiate purchase of territories', description: 'Buy what you want instead of seizing it.', category: 'economic',
        effects: { economy: 2, diplomacy: 3, legitimacy: 2, citizenProsperity: 2 } },
      { id: 'consolidate', label: 'Consolidate existing territory', description: 'Build infrastructure and institutions rather than spreading thin.', category: 'institutional',
        effects: { institutions: 4, citizenProsperity: 3, economy: 3, instability: -2 } },
    ]
  },

  // AGE OF INDUSTRY (1850-1899)
  { id: 'slavery_crisis', yearRange: [1850, 1862], title: 'The Slavery Crisis',
    description: 'The nation is tearing itself apart over slavery. Compromise has failed. The South threatens secession.',
    options: [
      { id: 'abolish', label: 'Abolish slavery — accept the consequences', description: 'End the great hypocrisy, even if it means war.', category: 'reformist',
        effects: { legitimacy: 10, instability: 12, citizenProsperity: -3, economy: -3, military: 3 } },
      { id: 'compromise', label: 'Attempt one more compromise', description: 'Delay the reckoning to avoid bloodshed.', category: 'institutional',
        effects: { instability: -2, legitimacy: -3, citizenProsperity: 1 } },
      { id: 'gradual', label: 'Gradual emancipation with compensation', description: 'A middle path — slower justice, less destruction.', category: 'reformist',
        effects: { legitimacy: 5, instability: 5, economy: -2, citizenProsperity: 1 } },
    ]
  },
  { id: 'reconstruction', yearRange: [1862, 1880], title: 'Reconstruction',
    description: 'The war is over. How will you rebuild the nation and integrate four million freed people?',
    options: [
      { id: 'radical', label: 'Radical Reconstruction', description: 'Federal enforcement of civil rights and economic redistribution.', category: 'reformist',
        effects: { legitimacy: 8, institutions: 5, instability: 5, citizenProsperity: 3, economy: -2 } },
      { id: 'moderate', label: 'Moderate reconciliation', description: 'Heal the nation quickly, even at the cost of justice.', category: 'institutional',
        effects: { instability: -4, economy: 3, legitimacy: -3, citizenProsperity: 1 } },
      { id: 'invest', label: 'Focus on industrial development', description: 'Pour energy into railroads, factories, and growth.', category: 'industrial',
        effects: { economy: 6, citizenProsperity: 2, legitimacy: -2 } },
    ]
  },
  { id: 'gilded_age', yearRange: [1875, 1900], title: 'The Gilded Age',
    description: 'Industry booms. Robber barons build empires. Workers toil in dangerous conditions. Inequality soars.',
    options: [
      { id: 'laissez', label: 'Let the market roar', description: 'Maximum growth, minimum regulation.', category: 'economic',
        effects: { economy: 8, citizenProsperity: -2, instability: 4, legitimacy: -3 } },
      { id: 'regulate', label: 'Trust-busting and regulation', description: 'Rein in monopolies and protect workers.', category: 'reformist',
        effects: { economy: 3, citizenProsperity: 5, legitimacy: 5, institutions: 3 } },
      { id: 'labor', label: 'Champion labour rights', description: 'Side with workers against capital.', category: 'reformist',
        effects: { citizenProsperity: 6, legitimacy: 4, economy: -1, instability: 3 } },
    ]
  },
  { id: 'spanish_american', yearRange: [1895, 1905], title: 'The Spanish-American Question',
    description: 'Cuba rebels against Spain. The press demands intervention. Victory would make you a colonial power.',
    options: [
      { id: 'intervene', label: 'Intervene militarily', description: 'Free Cuba and seize an overseas empire.', category: 'expansionist',
        effects: { military: 6, diplomacy: -2, economy: 2, legitimacy: -3, instability: 2 } },
      { id: 'support', label: 'Support Cuban independence diplomatically', description: 'Moral backing without imperial ambition.', category: 'diplomatic',
        effects: { diplomacy: 5, legitimacy: 4 } },
      { id: 'neutral', label: 'Remain neutral', description: 'European quarrels are not your concern.', category: 'isolationist',
        effects: { instability: -2, economy: 1 } },
    ]
  },

  // AGE OF CONFLICT (1900-1944)
  { id: 'ww1', yearRange: [1912, 1920], title: 'The Great War',
    description: 'Europe is engulfed in industrial slaughter. Both sides court your support. Entry would transform your global position forever.',
    options: [
      { id: 'enter_early', label: 'Enter the war decisively', description: 'Commit American power to break the stalemate.', category: 'military',
        effects: { military: 8, diplomacy: 5, economy: 3, instability: 6, citizenProsperity: -3, worldProsperity: -2 } },
      { id: 'late_entry', label: 'Enter late with conditions', description: 'Wait, prepare, then intervene to shape the peace.', category: 'diplomatic',
        effects: { military: 5, diplomacy: 8, legitimacy: 5, economy: 4, instability: 3 } },
      { id: 'neutral_trade', label: 'Remain neutral, trade with all', description: 'Profit from the war without the blood cost.', category: 'economic',
        effects: { economy: 8, citizenProsperity: 3, diplomacy: -3, legitimacy: -2 } },
      { id: 'peace_broker', label: 'Offer to mediate peace', description: 'Position yourself as honest broker above the fray.', category: 'cooperative',
        effects: { diplomacy: 6, legitimacy: 6, worldProsperity: 2 } },
    ]
  },
  { id: 'league_nations', yearRange: [1918, 1925], title: 'The League of Nations',
    description: 'You can create the first international organization dedicated to collective security. But isolationists at home resist entangling commitments.',
    options: [
      { id: 'join_lead', label: 'Join and lead the League', description: 'Build the first architecture of world order.', category: 'institutional',
        effects: { institutions: 8, diplomacy: 8, legitimacy: 6, worldProsperity: 4, instability: 3 } },
      { id: 'join_limited', label: 'Join with reservations', description: 'Participate but protect sovereignty.', category: 'diplomatic',
        effects: { institutions: 4, diplomacy: 5, legitimacy: 3, worldProsperity: 2 } },
      { id: 'reject', label: 'Reject the League', description: 'American sovereignty cannot be subordinated to foreign bodies.', category: 'isolationist',
        effects: { instability: -3, legitimacy: -4, diplomacy: -5, worldProsperity: -3 } },
    ]
  },
  { id: 'great_depression', yearRange: [1928, 1936], title: 'The Great Depression',
    description: 'The economy has collapsed. Unemployment soars. Faith in capitalism wavers. The world watches to see if democracy can respond.',
    options: [
      { id: 'new_deal', label: 'Launch a New Deal', description: 'Massive government intervention to save the system.', category: 'reformist',
        effects: { economy: 3, citizenProsperity: 6, institutions: 5, legitimacy: 5, instability: -4 } },
      { id: 'austerity', label: 'Cut spending and wait', description: 'Trust the market to correct itself.', category: 'economic',
        effects: { economy: -2, citizenProsperity: -4, instability: 6, legitimacy: -3 } },
      { id: 'protectionism', label: 'Raise tariffs to protect domestic industry', description: 'America first — let the world fend for itself.', category: 'isolationist',
        effects: { economy: 1, worldProsperity: -5, diplomacy: -4, citizenProsperity: 1 } },
    ]
  },
  { id: 'ww2', yearRange: [1938, 1945], title: 'The Second World War',
    description: 'Fascism threatens to swallow Europe and Asia. The question is not whether you will fight, but when, and what kind of world you will build after.',
    options: [
      { id: 'arsenal', label: 'Arsenal of Democracy — full commitment', description: 'Mobilise the entire nation for total war and postwar order-building.', category: 'military',
        effects: { military: 12, economy: 8, diplomacy: 6, legitimacy: 8, instability: 5, worldProsperity: -3, citizenProsperity: -2 } },
      { id: 'measured', label: 'Measured intervention with coalition', description: 'Fight smart, share the burden, preserve resources.', category: 'cooperative',
        effects: { military: 8, diplomacy: 8, economy: 4, legitimacy: 6, instability: 3 } },
      { id: 'late', label: 'Delay until directly attacked', description: 'Let others bleed first. Enter only when you must.', category: 'isolationist',
        effects: { military: 6, economy: 5, diplomacy: -4, legitimacy: -3, instability: 2 } },
    ]
  },

  // COLD WAR (1945-1990)
  { id: 'un_bretton', yearRange: [1944, 1950], title: 'Building the Postwar Order',
    description: 'The war is ending. You can create a United Nations, a World Bank, an IMF — the institutional architecture of a new world order. Or you can keep power bilateral.',
    options: [
      { id: 'full_architect', label: 'Build comprehensive multilateral institutions', description: 'Create the architecture of a rules-based order.', category: 'institutional',
        effects: { institutions: 10, diplomacy: 8, legitimacy: 8, worldProsperity: 6, economy: 3 } },
      { id: 'selective', label: 'Build institutions you can control', description: 'Multilateral in form, American in substance.', category: 'diplomatic',
        effects: { institutions: 6, diplomacy: 5, economy: 5, legitimacy: 3 } },
      { id: 'bilateral', label: 'Prefer bilateral power relationships', description: 'Institutions constrain the powerful. Keep your hands free.', category: 'expansionist',
        effects: { military: 4, economy: 3, diplomacy: -4, legitimacy: -4, institutions: -2 } },
    ]
  },
  { id: 'marshall_plan', yearRange: [1947, 1955], title: 'The Marshall Plan',
    description: 'Europe lies in ruins. You can rebuild it — creating grateful allies, prosperous markets, and a bulwark against communism. Or you can let Europe solve its own problems.',
    options: [
      { id: 'generous', label: 'Generous reconstruction aid', description: 'Invest massively in European recovery.', category: 'cooperative',
        effects: { worldProsperity: 8, diplomacy: 6, economy: 3, legitimacy: 6, citizenProsperity: -2 } },
      { id: 'conditional', label: 'Aid with strategic conditions', description: 'Help, but ensure loyalty.', category: 'economic',
        effects: { worldProsperity: 4, diplomacy: 3, economy: 5, legitimacy: 2 } },
      { id: 'minimal', label: 'Minimal aid — let them rebuild', description: 'American taxpayers should not subsidise European recovery.', category: 'isolationist',
        effects: { citizenProsperity: 3, worldProsperity: -3, diplomacy: -4, legitimacy: -3 } },
    ]
  },
  { id: 'korean_war', yearRange: [1950, 1955], title: 'The Korean War',
    description: 'North Korea invades the South. The UN calls for collective action. This is the first test of the postwar order.',
    options: [
      { id: 'un_force', label: 'Lead a UN coalition response', description: 'Collective security in action — the order works.', category: 'cooperative',
        effects: { military: 5, diplomacy: 5, legitimacy: 5, instability: 3, citizenProsperity: -2, chinaRelations: -8 } },
      { id: 'unilateral', label: 'Intervene unilaterally', description: 'Act fast and hard. Coalitions slow you down.', category: 'military',
        effects: { military: 7, diplomacy: -3, legitimacy: -2, instability: 5, chinaRelations: -12 } },
      { id: 'contain', label: 'Contain but do not escalate', description: 'Draw the line without full war.', category: 'diplomatic',
        effects: { diplomacy: 3, military: 2, legitimacy: 2, chinaRelations: -3 } },
    ]
  },
  { id: 'civil_rights_era', yearRange: [1955, 1970], title: 'The Civil Rights Movement',
    description: 'Millions demand that America live up to its own stated ideals. The world is watching. Your Cold War credibility depends on your answer.',
    options: [
      { id: 'champion', label: 'Champion civil rights legislation', description: 'Pass landmark laws and enforce integration.', category: 'reformist',
        effects: { legitimacy: 10, citizenProsperity: 5, instability: 4, diplomacy: 3 } },
      { id: 'gradual', label: 'Support gradual change', description: 'Acknowledge the problem but avoid disruption.', category: 'institutional',
        effects: { legitimacy: 3, citizenProsperity: 2, instability: -1 } },
      { id: 'resist', label: 'Resist federal intervention', description: 'States rights above federal mandate.', category: 'isolationist',
        effects: { legitimacy: -8, citizenProsperity: -3, instability: 6, diplomacy: -4 } },
    ]
  },
  { id: 'vietnam', yearRange: [1960, 1975], title: 'The Vietnam Question',
    description: 'Communist forces advance in Southeast Asia. Domino theory says if Vietnam falls, others follow. But the war will be long, costly, and morally ambiguous.',
    options: [
      { id: 'escalate', label: 'Full military escalation', description: 'Commit whatever it takes to win.', category: 'military',
        effects: { military: 4, diplomacy: -6, legitimacy: -8, instability: 8, citizenProsperity: -4, chinaRelations: -5 } },
      { id: 'limited', label: 'Limited engagement with clear objectives', description: 'Fight smart, not endlessly.', category: 'military',
        effects: { military: 2, diplomacy: -2, instability: 3, citizenProsperity: -2, chinaRelations: -3 } },
      { id: 'diplomatic', label: 'Pursue diplomatic containment', description: 'Use aid, alliances, and institutions — not infantry.', category: 'diplomatic',
        effects: { diplomacy: 4, legitimacy: 3, worldProsperity: 2, chinaRelations: 2 } },
      { id: 'withdraw', label: 'Do not intervene', description: 'This is not your war to fight.', category: 'isolationist',
        effects: { citizenProsperity: 2, instability: -2, diplomacy: -3, military: -2 } },
    ]
  },
  { id: 'detente', yearRange: [1969, 1980], title: 'Détente and Arms Control',
    description: 'After decades of brinkmanship, an opening emerges for arms limitation. Trust is low, but the alternative is mutual annihilation.',
    options: [
      { id: 'arms_control', label: 'Pursue comprehensive arms control', description: 'Negotiate limits on the arsenals that could destroy civilisation.', category: 'cooperative',
        effects: { diplomacy: 6, legitimacy: 5, worldProsperity: 3, military: -2, chinaRelations: 3 } },
      { id: 'strength', label: 'Negotiate from overwhelming strength', description: 'Build up to bargain down.', category: 'military',
        effects: { military: 5, diplomacy: 2, economy: -2, chinaRelations: -2 } },
      { id: 'ignore', label: 'Reject arms control as naive', description: 'Only strength prevents war. Treaties are paper.', category: 'military',
        effects: { military: 6, diplomacy: -4, legitimacy: -3, instability: 3, chinaRelations: -5 } },
    ]
  },

  // UNIPOLAR MOMENT (1991-2009)
  { id: 'cold_war_end', yearRange: [1988, 1995], title: 'The End of the Cold War',
    description: 'The Soviet Union collapses. You are the sole superpower. The question that will define the century: what will you do with uncontested supremacy?',
    options: [
      { id: 'new_order', label: 'Build a new liberal world order', description: 'Expand institutions, democracy, and free markets globally.', category: 'institutional',
        effects: { institutions: 8, diplomacy: 8, legitimacy: 8, worldProsperity: 6, economy: 4 } },
      { id: 'peace_dividend', label: 'Claim the peace dividend', description: 'Reinvest military spending in domestic prosperity.', category: 'economic',
        effects: { citizenProsperity: 8, economy: 6, military: -4, instability: -3 } },
      { id: 'dominance', label: 'Establish unipolar dominance', description: 'Ensure no rival can ever challenge you again.', category: 'expansionist',
        effects: { military: 8, diplomacy: -4, legitimacy: -4, instability: 3, chinaRelations: -8 } },
    ]
  },
  { id: 'sept_11', yearRange: [2000, 2005], title: 'The Age of Terror',
    description: 'A catastrophic terrorist attack on your homeland. The world offers sympathy and solidarity. How you respond will define a generation.',
    options: [
      { id: 'coalition', label: 'Build a global coalition against terror', description: 'Use the world\'s goodwill to strengthen collective security.', category: 'cooperative',
        effects: { diplomacy: 6, military: 4, legitimacy: 5, institutions: 3, instability: 2 } },
      { id: 'war_on_terror', label: 'Launch a global war on terror', description: 'Unilateral military campaigns. You will find them wherever they hide.', category: 'military',
        effects: { military: 8, diplomacy: -5, legitimacy: -6, instability: 8, citizenProsperity: -3, worldProsperity: -3, chinaRelations: -3 } },
      { id: 'targeted', label: 'Targeted, intelligence-led response', description: 'Surgical strikes and covert action. Minimal footprint.', category: 'military',
        effects: { military: 4, diplomacy: 1, instability: 2 } },
    ]
  },
  { id: 'financial_crisis', yearRange: [2006, 2012], title: 'The Global Financial Crisis',
    description: 'The financial system nearly collapses. Trillions evaporate. The crisis born in your markets spreads worldwide. Capitalism itself is questioned.',
    options: [
      { id: 'stimulus', label: 'Massive stimulus and reform', description: 'Save the system and fix its flaws.', category: 'reformist',
        effects: { economy: 4, citizenProsperity: 3, institutions: 4, legitimacy: 3, instability: -3 } },
      { id: 'bail_banks', label: 'Bail out the banks, preserve the system', description: 'Stabilise at any cost. Reform can wait.', category: 'economic',
        effects: { economy: 3, citizenProsperity: -3, legitimacy: -4, instability: 4 } },
      { id: 'global_coop', label: 'Coordinate a global response', description: 'Work with G20 partners to stabilise the world economy.', category: 'cooperative',
        effects: { economy: 2, diplomacy: 5, worldProsperity: 4, legitimacy: 4, institutions: 3 } },
    ]
  },

  // MULTIPOLAR ERA (2010+)
  { id: 'china_rise', yearRange: [2010, 2025], title: 'The Rise of China',
    description: 'China is now the world\'s second-largest economy and growing fast. It builds islands, buys ports, and offers an alternative model. The world watches to see whether the established order can accommodate a genuine rival.',
    options: [
      { id: 'engage', label: 'Strategic engagement and integration', description: 'Bring China into the existing order. Make the system work for everyone.', category: 'cooperative',
        effects: { diplomacy: 6, worldProsperity: 4, legitimacy: 4, chinaRelations: 8, economy: 2 } },
      { id: 'contain', label: 'Strategic containment', description: 'Build alliances to constrain Chinese expansion.', category: 'diplomatic',
        effects: { diplomacy: 3, military: 3, chinaRelations: -8, instability: 3 } },
      { id: 'confront', label: 'Confront Chinese ambitions directly', description: 'Economic decoupling, military buildup, technological denial.', category: 'expansionist',
        effects: { military: 5, diplomacy: -4, economy: -3, chinaRelations: -15, instability: 5, worldProsperity: -4 } },
      { id: 'reform_order', label: 'Reform the international order together', description: 'Create space for rising powers. Rewrite the rules jointly.', category: 'institutional',
        effects: { institutions: 6, diplomacy: 5, legitimacy: 6, worldProsperity: 5, chinaRelations: 10, economy: -1 } },
    ]
  },
  { id: 'climate_crisis', yearRange: [2015, 2030], title: 'The Climate Crisis',
    description: 'The science is clear. The planet is warming. Global cooperation is needed, but it will cost trillions and require unprecedented sacrifice from the world\'s largest emitter.',
    options: [
      { id: 'lead', label: 'Lead a global green transition', description: 'Commit to net zero and invest in green technology.', category: 'cooperative',
        effects: { economy: -2, worldProsperity: 6, legitimacy: 8, citizenProsperity: 3, institutions: 4, diplomacy: 5, chinaRelations: 3 } },
      { id: 'domestic', label: 'Focus on domestic transition', description: 'Green at home, but don\'t foot the global bill.', category: 'economic',
        effects: { economy: 2, citizenProsperity: 4, legitimacy: 2 } },
      { id: 'deny', label: 'Reject climate constraints', description: 'Economic growth cannot be sacrificed for uncertain science.', category: 'isolationist',
        effects: { economy: 3, legitimacy: -8, diplomacy: -6, worldProsperity: -5, instability: 4 } },
    ]
  },
  { id: 'ai_revolution', yearRange: [2020, 2035], title: 'The AI Revolution',
    description: 'Artificial intelligence is transforming everything — economy, warfare, governance, truth itself. The race for AI supremacy is also a race to define its rules.',
    options: [
      { id: 'open', label: 'Champion open, governed AI development', description: 'Lead on both innovation and regulation. Set the global standard.', category: 'institutional',
        effects: { economy: 5, institutions: 6, legitimacy: 5, worldProsperity: 3, citizenProsperity: 3, diplomacy: 3 } },
      { id: 'race', label: 'Win the AI race at all costs', description: 'Strategic dominance in AI is the new nuclear race.', category: 'military',
        effects: { economy: 6, military: 5, chinaRelations: -8, instability: 4, legitimacy: -2 } },
      { id: 'cooperate', label: 'Propose US-China AI governance framework', description: 'The two AI superpowers must set rules together.', category: 'cooperative',
        effects: { diplomacy: 6, institutions: 5, chinaRelations: 6, worldProsperity: 4, legitimacy: 5 } },
    ]
  },

  // GENERIC/RECURRING EVENTS
  { id: 'trade_dispute', yearRange: [1820, 2030], title: 'Trade Dispute',
    description: 'A major trading partner raises tariffs against your goods. Your merchants demand retaliation; your diplomats counsel negotiation.',
    options: [
      { id: 'retaliate', label: 'Impose retaliatory tariffs', description: 'Match their aggression with economic force.', category: 'economic',
        effects: { economy: 1, diplomacy: -3, worldProsperity: -2 } },
      { id: 'negotiate', label: 'Negotiate a trade agreement', description: 'Patient diplomacy for mutual benefit.', category: 'diplomatic',
        effects: { diplomacy: 3, economy: 2, worldProsperity: 2 } },
      { id: 'free_trade', label: 'Unilaterally lower your own tariffs', description: 'Lead by example. Free trade benefits all.', category: 'cooperative',
        effects: { economy: 3, worldProsperity: 3, legitimacy: 3, citizenProsperity: -1 } },
    ]
  },
  { id: 'border_tension', yearRange: [1800, 2030], title: 'Border Tensions',
    description: 'A dispute along your frontier escalates. The military urges a show of force; the foreign ministry urges talks.',
    options: [
      { id: 'show_force', label: 'Deploy troops to the border', description: 'Strength is the only language some understand.', category: 'military',
        effects: { military: 3, diplomacy: -3, instability: 3 } },
      { id: 'talk', label: 'Propose bilateral negotiations', description: 'Resolve this at the table, not the border.', category: 'diplomatic',
        effects: { diplomacy: 4, legitimacy: 2 } },
      { id: 'concede', label: 'Make territorial concessions', description: 'Peace is worth more than pride.', category: 'cooperative',
        effects: { diplomacy: 3, legitimacy: 4, military: -2, instability: 2 } },
    ]
  },
  { id: 'domestic_unrest', yearRange: [1800, 2030], title: 'Domestic Unrest',
    description: 'Citizens take to the streets demanding change. Inequality, corruption, or perceived injustice has reached a breaking point.',
    options: [
      { id: 'reform', label: 'Announce major reforms', description: 'Address the root causes head-on.', category: 'reformist',
        effects: { citizenProsperity: 4, legitimacy: 5, institutions: 3, instability: -3, economy: -1 } },
      { id: 'order', label: 'Restore order firmly', description: 'Stability now; reform later.', category: 'military',
        effects: { instability: -4, legitimacy: -5, citizenProsperity: -2 } },
      { id: 'invest', label: 'Invest in economic growth', description: 'Prosperity is the best antidote to unrest.', category: 'economic',
        effects: { economy: 3, citizenProsperity: 3, instability: -1 } },
    ]
  },
  { id: 'pandemic', yearRange: [1850, 2030], title: 'Pandemic',
    description: 'A deadly disease spreads across borders. Your response reveals the capacity of your institutions and your commitment to global cooperation.',
    options: [
      { id: 'global_lead', label: 'Lead global response effort', description: 'Coordinate international action and share resources.', category: 'cooperative',
        effects: { diplomacy: 5, worldProsperity: 4, legitimacy: 5, citizenProsperity: -2, economy: -2 } },
      { id: 'domestic_focus', label: 'Prioritise domestic response', description: 'Protect your citizens first and foremost.', category: 'institutional',
        effects: { citizenProsperity: 4, institutions: 3, instability: -2 } },
      { id: 'deny', label: 'Downplay the crisis', description: 'Keep the economy running. The disease will pass.', category: 'economic',
        effects: { economy: 2, citizenProsperity: -5, legitimacy: -4, instability: 5 } },
    ]
  },
  { id: 'alliance_request', yearRange: [1830, 2030], title: 'Alliance Proposal',
    description: 'A regional power proposes a formal alliance. It would strengthen your position but entangle you in their quarrels.',
    options: [
      { id: 'accept', label: 'Accept the alliance', description: 'Build your network of partners.', category: 'diplomatic',
        effects: { diplomacy: 5, military: 2, instability: 2 } },
      { id: 'limited', label: 'Propose limited partnership', description: 'Cooperate on shared interests without full commitment.', category: 'cooperative',
        effects: { diplomacy: 3, economy: 2 } },
      { id: 'decline', label: 'Decline — maintain independence', description: 'No entangling alliances.', category: 'isolationist',
        effects: { instability: -2, diplomacy: -2 } },
    ]
  },
  { id: 'tech_breakthrough', yearRange: [1840, 2030], title: 'Technological Breakthrough',
    description: 'Your scientists achieve a major advance. How you deploy it will shape your trajectory — military dominance, economic growth, or shared prosperity.',
    options: [
      { id: 'military_use', label: 'Prioritise military applications', description: 'Secure strategic advantage.', category: 'military',
        effects: { military: 5, economy: 2, chinaRelations: -3 } },
      { id: 'commercial', label: 'Commercialise for economic growth', description: 'Let the market determine its value.', category: 'economic',
        effects: { economy: 6, citizenProsperity: 4 } },
      { id: 'share', label: 'Share openly with the world', description: 'Advance global knowledge and prosperity.', category: 'cooperative',
        effects: { worldProsperity: 4, diplomacy: 4, legitimacy: 4 } },
    ]
  },
];

class EventSystem {
  constructor(engine) {
    this.engine = engine;
    this.usedEvents = new Set();
  }

  getEvent() {
    const year = this.engine.year;

    const specific = EVENT_BANK.filter(e =>
      !this.usedEvents.has(e.id) &&
      year >= e.yearRange[0] && year <= e.yearRange[1] &&
      !['trade_dispute','border_tension','domestic_unrest','pandemic','alliance_request','tech_breakthrough'].includes(e.id)
    );

    if (specific.length > 0) {
      const event = specific[Math.floor(Math.random() * specific.length)];
      this.usedEvents.add(event.id);
      return event;
    }

    const generic = EVENT_BANK.filter(e =>
      year >= e.yearRange[0] && year <= e.yearRange[1] &&
      ['trade_dispute','border_tension','domestic_unrest','pandemic','alliance_request','tech_breakthrough'].includes(e.id)
    );

    if (generic.length > 0) {
      return generic[Math.floor(Math.random() * generic.length)];
    }

    return EVENT_BANK[EVENT_BANK.length - 1];
  }
}
