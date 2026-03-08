/* ════════════════════════════════════════════════════════════
   intro.js — Particle sparkles & intro → card transition
   ════════════════════════════════════════════════════════════ */

const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');
let particles = [];
let introGone = false;

// ── Canvas resize ──────────────────────────────────────────
function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// ── Spawn a single sparkle particle ───────────────────────
function spawnParticle() {
  const cx    = window.innerWidth  / 2;
  const cy    = window.innerHeight / 2 - 60;
  const angle = Math.random() * Math.PI * 2;
  particles.push({
    x:     cx + Math.cos(angle) * (30 + Math.random() * 60),
    y:     cy + Math.sin(angle) * (30 + Math.random() * 60),
    vx:    Math.cos(angle) * (0.6 + Math.random() * 1.8),
    vy:    Math.sin(angle) * (0.6 + Math.random() * 1.8) - 0.4,
    life:  1,
    decay: 0.007 + Math.random() * 0.013,
    size:  1.5 + Math.random() * 3,
    color: ['#F2B8C0', '#C89B5F', '#fff', '#F8D7DC'][Math.floor(Math.random() * 4)],
  });
}

// ── Animation loop ─────────────────────────────────────────
function animParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (Math.random() < 0.4) spawnParticle();

  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.x  += p.vx;
    p.y  += p.vy;
    p.vy += 0.025;       // subtle gravity
    p.life -= p.decay;

    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle   = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  if (!introGone) requestAnimationFrame(animParticles);
}
animParticles();

// ── Intro click → card reveal ──────────────────────────────
const introEl = document.getElementById('intro');
const mainEl  = document.getElementById('main');

introEl.addEventListener('click', (e) => {
  if (introGone) return;
  introGone = true;

  // Ripple burst at click position
  const ripple = document.createElement('div');
  ripple.className  = 'ripple-burst';
  ripple.style.left = e.clientX + 'px';
  ripple.style.top  = e.clientY + 'px';
  introEl.appendChild(ripple);

  // Start exit animation, then reveal card
  setTimeout(() => {
    introEl.classList.add('exit');
    setTimeout(() => {
      mainEl.classList.add('visible');
      document.getElementById('musicBtn').classList.add('show');
      spawnPetals();   // defined in petals.js
      startMusic();    // defined in music.js
    }, 600);
  }, 180);

  // Remove from DOM after animation completes
  setTimeout(() => { introEl.style.display = 'none'; }, 1700);
});
