(() => {
  const intro = document.getElementById('intro');
  const greeting = document.getElementById('greeting');
  const openButton = document.getElementById('openMessage');
  const backButton = document.getElementById('backToCover');
  const soundToggle = document.getElementById('soundToggle');
  const soundLabel = document.getElementById('soundLabel');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showGreeting() {
    intro.classList.add('leaving');
    intro.style.transition = 'opacity .45s ease, transform .45s ease';
    intro.style.opacity = '0';
    intro.style.transform = 'translateY(-12px)';
    window.setTimeout(() => {
      intro.hidden = true;
      greeting.hidden = false;
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }, reducedMotion ? 0 : 430);
  }
  function showIntro() {
    greeting.hidden = true;
    intro.hidden = false;
    intro.style.opacity = '1';
    intro.style.transform = 'none';
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }
  openButton.addEventListener('click', showGreeting);
  backButton.addEventListener('click', showIntro);

  // A small original, synthesized bell motif: no external track or third-party audio URL.
  let audioContext = null, master = null, melodyTimer = null, noteIndex = 0;
  const notes = [659.25, 783.99, 987.77, 783.99, 880, 1046.5, 987.77, 783.99];
  function playBell(freq, start) {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const shimmer = audioContext.createOscillator();
    const shimmerGain = audioContext.createGain();
    osc.type = 'sine'; osc.frequency.value = freq;
    shimmer.type = 'sine'; shimmer.frequency.value = freq * 2.01;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.075, start + .025);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.25);
    shimmerGain.gain.setValueAtTime(.0001, start);
    shimmerGain.gain.exponentialRampToValueAtTime(.018, start + .02);
    shimmerGain.gain.exponentialRampToValueAtTime(.0001, start + .7);
    osc.connect(gain).connect(master); shimmer.connect(shimmerGain).connect(master);
    osc.start(start); shimmer.start(start); osc.stop(start + 1.3); shimmer.stop(start + .75);
  }
  function startMusic() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { soundLabel.textContent = 'AUDIO UNAVAILABLE'; return; }
    audioContext = audioContext || new AudioCtx();
    audioContext.resume();
    if (!master) { master = audioContext.createGain(); master.gain.value = .38; master.connect(audioContext.destination); }
    soundToggle.setAttribute('aria-pressed', 'true');
    soundLabel.textContent = 'SOUND ON';
    const schedule = () => {
      if (!audioContext || audioContext.state !== 'running') return;
      const now = audioContext.currentTime;
      playBell(notes[noteIndex % notes.length], now + .03);
      if (noteIndex % 4 === 0) playBell(notes[(noteIndex + 2) % notes.length] / 2, now + .08);
      noteIndex++;
    };
    schedule();
    melodyTimer = window.setInterval(schedule, 850);
  }
  function stopMusic() {
    if (melodyTimer) window.clearInterval(melodyTimer);
    melodyTimer = null;
    if (master && audioContext) master.gain.setTargetAtTime(0, audioContext.currentTime, .12);
    soundToggle.setAttribute('aria-pressed', 'false');
    soundLabel.textContent = 'SOUND OFF';
    window.setTimeout(() => { if (master && audioContext) master.gain.setTargetAtTime(.38, audioContext.currentTime, .08); }, 180);
  }
  soundToggle.addEventListener('click', () => {
    const isOn = soundToggle.getAttribute('aria-pressed') === 'true';
    if (isOn) stopMusic(); else startMusic();
  });

  // Lightweight canvas snowfall, including on mobile. Particle count scales with viewport.
  const canvas = document.getElementById('snow');
  const ctx = canvas.getContext('2d', { alpha: true });
  let flakes = [], width = 0, height = 0, dpr = 1;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.7);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(95, Math.max(28, Math.round(width / 8)));
    flakes = Array.from({length: count}, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 1.8 + .45, speed: Math.random() * .65 + .25,
      drift: (Math.random() - .5) * .35, alpha: Math.random() * .5 + .2
    }));
  }
  function drawSnow() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(238,245,240,${f.alpha})`; ctx.fill();
      f.y += f.speed; f.x += f.drift + Math.sin(f.y * .012) * .12;
      if (f.y > height + 5) { f.y = -5; f.x = Math.random() * width; }
      if (f.x < -5) f.x = width + 5; if (f.x > width + 5) f.x = -5;
    }
    if (!reducedMotion) requestAnimationFrame(drawSnow);
  }
  window.addEventListener('resize', resize, { passive: true });
  resize();
  if (reducedMotion) drawSnow(); else requestAnimationFrame(drawSnow);
})();