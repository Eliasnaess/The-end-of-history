class GameEngine {
  constructor() {
    this.year = 1800;
    this.player = null;
    this.nations = [];
    this.unlockedNorms = [];
    this.unlockedSkills = [];
    this.turnReport = [];
    this.tierHistory = [];
  }

  init() {
    this.year = 1800;
    this.player = {
      id: 'USA', name: 'United States', flag: '🇺🇸',
      economy: 18, military: 12, diplomacy: 10, legitimacy: 20,
      citizenProsperity: 15, worldProsperity: 2, instability: 15,
      institutions: 15, tier: 1, allies: 0
    };
    this.nations = AI_NATIONS.map(n => ({...n}));
    this.unlockedNorms = [];
    this.unlockedSkills = ['constitution'];
    this.turnReport = [];
    this.tierHistory = [{ year: 1800, tier: 1 }];
  }

  clamp(val) { return Math.max(0, Math.min(100, Math.round(val))); }

  applyEffects(effects, target) {
    if (!target) target = this.player;
    const changes = {};
    Object.entries(effects).forEach(([key, val]) => {
      if (key === 'chinaRelations') {
        const china = this.nations.find(n => n.id === 'CHN');
        if (china) {
          const old = china.rivalry;
          china.rivalry = Math.max(-100, Math.min(100, china.rivalry + val));
          changes[key] = china.rivalry - old;
        }
        return;
      }
      if (key === 'tierProgress') return;
      if (typeof target[key] === 'number') {
        const old = target[key];
        target[key] = this.clamp(target[key] + val);
        changes[key] = target[key] - old;
      }
    });
    return changes;
  }

  evaluateTier(state) {
    for (let t = 5; t >= 2; t--) {
      const thresh = TIER_THRESHOLDS[t];
      let allMet = true;
      for (const [key, val] of Object.entries(thresh)) {
        if ((state[key] || 0) < val) { allMet = false; break; }
      }
      if (allMet) return t;
    }
    return 1;
  }

  getTierProgress() {
    const nextTier = Math.min(this.player.tier + 1, 5);
    const thresh = TIER_THRESHOLDS[nextTier];
    if (!thresh) return { nextTier, criteria: [], allMet: true };
    const criteria = Object.entries(thresh).map(([key, required]) => ({
      key,
      label: STAT_DEFS[key]?.label || key,
      current: this.player[key] || 0,
      required,
      met: (this.player[key] || 0) >= required,
    }));
    return { nextTier, criteria, allMet: criteria.every(c => c.met) };
  }

  checkNormUnlocks() {
    const newNorms = [];
    NORMS.forEach(norm => {
      if (this.unlockedNorms.includes(norm.id)) return;
      let allMet = true;
      for (const [key, val] of Object.entries(norm.req)) {
        if ((this.player[key] || 0) < val) { allMet = false; break; }
      }
      if (allMet) {
        this.unlockedNorms.push(norm.id);
        this.applyEffects(norm.effects);
        newNorms.push(norm);
      }
    });
    return newNorms;
  }

  getAvailableSkills() {
    const available = [];
    Object.values(SKILL_TREE).forEach(branch => {
      branch.skills.forEach(skill => {
        if (this.unlockedSkills.includes(skill.id)) return;
        let canAfford = true;
        for (const [key, val] of Object.entries(skill.cost)) {
          if ((this.player[key] || 0) < val) { canAfford = false; break; }
        }
        if (canAfford) available.push(skill);
      });
    });
    return available;
  }

  unlockSkill(skillId) {
    if (this.unlockedSkills.includes(skillId)) return false;
    let found = null;
    Object.values(SKILL_TREE).forEach(branch => {
      branch.skills.forEach(skill => {
        if (skill.id === skillId) found = skill;
      });
    });
    if (!found) return false;
    this.unlockedSkills.push(skillId);
    this.applyEffects(found.effects);
    return true;
  }

  simulateAI() {
    const reactions = [];

    this.nations.forEach(nation => {
      const era = getEra(this.year);
      let growthMod = nation.growth;

      if (nation.id === 'CHN') {
        if (this.year < 1850) growthMod = 0.3;
        else if (this.year < 1950) growthMod = 0.1;
        else if (this.year < 1980) growthMod = 0.4;
        else growthMod = 1.2;
      }
      if (nation.id === 'GBR') {
        if (this.year > 1900 && this.year < 1950) growthMod = 0.2;
        else if (this.year > 1945) growthMod = 0.3;
      }
      if (nation.id === 'DEU') {
        if (this.year > 1860 && this.year < 1914) growthMod = 0.9;
        else if (this.year > 1914 && this.year < 1945) growthMod = 0.2;
        else if (this.year > 1950) growthMod = 0.7;
      }
      if (nation.id === 'JPN') {
        if (this.year > 1868 && this.year < 1940) growthMod = 0.8;
        else if (this.year > 1940 && this.year < 1955) growthMod = -0.2;
        else if (this.year > 1955) growthMod = 0.9;
      }
      if (nation.id === 'RUS') {
        if (this.year > 1917 && this.year < 1945) growthMod = 0.5;
        else if (this.year > 1945 && this.year < 1991) growthMod = 0.4;
        else if (this.year > 1991 && this.year < 2000) growthMod = -0.3;
        else if (this.year > 2000) growthMod = 0.3;
      }

      const stats = ['economy', 'military', 'diplomacy', 'legitimacy', 'institutions', 'citizenProsperity', 'worldProsperity'];
      stats.forEach(s => {
        const drift = (Math.random() * 1.5 - 0.3) * growthMod;
        nation[s] = this.clamp(nation[s] + drift);
      });

      nation.instability = this.clamp(nation.instability + (Math.random() - 0.55) * 2);
      nation.tier = this.evaluateTier(nation);

      if (nation.id === 'CHN') {
        if (this.player.military > 60 && this.player.diplomacy < 40) {
          nation.rivalry += 2;
          if (Math.random() < 0.3) reactions.push({ nation, text: `${nation.name} views your military buildup with suspicion.` });
        }
        if (this.player.diplomacy > 50 && this.player.legitimacy > 50) {
          nation.rivalry -= 1;
        }
        if (this.player.tier >= 4 && nation.tier >= 3) {
          nation.rivalry += 1;
          if (Math.random() < 0.2) reactions.push({ nation, text: `${nation.name} accelerates its own great-power ambitions.` });
        }
        nation.rivalry = Math.max(-100, Math.min(100, nation.rivalry));
      }

      if (nation.id === 'GBR' && this.year < 1900 && this.player.economy > 40) {
        if (Math.random() < 0.15) reactions.push({ nation, text: `${nation.name} observes your growing economic influence with concern.` });
      }

      if (nation.id === 'RUS' && this.player.military > 50 && this.year > 1945) {
        if (Math.random() < 0.2) reactions.push({ nation, text: `${nation.name} strengthens its nuclear posture in response to your power.` });
      }
    });

    return reactions;
  }

  processTurn(chosenOption) {
    this.turnReport = [];
    const prevTier = this.player.tier;

    const changes = this.applyEffects(chosenOption.effects);

    const baseGrowth = 0.3 + (this.player.economy / 200);
    this.player.economy = this.clamp(this.player.economy + (Math.random() * baseGrowth));
    this.player.instability = this.clamp(this.player.instability + (Math.random() - 0.55) * 1.5);

    Object.entries(changes).forEach(([key, val]) => {
      if (val === 0) return;
      const def = STAT_DEFS[key];
      const label = key === 'chinaRelations' ? 'China Relations' : (def?.label || key);
      this.turnReport.push({
        text: `${label}: ${val > 0 ? '+' : ''}${val}`,
        type: val > 0 ? (key === 'instability' ? 'bad' : 'good') : (key === 'instability' ? 'good' : 'bad'),
      });
    });

    const reactions = this.simulateAI();

    const newTier = this.evaluateTier(this.player);
    let tierChanged = false;
    if (newTier !== this.player.tier) {
      this.player.tier = newTier;
      tierChanged = true;
      this.tierHistory.push({ year: this.year, tier: newTier });
    }

    const newNorms = this.checkNormUnlocks();

    this.year++;

    return {
      report: this.turnReport,
      reactions,
      tierChanged,
      prevTier,
      newTier: this.player.tier,
      newNorms,
    };
  }

  getWorldRankings() {
    const all = [
      { ...this.player, isPlayer: true },
      ...this.nations.map(n => ({ ...n, isPlayer: false })),
    ];
    all.sort((a, b) => {
      if (b.tier !== a.tier) return b.tier - a.tier;
      const scoreA = a.economy + a.military + a.diplomacy + a.legitimacy;
      const scoreB = b.economy + b.military + b.diplomacy + b.legitimacy;
      return scoreB - scoreA;
    });
    return all;
  }

  getChinaRelation() {
    const china = this.nations.find(n => n.id === 'CHN');
    if (!china) return 0;
    return china.rivalry;
  }
}
