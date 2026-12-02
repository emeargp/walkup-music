(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  const sticky = document.getElementById('mobile-sticky');
  const dismiss = document.getElementById('sticky-dismiss');
  const key = 'wum_sticky_dismissed';
  if (sticky) {
    if (sessionStorage.getItem(key) === '1') {
      sticky.classList.add('dismissed');
    } else {
      document.body.classList.add('has-sticky-bar');
    }
  }
  dismiss?.addEventListener('click', () => {
    sticky?.classList.add('dismissed');
    document.body.classList.remove('has-sticky-bar');
    sessionStorage.setItem(key, '1');
  });

  // Homepage dugout live demo: pre-recorded PA intro + auto-ducking walk-up.
  const demoRoot = document.getElementById('dugout-live-demo');
  const playBtn = document.getElementById('demo-play-btn');
  const statusPill = document.getElementById('duck-status-pill');
  const eqBars = document.getElementById('duck-eq-bars');
  if (!demoRoot || !playBtn) return;

  const trackSrc = demoRoot.getAttribute('data-track-src') || 'audio/starter_stadium_lights.mp3';
  const paSrc = demoRoot.getAttribute('data-pa-src') || 'audio/demo_pa_intro.mp3';

  let isPlaying = false;
  let musicAudio = null;
  let paAudio = null;
  const activeTimers = [];

  function clearTimers() {
    while (activeTimers.length) {
      clearTimeout(activeTimers.pop());
    }
  }

  function later(fn, ms) {
    const id = setTimeout(fn, ms);
    activeTimers.push(id);
    return id;
  }

  function setStatus(text, mode) {
    if (!statusPill) return;
    statusPill.textContent = text;
    statusPill.classList.remove('is-full', 'is-ducked', 'is-chorus', 'is-error');
    if (mode) statusPill.classList.add(mode);
  }

  function setEqMode(mode) {
    if (!eqBars) return;
    eqBars.classList.remove('is-playing', 'is-ducked');
    if (mode) eqBars.classList.add(mode);
  }

  function haltAudio() {
    clearTimers();
    if (musicAudio) {
      try {
        musicAudio.pause();
        musicAudio.currentTime = 0;
      } catch (_) {}
      musicAudio = null;
    }
    if (paAudio) {
      try {
        paAudio.pause();
        paAudio.currentTime = 0;
      } catch (_) {}
      paAudio = null;
    }
  }

  function rampVolume(audio, from, to, ms) {
    if (!audio) return;
    const steps = Math.max(1, Math.round(ms / 25));
    let i = 0;
    audio.volume = from;
    const tick = () => {
      if (!isPlaying || audio !== musicAudio) return;
      i += 1;
      const t = i / steps;
      audio.volume = from + (to - from) * t;
      if (i < steps) later(tick, 25);
    };
    later(tick, 25);
  }

  function resetUi() {
    isPlaying = false;
    setEqMode(null);
    setStatus('Ready • 10s Live Preview');
    playBtn.textContent = '▶ Hear Live Walk-Up + PA Ducking';
    playBtn.setAttribute('aria-pressed', 'false');
  }

  function stopDemo() {
    haltAudio();
    resetUi();
  }

  function restoreChorus() {
    if (!musicAudio || !isPlaying) return;
    setStatus('🔥 Main Chorus (100% Vol)', 'is-chorus');
    setEqMode('is-playing');
    rampVolume(musicAudio, musicAudio.volume, 1.0, 250);
  }

  function startDemo() {
    if (isPlaying) {
      stopDemo();
      return;
    }

    haltAudio();
    isPlaying = true;
    playBtn.textContent = '⏹ Stop Demo';
    playBtn.setAttribute('aria-pressed', 'true');
    setEqMode('is-playing');
    setStatus('🎵 Walk-Up Track (100% Vol)', 'is-full');

    musicAudio = new Audio(trackSrc);
    musicAudio.preload = 'auto';
    musicAudio.volume = 1.0;

    const playWalkUp = musicAudio.play();
    if (playWalkUp && typeof playWalkUp.catch === 'function') {
      playWalkUp.catch(function () {
        haltAudio();
        isPlaying = false;
        setEqMode(null);
        setStatus('Playback blocked — tap the button again', 'is-error');
        playBtn.textContent = '▶ Hear Live Walk-Up + PA Ducking';
        playBtn.setAttribute('aria-pressed', 'false');
      });
    }

    later(function () {
      if (!isPlaying || !musicAudio) return;
      setStatus('🎙️ PA Voice Intro • Music Ducked to 25%', 'is-ducked');
      setEqMode('is-ducked');
      rampVolume(musicAudio, musicAudio.volume, 0.25, 250);

      paAudio = new Audio(paSrc);
      paAudio.preload = 'auto';
      paAudio.volume = 1.0;
      var restored = false;
      var restoreOnce = function () {
        if (restored) return;
        restored = true;
        restoreChorus();
      };
      paAudio.addEventListener('ended', restoreOnce);
      paAudio.addEventListener('error', restoreOnce);
      later(restoreOnce, 4500);
      var playPa = paAudio.play();
      if (playPa && typeof playPa.catch === 'function') {
        playPa.catch(restoreOnce);
      }
    }, 1200);

    later(function () {
      if (!isPlaying || !musicAudio) return;
      rampVolume(musicAudio, musicAudio.volume, 0.0, 1000);
    }, 9500);

    later(function () {
      if (!isPlaying) return;
      stopDemo();
    }, 10500);
  }

  playBtn.addEventListener('click', function (event) {
    event.preventDefault();
    startDemo();
  });
})();
