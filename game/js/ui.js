class GameUI {
  constructor(engine, eventSystem, globe) {
    this.engine = engine;
    this.events = eventSystem;
    this.globe = globe;
    this.selectedOption = null;
    this.currentEvent = null;
  }

  showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  }

  startGame() {
    this.engine.init();
    this.showScreen('screen-game');
    this.globe.update(this.engine.nations, this.engine.player.tier);
    this.newTurn();
  }

  updateAll() {
    this.updateTopbar();
    this.updateMiniStats();
    this.updateDashboard();
    this.globe.update(this.engine.nations, this.engine.player.tier);
  }

  updateTopbar() {
    document.getElementById('topbar-year').textContent = this.engine.year;
    const badge = document.getElementById('topbar-tier');
    badge.textContent = `Tier ${this.engine.player.tier} — ${TIER_NAMES[this.engine.player.tier]}`;
    badge.className = `tier-badge tier-${this.engine.player.tier}`;
  }

  updateMiniStats() {
    const p = this.engine.player;
    const stats = [
      { key: 'economy', icon: '💰' },
      { key: 'military', icon: '⚔️' },
      { key: 'diplomacy', icon: '🤝' },
      { key: 'legitimacy', icon: '⚖️' },
      { key: 'citizenProsperity', icon: '🏠' },
      { key: 'institutions', icon: '🏛️' },
    ];
    const container = document.getElementById('mini-stats');
    container.innerHTML = stats.map(s => {
      const def = STAT_DEFS[s.key];
      return `<div class="mini-stat">
        <div class="mini-stat-value">${Math.round(p[s.key])}</div>
        <div class="mini-stat-label">${s.icon} ${def.label.split(' ')[0]}</div>
        <div class="mini-stat-bar"><div class="mini-stat-fill" style="width:${p[s.key]}%;background:${def.color}"></div></div>
      </div>`;
    }).join('');
  }

  updateDashboard() {
    const p = this.engine.player;

    const statsContainer = document.getElementById('dashboard-stats');
    const statKeys = ['economy','military','diplomacy','legitimacy','citizenProsperity','worldProsperity','instability','institutions'];
    statsContainer.innerHTML = statKeys.map(key => {
      const def = STAT_DEFS[key];
      const val = Math.round(p[key]);
      const barColor = key === 'instability'
        ? (val > 50 ? 'var(--negative)' : val > 25 ? 'var(--warning)' : 'var(--positive)')
        : def.color;
      return `<div>
        <div class="stat-row">
          <span class="stat-label"><span class="stat-label-icon">${def.icon}</span> ${def.label}</span>
          <span class="stat-value">${val}</span>
        </div>
        <div class="stat-bar-wrap"><div class="stat-bar" style="width:${val}%;background:${barColor}"></div></div>
      </div>`;
    }).join('');

    const tierProg = this.engine.getTierProgress();
    if (p.tier < 5) {
      statsContainer.innerHTML += `
        <div style="margin-top:0.8rem;padding-top:0.6rem;border-top:1px solid var(--border);">
          <div class="stat-row"><span class="stat-label" style="color:var(--gold)">→ Tier ${tierProg.nextTier}</span><span class="stat-value" style="color:var(--gold)">${TIER_NAMES[tierProg.nextTier]}</span></div>
          ${tierProg.criteria.map(c => `
            <div class="stat-row" style="font-size:0.78rem;">
              <span class="stat-label" style="color:${c.met ? 'var(--positive)' : 'var(--text-dim)'}">${c.met ? '✓' : '✗'} ${c.label}</span>
              <span style="color:${c.met ? 'var(--positive)' : 'var(--text-dim)'}">${Math.round(c.current)}/${c.required}</span>
            </div>
          `).join('')}
        </div>`;
    }

    const relContainer = document.getElementById('dashboard-relations');
    relContainer.innerHTML = this.engine.nations.slice(0, 5).map(n => {
      const rel = n.id === 'CHN' ? -n.rivalry : (50 - Math.abs(n.rivalry || 0));
      const relClass = rel > 20 ? 'friendly' : rel < -20 ? 'hostile' : 'neutral';
      const relLabel = rel > 20 ? 'Friendly' : rel < -20 ? 'Hostile' : 'Neutral';
      const barPct = Math.max(0, Math.min(100, rel + 50));
      const barColor = rel > 20 ? 'var(--positive)' : rel < -20 ? 'var(--negative)' : 'var(--warning)';
      return `<div class="relation-row">
        <span class="relation-flag">${n.flag}</span>
        <span class="relation-name">${n.name}</span>
        <span class="relation-value ${relClass}">${relLabel}</span>
      </div>
      <div class="relation-bar-wrap"><div class="relation-bar" style="width:${barPct}%;background:${barColor}"></div></div>`;
    }).join('');

    const normsContainer = document.getElementById('dashboard-norms');
    const unlocked = this.engine.unlockedNorms;
    if (unlocked.length === 0) {
      normsContainer.innerHTML = '<div class="norm-empty">No norms unlocked yet.</div>';
    } else {
      normsContainer.innerHTML = NORMS.map(n => {
        const isUnlocked = unlocked.includes(n.id);
        return `<span class="norm-chip ${isUnlocked ? 'unlocked' : ''}">${n.name}</span>`;
      }).join('');
    }
  }

  newTurn() {
    this.selectedOption = null;
    this.currentEvent = this.events.getEvent();

    document.getElementById('event-panel').style.display = 'block';
    document.getElementById('report-panel').classList.add('hidden');

    this.renderEvent(this.currentEvent);
    this.updateAll();
  }

  renderEvent(event) {
    document.getElementById('event-era').textContent = getEra(this.engine.year);
    document.getElementById('event-title').textContent = event.title;
    document.getElementById('event-desc').textContent = event.description;

    const optionsContainer = document.getElementById('event-options');
    optionsContainer.innerHTML = event.options.map((opt, i) => {
      const effects = Object.entries(opt.effects)
        .filter(([, v]) => v !== 0)
        .map(([k, v]) => {
          const label = k === 'chinaRelations' ? 'China' : (STAT_DEFS[k]?.label || k).split(' ')[0];
          const isInstability = k === 'instability';
          const cls = v > 0 ? (isInstability ? 'neg' : 'pos') : (isInstability ? 'pos' : 'neg');
          return `<span class="effect-chip ${cls}">${label} ${v > 0 ? '+' : ''}${v}</span>`;
        }).join('');

      return `<div class="option-card" data-index="${i}">
        <div class="option-header">
          <span class="option-category cat-${opt.category}">${opt.category}</span>
          <span class="option-label">${opt.label}</span>
        </div>
        <div class="option-desc">${opt.description}</div>
        <div class="option-effects">${effects}</div>
      </div>`;
    }).join('');

    const enactBtn = document.getElementById('btn-enact');
    enactBtn.disabled = true;

    optionsContainer.querySelectorAll('.option-card').forEach(card => {
      card.addEventListener('click', () => {
        optionsContainer.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        this.selectedOption = parseInt(card.dataset.index);
        enactBtn.disabled = false;
      });
    });
  }

  enactPolicy() {
    if (this.selectedOption === null || !this.currentEvent) return;

    const option = this.currentEvent.options[this.selectedOption];
    const result = this.engine.processTurn(option);

    document.getElementById('event-panel').style.display = 'none';
    const reportPanel = document.getElementById('report-panel');
    reportPanel.classList.remove('hidden');

    document.getElementById('report-year').textContent = this.engine.year - 1;

    let reportHTML = '';

    reportHTML += '<div class="report-section"><div class="report-section-title">Policy Effects</div>';
    result.report.forEach(r => {
      const icon = r.type === 'good' ? '▲' : r.type === 'bad' ? '▼' : '●';
      const cls = r.type === 'good' ? 'up' : r.type === 'bad' ? 'down' : 'dot';
      reportHTML += `<div class="report-item"><span class="report-icon ${cls}">${icon}</span>${r.text}</div>`;
    });
    reportHTML += '</div>';

    document.getElementById('report-content').innerHTML = reportHTML;

    let reactionsHTML = '';
    if (result.reactions.length > 0) {
      reactionsHTML = '<div class="report-section"><div class="report-section-title">World Reactions</div>';
      result.reactions.forEach(r => {
        reactionsHTML += `<div class="report-reaction"><span class="reaction-nation">${r.nation.flag} ${r.nation.name}:</span> ${r.text}</div>`;
      });
      reactionsHTML += '</div>';
    }
    document.getElementById('report-reactions').innerHTML = reactionsHTML;

    this.updateAll();

    if (result.tierChanged) {
      setTimeout(() => this.showTierChange(result.prevTier, result.newTier), 400);
    }

    if (result.newNorms.length > 0) {
      const delay = result.tierChanged ? 1200 : 400;
      result.newNorms.forEach((norm, i) => {
        setTimeout(() => this.showNormUnlock(norm), delay + i * 800);
      });
    }
  }

  showTierChange(prevTier, newTier) {
    const isUp = newTier > prevTier;
    const content = document.getElementById('tier-change-content');
    content.innerHTML = `
      <div class="tier-change-arrow" style="color:${isUp ? 'var(--positive)' : 'var(--negative)'}">
        ${isUp ? '▲' : '▼'}
      </div>
      <div class="tier-change-title" style="color:${TIER_COLORS[newTier]}">
        ${isUp ? 'Promoted' : 'Downgraded'} to Tier ${newTier}
      </div>
      <div class="tier-change-desc">
        <strong style="color:${TIER_COLORS[newTier]}">${TIER_NAMES[newTier]}</strong><br><br>
        ${isUp
          ? 'Your sustained investment in national capacity and international standing has been recognised.'
          : 'Your state has fallen below the standards required for its previous tier.'}
      </div>`;
    document.getElementById('modal-tier-change').classList.remove('hidden');
  }

  showNormUnlock(norm) {
    const content = document.getElementById('norm-unlock-content');
    content.innerHTML = `
      <div class="norm-unlock-icon">⚖️</div>
      <div class="norm-unlock-title">Norm Unlocked</div>
      <div class="tier-change-title" style="color:var(--gold)">${norm.name}</div>
      <div class="norm-unlock-desc">${norm.desc}</div>`;
    document.getElementById('modal-norm-unlock').classList.remove('hidden');
  }

  showSkillTree() {
    const body = document.getElementById('skill-tree-body');
    body.innerHTML = Object.entries(SKILL_TREE).map(([branchId, branch]) => {
      const skills = branch.skills.map(skill => {
        const unlocked = this.engine.unlockedSkills.includes(skill.id);
        let canAfford = !unlocked;
        if (canAfford) {
          for (const [key, val] of Object.entries(skill.cost)) {
            if ((this.engine.player[key] || 0) < val) { canAfford = false; break; }
          }
        }
        const cls = unlocked ? 'unlocked' : canAfford ? 'available' : '';
        const costText = Object.entries(skill.cost).map(([k, v]) => `${STAT_DEFS[k]?.label?.split(' ')[0] || k} ${v}`).join(', ');
        return `<div class="skill-node ${cls}" data-skill="${skill.id}" title="Requires: ${costText}">
          ${unlocked ? '✓ ' : canAfford ? '● ' : '○ '}${skill.name}
        </div>`;
      }).join('');

      return `<div class="skill-branch">
        <div class="skill-branch-title">${branch.icon} ${branch.name}</div>
        ${skills}
      </div>`;
    }).join('');

    body.querySelectorAll('.skill-node.available').forEach(node => {
      node.addEventListener('click', () => {
        const skillId = node.dataset.skill;
        if (this.engine.unlockSkill(skillId)) {
          this.showSkillTree();
          this.updateAll();
        }
      });
    });

    document.getElementById('modal-skill-tree').classList.remove('hidden');
  }

  showNormsModal() {
    const body = document.getElementById('norms-body');
    body.innerHTML = NORMS.map(norm => {
      const unlocked = this.engine.unlockedNorms.includes(norm.id);
      const reqText = Object.entries(norm.req).map(([k, v]) => {
        const met = (this.engine.player[k] || 0) >= v;
        return `<span style="color:${met ? 'var(--positive)' : 'var(--text-dim)'}">${STAT_DEFS[k]?.label?.split(' ')[0] || k} ${Math.round(this.engine.player[k] || 0)}/${v}</span>`;
      }).join(' · ');

      return `<div style="padding:0.6rem 0;border-bottom:1px solid var(--border);">
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span style="color:${unlocked ? 'var(--gold)' : 'var(--text-dim)'}; font-weight:500;">${unlocked ? '⚖️' : '○'} ${norm.name}</span>
        </div>
        <div style="font-size:0.82rem;color:var(--text-dim);margin-top:0.2rem;">${norm.desc}</div>
        <div style="font-size:0.75rem;margin-top:0.3rem;font-family:system-ui,sans-serif;">${reqText}</div>
      </div>`;
    }).join('');

    document.getElementById('modal-norms').classList.remove('hidden');
  }

  showWorldRankings() {
    const rankings = this.engine.getWorldRankings();
    const body = document.getElementById('rankings-body');
    body.innerHTML = rankings.map((n, i) => {
      const score = Math.round(n.economy + n.military + n.diplomacy + n.legitimacy);
      return `<div class="ranking-row ${n.isPlayer ? 'player' : ''}">
        <span class="ranking-rank">${i + 1}</span>
        <span class="ranking-flag">${n.flag}</span>
        <span class="ranking-name">${n.name}</span>
        <span class="tier-badge tier-${n.tier}" style="font-size:0.65rem;">T${n.tier}</span>
        <span class="ranking-score">${score}</span>
      </div>`;
    }).join('');

    document.getElementById('modal-rankings').classList.remove('hidden');
  }
}
