/* ════════════════════════════════════════════════════════════
   music.js — Background music player
   Uses the <audio> element in index.html to play your MP3.

   HOW TO ADD YOUR SONG:
   1. Download "Merry Christmas Mr. Lawrence" by Ryuichi Sakamoto
      (piano version / instrumental MP3)
   2. Rename the file to:  merry-christmas-mr-lawrence.mp3
   3. Place it inside the  audio/  folder
   4. Open index.html in a browser via Live Server — done!
   ════════════════════════════════════════════════════════════ */

const audioEl  = document.getElementById('bgAudio');
const musicBtn = document.getElementById('musicBtn');

let musicStarted = false;

// ── Start playback (called from intro.js on card reveal) ───
function startMusic() {
  if (musicStarted) return;
  musicStarted = true;

  audioEl.volume = 0;   // fade in from silence

  audioEl.play().then(() => {
    fadeAudio(0, 0.55, 2000);   // fade to 55% volume over 2 s
  }).catch((err) => {
    // Autoplay blocked — user must click the music button manually
    console.warn('Autoplay blocked by browser. Click 🎵 to play.', err);
    musicBtn.title = 'Click to start music';
  });
}

// ── Toggle mute / unmute ───────────────────────────────────
musicBtn.addEventListener('click', () => {
  if (!musicStarted) {
    // First manual play (if autoplay was blocked)
    musicStarted = true;
    audioEl.play().then(() => fadeAudio(0, 0.55, 1200));
    musicBtn.textContent = '🎵';
    return;
  }

  if (audioEl.paused) {
    audioEl.play();
    fadeAudio(0, 0.55, 800);
    musicBtn.textContent = '🎵';
  } else {
    fadeAudio(audioEl.volume, 0, 600, () => audioEl.pause());
    musicBtn.textContent = '🔇';
  }
});

// ── Smooth volume fade ─────────────────────────────────────
// from:     start volume  (0–1)
// to:       target volume (0–1)
// duration: milliseconds
// onDone:   optional callback when fade completes
function fadeAudio(from, to, duration, onDone) {
  const steps    = 30;
  const interval = duration / steps;
  const delta    = (to - from) / steps;
  let   current  = from;
  let   step     = 0;

  audioEl.volume = Math.max(0, Math.min(1, from));

  const timer = setInterval(() => {
    step++;
    current += delta;
    audioEl.volume = Math.max(0, Math.min(1, current));

    if (step >= steps) {
      clearInterval(timer);
      audioEl.volume = Math.max(0, Math.min(1, to));
      if (typeof onDone === 'function') onDone();
    }
  }, interval);
}
