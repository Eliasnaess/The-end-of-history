let engine, eventSystem, globe, ui;

document.addEventListener('DOMContentLoaded', () => {
  engine = new GameEngine();
  eventSystem = new EventSystem(engine);

  const canvas = document.getElementById('globe-canvas');
  globe = new GlobeRenderer(canvas);

  ui = new GameUI(engine, eventSystem, globe);

  document.getElementById('btn-begin').addEventListener('click', () => {
    ui.startGame();
  });

  document.getElementById('btn-enact').addEventListener('click', () => {
    ui.enactPolicy();
  });

  document.getElementById('btn-next-year').addEventListener('click', () => {
    ui.newTurn();
  });

  document.getElementById('btn-skill-tree').addEventListener('click', () => {
    ui.showSkillTree();
  });

  document.getElementById('btn-norms').addEventListener('click', () => {
    ui.showNormsModal();
  });

  document.getElementById('btn-rankings').addEventListener('click', () => {
    ui.showWorldRankings();
  });

  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.dataset.modal;
      if (modalId) document.getElementById(modalId).classList.add('hidden');
    });
  });

  document.getElementById('btn-tier-ok').addEventListener('click', () => {
    document.getElementById('modal-tier-change').classList.add('hidden');
  });

  document.getElementById('btn-norm-ok').addEventListener('click', () => {
    document.getElementById('modal-norm-unlock').classList.add('hidden');
  });

  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  });
});
