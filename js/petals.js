/* ════════════════════════════════════════════════════════════
   petals.js — Falling petal rain on the main card screen
   ════════════════════════════════════════════════════════════ */

function spawnPetals() {
  const container = document.getElementById('petalRain');
  const colors    = ['#F2B8C0', '#C4556A', '#F8D7DC', '#C89B5F', '#E8A0AA', '#ffffff99'];
  const shapes    = ['50% 0 50% 0', '50% 50% 0 50%', '60% 40% 60% 40%'];

  for (let i = 0; i < 30; i++) {
    const petal = document.createElement('div');
    petal.className = 'falling-petal';

    const size  = 7 + Math.random() * 9;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];

    petal.style.cssText = `
      left:             ${Math.random() * 100}vw;
      width:            ${size}px;
      height:           ${size * 1.4}px;
      background:       ${color};
      border-radius:    ${shape};
      animation-duration:  ${9 + Math.random() * 12}s;
      animation-delay:     ${Math.random() * 12}s;
    `;

    container.appendChild(petal);
  }
}
