class GlobeRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.rotation = 0;
    this.targetRotation = 0;
    this.animating = true;
    this.nations = [];
    this.playerTier = 1;

    this.resize();
    window.addEventListener('resize', () => this.resize());

    this.canvas.addEventListener('mousedown', (e) => this.onDragStart(e));
    this.canvas.addEventListener('mousemove', (e) => this.onDragMove(e));
    this.canvas.addEventListener('mouseup', () => this.onDragEnd());
    this.dragging = false;
    this.dragStartX = 0;

    this.animate();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width * window.devicePixelRatio;
    this.canvas.height = rect.height * window.devicePixelRatio;
    this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    this.w = rect.width;
    this.h = rect.height;
    this.cx = this.w / 2;
    this.cy = this.h / 2;
    this.r = Math.min(this.w, this.h) * 0.38;
  }

  onDragStart(e) { this.dragging = true; this.dragStartX = e.clientX; }
  onDragMove(e) {
    if (!this.dragging) return;
    const dx = e.clientX - this.dragStartX;
    this.rotation += dx * 0.005;
    this.dragStartX = e.clientX;
  }
  onDragEnd() { this.dragging = false; }

  update(nations, playerTier) {
    this.nations = nations;
    this.playerTier = playerTier;
  }

  drawGlobe() {
    const { ctx, cx, cy, r } = this;

    const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
    grad.addColorStop(0, '#1a2a40');
    grad.addColorStop(0.7, '#0f1a2d');
    grad.addColorStop(1, '#080e18');
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = 'rgba(74, 142, 230, 0.15)';
    ctx.lineWidth = 0.5;
    for (let lat = -60; lat <= 60; lat += 30) {
      const y = cy + r * Math.sin(lat * Math.PI / 180);
      const rAtLat = r * Math.cos(lat * Math.PI / 180);
      ctx.beginPath();
      ctx.ellipse(cx, y, rAtLat, rAtLat * 0.15, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let lon = 0; lon < 180; lon += 30) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * Math.cos((lon + this.rotation * 30) % 180 * Math.PI / 180) * 0.3 + r * 0.1, r, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(74, 142, 230, 0.08)';
    ctx.lineWidth = 0.3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  drawNationDots() {
    const { ctx, cx, cy, r } = this;
    const positions = [
      { id: 'USA', lat: 38, lon: -97 },
      { id: 'CHN', lat: 35, lon: 105 },
      { id: 'GBR', lat: 52, lon: -1 },
      { id: 'FRA', lat: 46, lon: 2 },
      { id: 'RUS', lat: 55, lon: 37 },
      { id: 'DEU', lat: 51, lon: 10 },
      { id: 'JPN', lat: 36, lon: 140 },
      { id: 'IND', lat: 20, lon: 78 },
      { id: 'BRA', lat: -15, lon: -47 },
    ];

    positions.forEach(pos => {
      const nation = this.nations.find(n => n.id === pos.id);
      if (!nation && pos.id !== 'USA') return;

      const phi = pos.lat * Math.PI / 180;
      const theta = (pos.lon * Math.PI / 180) + this.rotation;

      const x3d = Math.cos(phi) * Math.sin(theta);
      const z3d = Math.cos(phi) * Math.cos(theta);

      if (z3d < -0.1) return;

      const px = cx + x3d * r * 0.85;
      const py = cy - Math.sin(phi) * r * 0.85;

      const tier = nation ? nation.tier : this.playerTier;
      const isPlayer = pos.id === 'USA';
      const dotR = isPlayer ? 5 : 3 + tier * 0.5;
      const colors = ['', '#6b7a94', '#4a8ee6', '#d4a843', '#d05040', '#a855f7'];
      const color = isPlayer ? '#d4a843' : (colors[tier] || '#6b7a94');

      ctx.beginPath();
      ctx.arc(px, py, dotR + 3, 0, Math.PI * 2);
      ctx.fillStyle = color.replace(')', ', 0.2)').replace('rgb', 'rgba').replace('#', '');
      const alpha = 0.2;
      ctx.fillStyle = `rgba(${parseInt(color.slice(1,3),16)},${parseInt(color.slice(3,5),16)},${parseInt(color.slice(5,7),16)},${alpha})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px, py, dotR, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      if (isPlayer) {
        ctx.beginPath();
        ctx.arc(px, py, dotR + 2, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(212,168,67,0.5)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });
  }

  animate() {
    const { ctx, w, h } = this;
    ctx.clearRect(0, 0, w, h);

    if (!this.dragging) {
      this.rotation += 0.003;
    }

    this.drawGlobe();
    this.drawNationDots();

    requestAnimationFrame(() => this.animate());
  }
}
