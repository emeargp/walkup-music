(function () {
  const TRACKS = [
  {
    "n": 1,
    "id": "starter_trap_drop",
    "title": "Trap Drop",
    "genre": "Trap",
    "src": "audio/starter_trap_drop.mp3"
  },
  {
    "n": 2,
    "id": "starter_epic_anthem",
    "title": "Epic Anthem",
    "genre": "Epic Rock",
    "src": "audio/starter_epic_anthem.mp3"
  },
  {
    "n": 3,
    "id": "starter_arena_rock",
    "title": "Arena Rock",
    "genre": "Sports Rock",
    "src": "audio/starter_arena_rock.mp3"
  },
  {
    "n": 4,
    "id": "starter_cinematic_drums",
    "title": "Cinematic Drums",
    "genre": "Cinematic",
    "src": "audio/starter_cinematic_drums.mp3"
  },
  {
    "n": 5,
    "id": "starter_stomp_clap",
    "title": "Stomp & Clap",
    "genre": "Stadium",
    "src": "audio/starter_stomp_clap.mp3"
  },
  {
    "n": 6,
    "id": "starter_hiphop_hook",
    "title": "Hip-Hop Hook",
    "genre": "Hip-Hop",
    "src": "audio/starter_hiphop_hook.mp3"
  },
  {
    "n": 7,
    "id": "starter_latin_horns",
    "title": "Latin Horns",
    "genre": "Latin",
    "src": "audio/starter_latin_horns.mp3"
  },
  {
    "n": 8,
    "id": "starter_sports_rock",
    "title": "Sports Rock",
    "genre": "Sport Rock",
    "src": "audio/starter_sports_rock.mp3"
  },
  {
    "n": 9,
    "id": "starter_country_stomp",
    "title": "Country Stomp",
    "genre": "Country",
    "src": "audio/starter_country_stomp.mp3"
  },
  {
    "n": 10,
    "id": "starter_breakbeat_groove",
    "title": "Breakbeat Groove",
    "genre": "Breakbeat",
    "src": "audio/starter_breakbeat_groove.mp3"
  },
  {
    "n": 11,
    "id": "starter_stadium_brass",
    "title": "Stadium Brass",
    "genre": "Brass Fanfare",
    "src": "audio/starter_stadium_brass.mp3"
  },
  {
    "n": 12,
    "id": "starter_marching_groove",
    "title": "Marching Groove",
    "genre": "Marching",
    "src": "audio/starter_marching_groove.mp3"
  },
  {
    "n": 13,
    "id": "starter_mvp_anthem",
    "title": "MVP / First Place",
    "genre": "Sports Rap Anthem",
    "src": "audio/starter_mvp_anthem.mp3"
  },
  {
    "n": 14,
    "id": "starter_maximum_drop",
    "title": "Bigger, Bolder, Faster",
    "genre": "Brass Trap Drop",
    "src": "audio/starter_maximum_drop.mp3"
  },
  {
    "n": 15,
    "id": "starter_in_touch_pop",
    "title": "In Touch",
    "genre": "Upbeat Synth Pop",
    "src": "audio/starter_in_touch_pop.mp3"
  },
  {
    "n": 16,
    "id": "starter_lets_go_hype",
    "title": "Let's Go! / Best Day",
    "genre": "Dance Pop Hype",
    "src": "audio/starter_lets_go_hype.mp3"
  },
  {
    "n": 17,
    "id": "starter_vivaldi_summer",
    "title": "Summer Presto",
    "genre": "Classical",
    "src": "audio/starter_vivaldi_summer.mp3"
  },
  {
    "n": 18,
    "id": "starter_william_tell",
    "title": "William Tell Gallop",
    "genre": "Classical Fanfare",
    "src": "audio/starter_william_tell.mp3"
  },
  {
    "n": 19,
    "id": "starter_beethoven_5",
    "title": "Fate Motive",
    "genre": "Classical",
    "src": "audio/starter_beethoven_5.mp3"
  },
  {
    "n": 20,
    "id": "starter_latin_bateando",
    "title": "Bateando",
    "genre": "Latin Dembow",
    "src": "audio/starter_latin_bateando.mp3"
  },
  {
    "n": 21,
    "id": "starter_stealing_third",
    "title": "Stealing Third",
    "genre": "Latin Dembow",
    "src": "audio/starter_stealing_third.mp3"
  },
  {
    "n": 22,
    "id": "starter_take_home_plate",
    "title": "Take Home Plate",
    "genre": "Stadium Stomp",
    "src": "audio/starter_take_home_plate.mp3"
  },
  {
    "n": 23,
    "id": "starter_see_ya_rock",
    "title": "See Ya",
    "genre": "Ballpark Rock",
    "src": "audio/starter_see_ya_rock.mp3"
  },
  {
    "n": 24,
    "id": "starter_grand_slam_rap",
    "title": "Grand Slam",
    "genre": "Sports Rap",
    "src": "audio/starter_grand_slam_rap.mp3"
  },
  {
    "n": 25,
    "id": "starter_steal_second_stomp",
    "title": "Steal Second",
    "genre": "Dugout Stomp",
    "src": "audio/starter_steal_second_stomp.mp3"
  },
  {
    "n": 26,
    "id": "starter_top_of_lineup",
    "title": "Top of the Lineup",
    "genre": "Hype Pop",
    "src": "audio/starter_top_of_lineup.mp3"
  },
  {
    "n": 27,
    "id": "starter_we_dont_stop",
    "title": "We Don't Stop",
    "genre": "Motivational Rap",
    "src": "audio/starter_we_dont_stop.mp3"
  },
  {
    "n": 28,
    "id": "starter_batter_up_clap",
    "title": "Batter Up!",
    "genre": "Stadium Clap",
    "src": "audio/starter_batter_up_clap.mp3"
  },
  {
    "n": 29,
    "id": "starter_trophy_season_femme",
    "title": "Trophy Season",
    "genre": "Pop Anthem",
    "src": "audio/starter_trophy_season_femme.mp3"
  },
  {
    "n": 30,
    "id": "starter_trophy_season_male",
    "title": "Take the Mound",
    "genre": "Pop Anthem",
    "src": "audio/starter_trophy_season_male.mp3"
  },
  {
    "n": 31,
    "id": "starter_all_gas_drill",
    "title": "All Gas No Brakes",
    "genre": "Drill Hype",
    "src": "audio/starter_all_gas_drill.mp3"
  },
  {
    "n": 32,
    "id": "starter_speed_of_light",
    "title": "Speed of Light",
    "genre": "Base-Running Pop",
    "src": "audio/starter_speed_of_light.mp3"
  },
  {
    "n": 33,
    "id": "starter_own_the_day",
    "title": "Own the Day",
    "genre": "Big League Swagger",
    "src": "audio/starter_own_the_day.mp3"
  },
  {
    "n": 34,
    "id": "starter_outta_park_femme",
    "title": "Outta the Park",
    "genre": "Arena Rock",
    "src": "audio/starter_outta_park_femme.mp3"
  },
  {
    "n": 35,
    "id": "starter_outta_park_male",
    "title": "Boom Drop",
    "genre": "Arena Rock",
    "src": "audio/starter_outta_park_male.mp3"
  },
  {
    "n": 36,
    "id": "starter_unbreakable_rock",
    "title": "Look At Us Now",
    "genre": "Arena Rock",
    "src": "audio/starter_unbreakable_rock.mp3"
  },
  {
    "n": 37,
    "id": "starter_back_up_wall",
    "title": "Watch It Fly",
    "genre": "Slugger Rock",
    "src": "audio/starter_back_up_wall.mp3"
  },
  {
    "n": 38,
    "id": "starter_bring_the_heat",
    "title": "Bring the Heat",
    "genre": "Slugger Rock",
    "src": "audio/starter_bring_the_heat.mp3"
  },
  {
    "n": 39,
    "id": "starter_clear_fences_chant",
    "title": "Clear the Fences",
    "genre": "Stadium Chant",
    "src": "audio/starter_clear_fences_chant.mp3"
  },
  {
    "n": 40,
    "id": "starter_clear_fences_crunch",
    "title": "Fences Crunch",
    "genre": "Power Rock",
    "src": "audio/starter_clear_fences_crunch.mp3"
  },
  {
    "n": 41,
    "id": "starter_step_up_plate",
    "title": "Step Up to the Plate",
    "genre": "Stadium Rock",
    "src": "audio/starter_step_up_plate.mp3"
  },
  {
    "n": 42,
    "id": "starter_lets_go_riff",
    "title": "Let's Go Riff",
    "genre": "Stadium Rock",
    "src": "audio/starter_lets_go_riff.mp3"
  },
  {
    "n": 43,
    "id": "starter_taking_over",
    "title": "Taking Over",
    "genre": "Stadium Rock",
    "src": "audio/starter_taking_over.mp3"
  },
  {
    "n": 44,
    "id": "starter_make_way",
    "title": "Make Way",
    "genre": "Stadium Rock",
    "src": "audio/starter_make_way.mp3"
  },
  {
    "n": 45,
    "id": "starter_clear_the_lane",
    "title": "Clear the Lane",
    "genre": "Stadium Rock",
    "src": "audio/starter_clear_the_lane.mp3"
  },
  {
    "n": 46,
    "id": "starter_step_into_spotlight",
    "title": "Step Into the Spotlight",
    "genre": "Stadium Rock",
    "src": "audio/starter_step_into_spotlight.mp3"
  },
  {
    "n": 47,
    "id": "starter_turn_it_up_riff",
    "title": "Turn It Up",
    "genre": "Stadium Rock",
    "src": "audio/starter_turn_it_up_riff.mp3"
  },
  {
    "n": 48,
    "id": "starter_master_of_the_game",
    "title": "Master of the Game",
    "genre": "Stadium Rock",
    "src": "audio/starter_master_of_the_game.mp3"
  },
  {
    "n": 49,
    "id": "starter_clear_the_lane_rock",
    "title": "Clear the Lane Rock",
    "genre": "Stadium Rock",
    "src": "audio/starter_clear_the_lane_rock.mp3"
  },
  {
    "n": 50,
    "id": "starter_kickoff_chant",
    "title": "Kickoff Chant",
    "genre": "Stadium Rock",
    "src": "audio/starter_kickoff_chant.mp3"
  },
  {
    "n": 51,
    "id": "starter_stepping_on_field",
    "title": "Stepping on the Field",
    "genre": "Stadium Rock",
    "src": "audio/starter_stepping_on_field.mp3"
  },
  {
    "n": 52,
    "id": "starter_my_time_my_game",
    "title": "My Time, My Game",
    "genre": "Stadium Brass",
    "src": "audio/starter_my_time_my_game.mp3"
  },
  {
    "n": 53,
    "id": "starter_brass_fanfare",
    "title": "Brass Fanfare",
    "genre": "Stadium Brass",
    "src": "audio/starter_brass_fanfare.mp3"
  },
  {
    "n": 54,
    "id": "starter_own_the_night",
    "title": "Own the Night",
    "genre": "Stadium Brass",
    "src": "audio/starter_own_the_night.mp3"
  },
  {
    "n": 55,
    "id": "starter_champion_swagger",
    "title": "Champion Swagger",
    "genre": "Hip-Hop & Pop-Rap",
    "src": "audio/starter_champion_swagger.mp3"
  },
  {
    "n": 56,
    "id": "starter_amapiano_break",
    "title": "Amapiano Break",
    "genre": "Hip-Hop & Pop-Rap",
    "src": "audio/starter_amapiano_break.mp3"
  },
  {
    "n": 57,
    "id": "starter_full_price",
    "title": "Full Price",
    "genre": "Hip-Hop & Pop-Rap",
    "src": "audio/starter_full_price.mp3"
  },
  {
    "n": 58,
    "id": "starter_main_event_intro",
    "title": "Main Event Intro",
    "genre": "Hip-Hop & Pop-Rap",
    "src": "audio/starter_main_event_intro.mp3"
  },
  {
    "n": 59,
    "id": "starter_stadium_lights",
    "title": "Stadium Lights",
    "genre": "Hip-Hop & Pop-Rap",
    "src": "audio/starter_stadium_lights.mp3"
  },
  {
    "n": 60,
    "id": "starter_bye_bye_ball",
    "title": "Bye Bye Ball",
    "genre": "Latin & Caribbean",
    "src": "audio/starter_bye_bye_ball.mp3"
  },
  {
    "n": 61,
    "id": "starter_viene_el_bateador",
    "title": "Viene el Bateador",
    "genre": "Latin & Caribbean",
    "src": "audio/starter_viene_el_bateador.mp3"
  },
  {
    "n": 62,
    "id": "starter_out_the_park",
    "title": "Out the Park",
    "genre": "Latin & Caribbean",
    "src": "audio/starter_out_the_park.mp3"
  },
  {
    "n": 63,
    "id": "starter_walked_up_mound",
    "title": "Walked Up the Mound",
    "genre": "Latin & Caribbean",
    "src": "audio/starter_walked_up_mound.mp3"
  },
  {
    "n": 64,
    "id": "starter_full_count_heat",
    "title": "Full Count Heat",
    "genre": "Latin & Caribbean",
    "src": "audio/starter_full_count_heat.mp3"
  },
  {
    "n": 65,
    "id": "starter_championship_fanfare",
    "title": "Championship Fanfare",
    "genre": "Electronic & Cinematic",
    "src": "audio/starter_championship_fanfare.mp3"
  },
  {
    "n": 66,
    "id": "starter_arena_bass_drop",
    "title": "Arena Bass Drop",
    "genre": "Electronic & Cinematic",
    "src": "audio/starter_arena_bass_drop.mp3"
  },
  {
    "n": 67,
    "id": "starter_beethoven5_intro",
    "title": "Beethoven 5 Intro",
    "genre": "Ballpark Classical",
    "src": "audio/starter_beethoven5_intro.mp3"
  },
  {
    "n": 68,
    "id": "starter_beethoven5_horns",
    "title": "Beethoven 5 Horns",
    "genre": "Ballpark Classical",
    "src": "audio/starter_beethoven5_horns.mp3"
  },
  {
    "n": 69,
    "id": "starter_beethoven5_climax",
    "title": "Beethoven 5 Climax",
    "genre": "Ballpark Classical",
    "src": "audio/starter_beethoven5_climax.mp3"
  },
  {
    "n": 70,
    "id": "starter_valkyries_horns",
    "title": "Valkyries Horns",
    "genre": "Ballpark Classical",
    "src": "audio/starter_valkyries_horns.mp3"
  },
  {
    "n": 71,
    "id": "starter_valkyries_strings",
    "title": "Valkyries Strings",
    "genre": "Ballpark Classical",
    "src": "audio/starter_valkyries_strings.mp3"
  },
  {
    "n": 72,
    "id": "starter_1812_cannons",
    "title": "1812 Cannons",
    "genre": "Ballpark Classical",
    "src": "audio/starter_1812_cannons.mp3"
  },
  {
    "n": 73,
    "id": "starter_1812_march",
    "title": "1812 March",
    "genre": "Ballpark Classical",
    "src": "audio/starter_1812_march.mp3"
  },
  {
    "n": 74,
    "id": "starter_mountain_king_intro",
    "title": "Mountain King Intro",
    "genre": "Ballpark Classical",
    "src": "audio/starter_mountain_king_intro.mp3"
  },
  {
    "n": 75,
    "id": "starter_mountain_king_finale",
    "title": "Mountain King Finale",
    "genre": "Ballpark Classical",
    "src": "audio/starter_mountain_king_finale.mp3"
  }
];

  const params = new URLSearchParams(window.location.search);
  const coachEmail = (params.get('coach') || '').trim();
  const teamName = (params.get('team') || '').trim();
  const pickMode = params.get('pick') === '1';

  const shell = document.getElementById('pick-builder-shell');
  const panel = document.getElementById('pick-builder-panel');
  const toggle = document.getElementById('builder-toggle');
  const banner = document.getElementById('pick-banner');

  function setBuilderOpen(open) {
    if (!panel || !toggle) return;
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    shell?.classList.toggle('is-expanded', open);
    const tip = open
      ? '⚾ Player Pick Builder open — set your name, tap 1st Choice + Backup below, then copy or email ▴'
      : '⚾ Picking songs for your coach? Tap here to build & send your 1st Choice + Backup picks ▾';
    toggle.querySelector('span').textContent = tip;
  }

  if (pickMode) {
    setBuilderOpen(true);
    if (banner) banner.classList.remove('hidden');
  } else {
    setBuilderOpen(false);
  }

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    setBuilderOpen(open);
  });

  let first = null;
  let backup = null;
  let activeAudio = null;
  let activeBtn = null;
  const firstValue = document.getElementById('first-value');
  const backupValue = document.getElementById('backup-value');
  const firstPill = document.getElementById('first-pill');
  const backupPill = document.getElementById('backup-pill');
  const toast = document.getElementById('copy-toast');
  const searchInput = document.getElementById('track-search');
  const emptyFilter = document.getElementById('empty-filter');

  function labelFor(track) {
    return '#' + track.n + ' ' + track.title;
  }

  function syncPills() {
    if (!firstValue || !backupValue) return;
    firstValue.textContent = first ? labelFor(first) : 'Not set';
    backupValue.textContent = backup ? labelFor(backup) : 'Not set';
    firstPill?.classList.toggle('filled', !!first);
    backupPill?.classList.toggle('filled', !!backup);
    document.querySelectorAll('.track-card').forEach((card) => {
      const id = card.getAttribute('data-id');
      const firstBtn = card.querySelector('[data-action="first"]');
      const backupBtn = card.querySelector('[data-action="backup"]');
      if (firstBtn) firstBtn.classList.toggle('active', !!(first && first.id === id));
      if (backupBtn) backupBtn.classList.toggle('active', !!(backup && backup.id === id));
    });
  }

  function findTrack(id) {
    return TRACKS.find((t) => t.id === id) || null;
  }

  function stopPreview() {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    }
    if (activeBtn) {
      activeBtn.classList.remove('playing');
      activeBtn.textContent = '▶ Play';
    }
    activeAudio = null;
    activeBtn = null;
  }

  function applyFilter() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;
    document.querySelectorAll('.genre-accordion').forEach((acc) => {
      let genreHits = 0;
      acc.querySelectorAll('.track-card').forEach((card) => {
        const n = card.getAttribute('data-n') || '';
        const title = (card.getAttribute('data-title') || '').toLowerCase();
        const queryOk =
          !q ||
          title.includes(q) ||
          ('#' + n).includes(q) ||
          n === q.replace(/^#/, '');
        card.hidden = !queryOk;
        if (queryOk) {
          genreHits++;
          visible++;
        }
      });
      acc.classList.toggle('no-matches', genreHits === 0);
      if (q) {
        if (genreHits > 0) acc.open = true;
      } else {
        acc.open = false;
      }
    });
    if (emptyFilter) emptyFilter.hidden = visible > 0;
  }

  searchInput?.addEventListener('input', applyFilter);

  document.getElementById('genre-stack')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const card = btn.closest('.track-card');
    if (!card) return;
    const track = findTrack(card.getAttribute('data-id'));
    if (!track) return;
    const action = btn.getAttribute('data-action');

    if (action === 'play') {
      const audio = card.querySelector('audio');
      if (!audio) return;
      if (activeAudio === audio && !audio.paused) {
        stopPreview();
        return;
      }
      stopPreview();
      activeAudio = audio;
      activeBtn = btn;
      btn.classList.add('playing');
      btn.textContent = '⏹ Stop';
      audio.play().catch(() => stopPreview());
      audio.onended = stopPreview;
      return;
    }

    if (action === 'first') {
      if (first && first.id === track.id) first = null;
      else {
        first = track;
        if (backup && backup.id === track.id) backup = null;
      }
      if (!pickMode) setBuilderOpen(true);
      syncPills();
      return;
    }

    if (action === 'backup') {
      if (backup && backup.id === track.id) backup = null;
      else {
        backup = track;
        if (first && first.id === track.id) first = null;
      }
      if (!pickMode) setBuilderOpen(true);
      syncPills();
    }
  });

  function playerFields() {
    const name = (document.getElementById('player-name')?.value || '').trim();
    const jersey = (document.getElementById('jersey-number')?.value || '').trim();
    return { name, jersey };
  }

  function picksLine() {
    const { name, jersey } = playerFields();
    const who = (name || 'Player') + (jersey ? ' (#' + jersey + ')' : '');
    const a = first ? labelFor(first) : '(not set)';
    const b = backup ? labelFor(backup) : '(not set)';
    return '⚾ ' + who + ' — 1st Choice: ' + a + ' | Backup: ' + b;
  }

  function threadSubject() {
    const prefix = teamName ? '[' + teamName + '] ' : '';
    return prefix + 'Walk-Up Song Picks';
  }

  document.getElementById('copy-picks')?.addEventListener('click', async () => {
    const text = picksLine();
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (toast) {
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 3500);
    }
  });

  document.getElementById('email-picks')?.addEventListener('click', () => {
    const { name, jersey } = playerFields();
    const body =
      'Hi Coach,' +
      '\n\n' +
      picksLine() +
      '\n\nPlayer: ' +
      (name || '(name)') +
      '\nJersey #: ' +
      (jersey || '(jersey)') +
      '\n\nSent from the Walk-Up Music Song Jukebox.';
    const href =
      'mailto:' +
      encodeURIComponent(coachEmail) +
      '?subject=' +
      encodeURIComponent(threadSubject()) +
      '&body=' +
      encodeURIComponent(body);
    window.location.href = href;
  });

  document.getElementById('seven-search')?.addEventListener('click', () => {
    const q = (document.getElementById('seven-query')?.value || '').trim();
    const url =
      'https://www.7digital.com/search?q=' + encodeURIComponent(q || 'walk up song');
    window.open(url, '_blank', 'noopener');
  });

  function formatClipLength(raw) {
    const value = (raw || '').trim();
    if (!value) return '10 seconds';
    if (/^full$/i.test(value)) return "Full song (umpire's call)";
    if (/^\d+(\.\d+)?$/.test(value)) return value + ' seconds';
    return value;
  }

  const clipInput = document.getElementById('custom-clip-length');

  document.getElementById('email-mp3')?.addEventListener('click', () => {
    const name = (document.getElementById('mp3-name')?.value || '').trim();
    const jersey = (document.getElementById('mp3-jersey')?.value || '').trim();
    const start = (document.getElementById('mp3-start')?.value || '').trim();
    const clipLength = formatClipLength(clipInput?.value || '10');
    const subject =
      (teamName ? '[' + teamName + '] ' : '') + 'Custom Walk-Up MP3';
    const body =
      'Hi Coach,' +
      '\n\nPlease use the attached DRM-free .mp3 as my walk-up song.' +
      '\n\nPlayer: ' +
      (name || '(name)') +
      '\nJersey #: ' +
      (jersey || '(jersey)') +
      '\nStart Time: ' +
      (start || '(e.g. 0:45)') +
      '\nClip Length: ' +
      clipLength +
      '\n\nReminder: attach the downloaded .mp3 file before sending.' +
      '\n\nThanks!';
    const href =
      'mailto:' +
      encodeURIComponent(coachEmail) +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body);
    window.location.href = href;
  });

  const inviteText =
    'Hey Coach — can we use Walk-Up Music for walk-up songs this season? ' +
    '75 free built-in tracks, offline dugout playback, and custom MP3s welcome. ' +
    'Try it free: https://emeargp.github.io/walkup-music/';
  document.getElementById('copy-coach-invite')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(inviteText);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = inviteText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const toast = document.getElementById('invite-toast');
    if (toast) {
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 3500);
    }
  });

  const nameInput = document.getElementById('player-name');
  const jerseyInput = document.getElementById('jersey-number');
  const syncCommercial = () => {
    const mp3Name = document.getElementById('mp3-name');
    const mp3Jersey = document.getElementById('mp3-jersey');
    if (mp3Name && nameInput && !mp3Name.value) mp3Name.value = nameInput.value;
    if (mp3Jersey && jerseyInput && !mp3Jersey.value) mp3Jersey.value = jerseyInput.value;
  };
  nameInput?.addEventListener('change', syncCommercial);
  jerseyInput?.addEventListener('change', syncCommercial);

  syncPills();
  applyFilter();
})();
