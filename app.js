(function () {
  'use strict';

  const STORAGE_KEYS = {
    HISTORY: 'scheda_panatta_history_v1',
    DRAFT: 'scheda_panatta_draft_v1',
    SETTINGS: 'scheda_panatta_settings_v1',
    MACHINE_NOTES: 'scheda_panatta_machine_notes_v1',
    TIMERS: 'scheda_panatta_timers_v1'
  };

  // =========================================================
  // PROGRAM DEFINITION (Synced 100% with Scheda_Allenamento_Panatta.docx)
  // =========================================================
  const WARMUP_TEXT = '1 serie di prova leggera (circa metà carico) sul primo esercizio della giornata prima delle 3 serie allenanti.';

  const PROGRAM = [
    {
      id: 'seduta1',
      type: 'weights',
      dayName: 'Lunedì',
      dayShort: 'Lun',
      dayOfWeek: 1,
      badge: 'SEDUTA 1 · PESI',
      title: 'Seduta 1',
      subtitle: 'Glutei (Controllo & Spinta) + Parte Alta',
      shortFocus: 'Glutei + Alta',
      duration: '50–55 min',
      exercises: [
        {
          id: 's1_hip_thrust',
          trackId: 's1_hip_thrust',
          regKey: 'reg_hip_thrust',
          chartLabel: 'Hip Thrust (Lunedì · 10–12)',
          group: 'glutei',
          name: 'Hip Thrust (Macchinario)',
          alt: '',
          img: 'hip-thrust.jpg',
          sets: 3,
          minReps: 10,
          maxReps: 12,
          repsLabel: '3 × 10–12',
          restSec: 90,
          restLabel: '90"',
          note: 'Fermo di 1 secondo in alto stringendo bene i glutei; discesa lenta e controllata.'
        },
        {
          id: 's1_horiz_press',
          trackId: 's1_horiz_press',
          regKey: 'reg_horiz_press',
          chartLabel: 'Horizontal Leg Press',
          group: 'glutei',
          name: 'Adjustable Horizontal Leg Press',
          alt: '',
          img: 'horizontal-leg-press.jpg',
          sets: 3,
          minReps: 10,
          maxReps: 12,
          repsLabel: '3 × 10–12',
          restSec: 90,
          restLabel: '90"',
          note: 'Piedi leggermente alti sulla pedana per attivare di più glutei e femorali. Non bloccare di scatto le ginocchia.'
        },
        {
          id: 's1_leg_curl',
          trackId: 's1_leg_curl',
          regKey: 'reg_seated_leg_curl',
          chartLabel: 'Seated Leg Curl',
          group: 'gambe',
          name: 'Seated Leg Curl',
          alt: 'Leg Curl sdraiati',
          img: 'seated-leg-curl.jpg',
          sets: 3,
          minReps: 12,
          maxReps: 12,
          repsLabel: '3 × 12',
          restSec: 60,
          restLabel: '60"',
          note: 'Focus retro coscia; tieni il bacino fermo al sedile e controlla bene la risalita.'
        },
        {
          id: 's1_lat_pulldown',
          trackId: 's1_lat_pulldown',
          regKey: 'reg_lat_pulldown',
          chartLabel: 'Lat Pulldown / Lat Machine',
          group: 'upper',
          name: 'Lat Pulldown / Lat Machine',
          alt: '',
          img: 'lat-pulldown.jpg',
          sets: 3,
          minReps: 10,
          maxReps: 12,
          repsLabel: '3 × 10–12',
          restSec: 75,
          restLabel: '75"',
          note: 'Presa prona o inversa (quella più comoda). Porta la barra verso il petto alto aprendo le spalle.'
        },
        {
          id: 's1_vert_chest',
          trackId: 's1_vert_chest',
          regKey: 'reg_vert_chest',
          chartLabel: 'Vertical Chest Convergent',
          group: 'upper',
          name: 'Vertical Chest Convergent',
          alt: 'Multi Press (schienale a 0°)',
          img: 'vertical-chest.jpg',
          sets: 3,
          minReps: 10,
          maxReps: 12,
          repsLabel: '3 × 10–12',
          restSec: 75,
          restLabel: '75"',
          note: 'Schiena ben aderente allo schienale, gomiti leggermente più bassi delle spalle.'
        },
        {
          id: 's1_pushdown',
          trackId: 's1_pushdown',
          regKey: 'reg_pushdown',
          chartLabel: 'Push Down Tricipiti',
          group: 'upper',
          name: 'Push Down con asta ai cavi (tricipiti)',
          alt: '',
          img: 'triceps-station.jpg',
          sets: 3,
          minReps: 12,
          maxReps: 15,
          repsLabel: '3 × 12–15',
          restSec: 60,
          restLabel: '60"',
          note: 'Gomiti fermi lungo i fianchi, distendi completamente le braccia verso il basso senza dondolare.'
        }
      ]
    },
    {
      id: 'seduta2',
      type: 'weights',
      dayName: 'Martedì',
      dayShort: 'Mar',
      dayOfWeek: 2,
      badge: 'SEDUTA 2 · PESI',
      title: 'Seduta 2',
      subtitle: 'Glutei (Accosciata, Estensione & Medio Gluteo) + Schiena/Spalle',
      shortFocus: 'Glutei + Dorso',
      duration: '50–55 min',
      exercises: [
        {
          id: 's2_power_squat',
          trackId: 's2_power_squat',
          regKey: 'reg_power_squat',
          chartLabel: 'Power Squat (Macchinario)',
          group: 'glutei',
          name: 'Power Squat (Macchinario)',
          alt: 'Squat Machine',
          img: 'power-squat.jpg',
          sets: 3,
          minReps: 10,
          maxReps: 12,
          repsLabel: '3 × 10–12',
          restSec: 90,
          restLabel: '90"',
          note: 'Alternativa guidata e sicura allo squat libero. Scendi in modo controllato e spingi forte dai talloni.'
        },
        {
          id: 's2_master_gluteus',
          trackId: 's2_master_gluteus',
          regKey: 'reg_master_gluteus',
          chartLabel: 'Master Gluteus',
          group: 'glutei',
          name: 'Master Gluteus',
          alt: 'Gluteus Machine in piedi',
          img: 'master-gluteus.jpg',
          sets: 3,
          minReps: 12,
          maxReps: 12,
          perSide: true,
          repsLabel: '3 × 12/lato',
          restSec: 60,
          restLabel: '60"',
          note: 'Spinta fluida dietro senza inarcare la bassa schiena; pausa di 1 secondo nel punto di massima contrazione.'
        },
        {
          id: 's2_abductor',
          trackId: 's2_abductor',
          regKey: 'reg_abductor',
          chartLabel: 'Abductor Machine',
          group: 'glutei',
          name: 'Abductor Machine',
          alt: '',
          img: 'abductor-seated.jpg',
          sets: 3,
          minReps: 12,
          maxReps: 15,
          repsLabel: '3 × 12–15',
          restSec: 60,
          restLabel: '60"',
          note: 'Focus medio gluteo ed esterno coscia. Movimento controllato sia in apertura sia in chiusura.'
        },
        {
          id: 's2_rowing',
          trackId: 's2_rowing',
          regKey: 'reg_rowing',
          chartLabel: 'Rowing Machine',
          group: 'upper',
          name: 'Rowing Machine',
          alt: 'Vertical Row presa stretta',
          img: 'rowing-machine.jpg',
          sets: 3,
          minReps: 10,
          maxReps: 12,
          repsLabel: '3 × 10–12',
          restSec: 75,
          restLabel: '75"',
          note: 'Petto ben appoggiato al cuscino; tira i gomiti indietro avvicinando le scapole (ottimo per la postura).'
        },
        {
          id: 's2_deltoid',
          trackId: 's2_deltoid',
          regKey: 'reg_deltoid',
          chartLabel: 'Deltoid Machine',
          group: 'upper',
          name: 'Deltoid Machine',
          alt: 'Multi Press (schienale a 90°)',
          img: 'deltoid-machine.jpg',
          sets: 3,
          minReps: 12,
          maxReps: 12,
          repsLabel: '3 × 12',
          restSec: 60,
          restLabel: '60"',
          note: 'Spinta verticale fluida per le spalle, senza alzare i trapezi verso le orecchie.'
        },
        {
          id: 's2_cable_curl',
          trackId: 's2_cable_curl',
          regKey: 'reg_cable_curl',
          chartLabel: 'Curl ai cavi bassi',
          group: 'upper',
          name: 'Curl ai cavi bassi',
          alt: '',
          img: 'cable-curl.jpg',
          sets: 3,
          minReps: 12,
          maxReps: 15,
          repsLabel: '3 × 12–15',
          restSec: 60,
          restLabel: '60"',
          note: 'Più stabile rispetto a manubri o bilanciere libero; gomiti fermi ai fianchi, niente slanci.'
        }
      ]
    },
    {
      id: 'cardio',
      type: 'cardio',
      dayName: 'Mercoledì',
      dayShort: 'Mer',
      dayOfWeek: 3,
      badge: 'CARDIO & CORE',
      title: 'Tapis Roulant + Core',
      subtitle: 'Camminata in Salita (4–8%) + Crunch Addominali & Mobilità',
      shortFocus: 'Tapis + Core',
      duration: '50–55 min',
      treadmillImg: 'treadmill.jpg',
      phases: [
        {
          id: 'p_warmup',
          title: 'Fase 1 – Riscaldamento (5 min)',
          desc: 'Camminata in piano a passo comodo per attivare gradualmente il battito.'
        },
        {
          id: 'p_incline',
          title: 'Fase 2 – Camminata in salita (30–35 min)',
          desc: 'Pendenza tra 4% e 8%, velocità indicativa 4,5–5,5 km/h (ritmo sostenuto ma controllato). Evita di tenerti ai manubri laterali: i glutei lavoreranno molto di più!'
        },
        {
          id: 'p_cooldown',
          title: 'Fase 3 – Defaticamento (5 min)',
          desc: 'Torna gradualmente in piano rallentando il passo.'
        },
        {
          id: 'p_stretch',
          title: 'Mobilità finale (3–4 min)',
          desc: 'Stretching dolce per glutei e flessori dell’anca.'
        }
      ],
      coreExercise: {
        id: 'cardio_crunch',
        trackId: 'crunch_machine',
        regKey: 'reg_crunch',
        chartLabel: 'Abdominal Crunch Machine',
        group: 'core',
        name: 'Macchinario Crunch Addominali',
        alt: 'Crunch a terra su tappetino',
        img: 'crunch-machine.jpg',
        sets: 3,
        minReps: 15,
        maxReps: 15,
        repsLabel: '3 × 15',
        restSec: 50,
        restLabel: '45–60"',
        note: 'Espira durante la chiusura concentrandoti sull’addome, senza tirare con il collo o le braccia.'
      }
    },
    {
      id: 'seduta3',
      type: 'weights',
      dayName: 'Venerdì',
      dayShort: 'Ven',
      dayOfWeek: 5,
      badge: 'SEDUTA 3 · PESI',
      title: 'Seduta 3',
      subtitle: 'Glutei (Forza & Allungamento) + Postura/Core',
      shortFocus: 'Glutei + Core',
      duration: '50–55 min',
      exercises: [
        {
          id: 's3_hip_thrust',
          trackId: 's3_hip_thrust',
          regKey: 'reg_hip_thrust',
          chartLabel: 'Hip Thrust (Venerdì · 8–10)',
          group: 'glutei',
          name: 'Hip Thrust (Macchinario)',
          alt: 'Standing Hip Thrust (o Gluteus Machine in piedi)',
          img: 'hip-thrust.jpg',
          sets: 3,
          minReps: 8,
          maxReps: 10,
          repsLabel: '3 × 8–10',
          restSec: 105,
          restLabel: '90–120"',
          note: 'Carico leggermente più sfidante rispetto al Lunedì, mantenendo sempre tecnica pulita e pausa in alto.'
        },
        {
          id: 's3_leg_press_bridge',
          trackId: 's3_leg_press_bridge',
          regKey: 'reg_leg_press_bridge',
          chartLabel: 'Leg Press Bridge',
          group: 'glutei',
          name: 'Leg Press Bridge',
          alt: 'Leg Press Inclinata (piedi alti)',
          img: 'leg-press-bridge.jpg',
          sets: 3,
          minReps: 10,
          maxReps: 12,
          repsLabel: '3 × 10–12',
          restSec: 90,
          restLabel: '90"',
          note: 'Piedi alti e leggermente larghi sulla pedana per enfatizzare glutei (in allungamento) e femorali, con schiena ben aderente e zero stress lombare.'
        },
        {
          id: 's3_standing_abductor',
          trackId: 's3_standing_abductor',
          regKey: 'reg_standing_abductor',
          chartLabel: 'Standing Abductor Machine',
          group: 'glutei',
          name: 'Standing Abductor Machine',
          alt: 'Abductor Machine seduta',
          img: 'standing-abductor.jpg',
          sets: 3,
          minReps: 12,
          maxReps: 15,
          repsLabel: '3 × 12–15',
          restSec: 60,
          restLabel: '60"',
          note: 'Secondo stimolo settimanale sul medio gluteo: movimento fluido e controllato senza slanci del busto.'
        },
        {
          id: 's3_peck_back',
          trackId: 's3_peck_back',
          regKey: 'reg_peck_back',
          chartLabel: 'Peck Back – BACK (Postura)',
          group: 'upper',
          name: 'Peck Back – impostazione BACK',
          alt: '',
          img: 'peck-back.jpg',
          sets: 3,
          minReps: 12,
          maxReps: 15,
          repsLabel: '3 × 12–15',
          restSec: 60,
          restLabel: '60"',
          note: 'Deltoidi posteriori e apertura delle spalle: esercizio prezioso per mantenere una postura dritta.'
        },
        {
          id: 's3_peck_peck',
          trackId: 's3_peck_peck',
          regKey: 'reg_peck_peck',
          chartLabel: 'Peck Back – PECK (Petto)',
          group: 'upper',
          name: 'Peck Back – impostazione PECK',
          alt: 'Pectoral Machine',
          img: 'peck-back.jpg',
          sets: 3,
          minReps: 12,
          maxReps: 12,
          repsLabel: '3 × 12',
          restSec: 60,
          restLabel: '60"',
          note: 'Stessa postazione dell’esercizio #4 (basta cambiare la regolazione dei bracci): richiamo petto controllato.'
        },
        {
          id: 's3_crunch',
          trackId: 'crunch_machine',
          regKey: 'reg_crunch',
          chartLabel: 'Abdominal Crunch Machine',
          group: 'core',
          name: 'Abdominal Crunch Machine',
          alt: 'Crunch a terra su tappetino',
          img: 'crunch-machine.jpg',
          sets: 3,
          minReps: 15,
          maxReps: 15,
          repsLabel: '3 × 15',
          restSec: 50,
          restLabel: '45–60"',
          note: 'Espira durante la chiusura concentrandoti sull’addome, senza tirare con il collo o le braccia.'
        }
      ]
    }
  ];

  const GOLDEN_RULES = [
    {
      title: '1. Scegliere il peso giusto (il vero segreto)',
      body: 'Il carico è corretto quando le ultime 2–3 ripetizioni sono davvero impegnative, lasciando al massimo 1–2 ripetizioni "di riserva" eseguite bene. Se finisci la serie senza fatica, aumenta leggermente il peso.'
    },
    {
      title: '2. Come progredire (doppia progressione)',
      body: 'Su un esercizio 3×10–12 parti da un peso con cui fai bene 3×10. Nelle settimane successive prova a portare tutte le serie a 12; quando ci riesci in modo pulito, aumenta di uno scatto (+2,5 / +5 kg) e riparti da 10.'
    },
    {
      title: '3. Esecuzione lenta e di qualità sui glutei',
      body: 'Fase di spinta decisa, pausa di 1 secondo nel punto di massima contrazione (Hip Thrust, Master Gluteus, Abductor) e ritorno lento in circa 2 secondi. L’app memorizza automaticamente tutti i carichi.'
    },
    {
      title: '4. Durata del programma e recupero',
      body: 'Mantieni questa scheda per 8–12 settimane puntando a migliorare i carichi: cambiare esercizi ogni mese rallenta i risultati. Per la ricomposizione aiutano molto un buon apporto proteico quotidiano e un buon riposo.'
    }
  ];

  // =========================================================
  // STATE & PERSISTENCE
  // =========================================================
  const DEFAULT_SETTINGS = {
    weightStep: 2.5,
    autoRestTimer: true,
    soundEnabled: true,
    vibrateEnabled: true,
    largeText: false,
    keepScreenAwake: true,
    lastBackupAt: null,
    backupSnoozeUntil: null
  };

  const nowInit = new Date();
  let state = {
    tab: 'home',
    history: loadJSON(STORAGE_KEYS.HISTORY, []),
    draft: loadJSON(STORAGE_KEYS.DRAFT, null),
    settings: Object.assign({}, DEFAULT_SETTINGS, loadJSON(STORAGE_KEYS.SETTINGS, {})),
    machineNotes: loadJSON(STORAGE_KEYS.MACHINE_NOTES, {}),
    selectedChartTrackId: 's1_hip_thrust',
    openHistoryIds: {},
    calYear: nowInit.getFullYear(),
    calMonth: nowInit.getMonth(),
    calSelectedDayKey: null,
    editingMachineRegKey: null,
    historyEditor: null,
    restTimer: {
      active: false,
      finished: false,
      endAt: 0,
      remainingSec: 0,
      label: ''
    },
    tmTimer: {
      running: false,
      finished: false,
      phaseIdx: 0, // 0=warmup(5m), 1=incline(Nm), 2=cooldown(5m)
      remainingSec: 300,
      phaseEndAt: 0
    }
  };

  let workoutTickInterval = null;
  let restTickInterval = null;
  let tmTickInterval = null;
  let toastTimeout = null;
  let sharedAudioCtx = null;
  let wakeLockSentinel = null;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      if (val === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      showToast('Memoria del telefono piena: esporta un backup.');
    }
  }

  function applyAccessibilitySettings() {
    document.documentElement.classList.toggle('large-text', Boolean(state.settings.largeText));
  }

  function getImgSrc(filename) {
    if (window.INLINE_IMAGES && window.INLINE_IMAGES[filename]) {
      return window.INLINE_IMAGES[filename];
    }
    return 'assets/img/' + filename;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatNum(n) {
    if (n === '' || n === null || n === undefined || isNaN(Number(n))) return '';
    const v = Math.round(Number(n) * 10) / 10;
    return String(v).replace('.', ',');
  }

  function parseWeight(val) {
    if (val === '' || val === null || val === undefined) return '';
    const normalized = String(val).replace(',', '.').trim();
    if (normalized === '') return '';
    const num = Number(normalized);
    return isNaN(num) || num < 0 ? '' : Math.round(num * 10) / 10;
  }

  function formatDateIT(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' });
    } catch (_) {
      return iso;
    }
  }

  function formatShortDate(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit' });
    } catch (_) {
      return '';
    }
  }

  function toLocalDateInputValue(iso) {
    const d = iso ? new Date(iso) : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function dateKeyFromDate(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function getMondayStart(dateObj) {
    const d = new Date(dateObj);
    d.setHours(0, 0, 0, 0);
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return d;
  }

  function getCompletedSessionsThisWeek() {
    const mon = getMondayStart(new Date());
    const set = new Set();
    for (const h of state.history) {
      const d = new Date(h.date);
      if (d >= mon) set.add(h.sessionId);
    }
    return set;
  }

  function sortHistoryDesc() {
    state.history.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  function getLastSessionLog(sessionId) {
    for (const h of state.history) {
      if (h.sessionId === sessionId) return h;
    }
    return null;
  }

  function getLastExerciseRecord(trackId) {
    for (const h of state.history) {
      if (!h.exercises) continue;
      const found = h.exercises.find((e) => e.trackId === trackId && e.sets && e.sets.some((s) => s.done));
      if (found) return { entry: found, date: h.date };
    }
    return null;
  }

  function getLastCardioRecord() {
    for (const h of state.history) {
      if (h.sessionId === 'cardio' && h.cardio) return h;
    }
    return null;
  }

  function getAllTrackableExercises() {
    const seen = new Set();
    const groups = { glutei: [], gambe: [], upper: [], core: [] };
    for (const sess of PROGRAM) {
      if (sess.type === 'weights') {
        for (const ex of sess.exercises) {
          if (!seen.has(ex.trackId)) {
            seen.add(ex.trackId);
            groups[ex.group].push(ex);
          }
        }
      } else if (sess.coreExercise && !seen.has(sess.coreExercise.trackId)) {
        seen.add(sess.coreExercise.trackId);
        groups.core.push(sess.coreExercise);
      }
    }
    return groups;
  }

  function getSessionById(id) {
    return PROGRAM.find((s) => s.id === id) || PROGRAM[0];
  }

  function getRecommendedSessionId() {
    const todayDow = new Date().getDay();
    const exact = PROGRAM.find((s) => s.dayOfWeek === todayDow);
    if (exact) return exact.id;
    const doneWeek = getCompletedSessionsThisWeek();
    const nextPending = PROGRAM.find((s) => !doneWeek.has(s.id));
    return nextPending ? nextPending.id : 'seduta1';
  }

  // =========================================================
  // AUDIO, VIBRATION & SCREEN WAKE LOCK
  // =========================================================
  function unlockAudio() {
    if (!state.settings.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx.state === 'suspended') {
        sharedAudioCtx.resume().catch(() => {});
      }
    } catch (_) {}
  }

  function playChime(triple) {
    if (state.settings.vibrateEnabled && navigator.vibrate) {
      try { navigator.vibrate(triple ? [200, 90, 200, 90, 280] : [180, 90, 220]); } catch (_) {}
    }
    if (!state.settings.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      const ctx = sharedAudioCtx;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const notes = triple ? [587, 740, 880] : [660, 880];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.18);
        gain.gain.setValueAtTime(0.001, now + idx * 0.18);
        gain.gain.exponentialRampToValueAtTime(0.20, now + idx * 0.18 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.18 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.18);
        osc.stop(now + idx * 0.18 + 0.24);
      });
    } catch (_) {}
  }

  function syncWakeLock() {
    const shouldKeepAwake = Boolean(
      state.settings.keepScreenAwake &&
      document.visibilityState === 'visible' &&
      (state.draft || state.restTimer.active || state.tmTimer.running)
    );
    if (!('wakeLock' in navigator)) return;
    if (shouldKeepAwake) {
      if (!wakeLockSentinel) {
        navigator.wakeLock.request('screen').then((sentinel) => {
          wakeLockSentinel = sentinel;
          sentinel.addEventListener('release', () => {
            if (wakeLockSentinel === sentinel) wakeLockSentinel = null;
          });
        }).catch(() => {});
      }
    } else if (wakeLockSentinel) {
      const s = wakeLockSentinel;
      wakeLockSentinel = null;
      s.release().catch(() => {});
    }
  }

  function persistTimers() {
    saveJSON(STORAGE_KEYS.TIMERS, {
      restTimer: state.restTimer,
      tmTimer: state.tmTimer
    });
  }

  function restoreTimers() {
    const saved = loadJSON(STORAGE_KEYS.TIMERS, null);
    if (!saved) return;
    if (saved.restTimer && saved.restTimer.active) {
      const rem = Math.ceil((saved.restTimer.endAt - Date.now()) / 1000);
      if (rem > 0) {
        state.restTimer = Object.assign({}, saved.restTimer, { remainingSec: rem, finished: false });
        updateRestBarUI();
        startRestInterval();
      } else {
        stopRestTimer(false);
      }
    }
    if (saved.tmTimer && state.draft && state.draft.type === 'cardio') {
      state.tmTimer = Object.assign({}, state.tmTimer, saved.tmTimer);
      if (state.tmTimer.running) {
        catchUpTreadmillTimer();
        if (state.tmTimer.running) startTmTick();
      }
    }
  }

  function startRestInterval() {
    if (restTickInterval) clearInterval(restTickInterval);
    restTickInterval = setInterval(() => {
      if (!state.restTimer.active) return;
      const rem = Math.ceil((state.restTimer.endAt - Date.now()) / 1000);
      if (rem <= 0) {
        state.restTimer.remainingSec = 0;
        if (!state.restTimer.finished) {
          state.restTimer.finished = true;
          playChime(false);
          persistTimers();
        }
        clearInterval(restTickInterval);
        restTickInterval = null;
      } else {
        state.restTimer.remainingSec = rem;
      }
      updateRestBarUI();
    }, 250);
  }

  // =========================================================
  // REST TIMER LOGIC
  // =========================================================
  function startRestTimer(seconds, exerciseName) {
    unlockAudio();
    stopRestTimer(true);
    state.restTimer = {
      active: true,
      finished: false,
      endAt: Date.now() + seconds * 1000,
      remainingSec: seconds,
      label: exerciseName || 'Prossima serie'
    };
    persistTimers();
    updateRestBarUI();
    syncWakeLock();
    startRestInterval();
  }

  function adjustRestTimer(deltaSec) {
    if (!state.restTimer.active) return;
    unlockAudio();
    if (state.restTimer.finished) {
      if (deltaSec > 0) startRestTimer(deltaSec, state.restTimer.label);
      return;
    }
    const newEnd = Math.max(Date.now() + 1000, state.restTimer.endAt + deltaSec * 1000);
    state.restTimer.endAt = newEnd;
    state.restTimer.remainingSec = Math.ceil((newEnd - Date.now()) / 1000);
    persistTimers();
    updateRestBarUI();
  }

  function stopRestTimer(silent) {
    if (restTickInterval) {
      clearInterval(restTickInterval);
      restTickInterval = null;
    }
    state.restTimer.active = false;
    state.restTimer.finished = false;
    persistTimers();
    if (!silent) {
      updateRestBarUI();
      syncWakeLock();
    }
  }

  function updateRestBarUI() {
    const bar = document.getElementById('restBar');
    if (!bar) return;
    if (!state.restTimer.active) {
      bar.classList.remove('visible', 'finished');
      return;
    }
    bar.classList.add('visible');
    bar.classList.toggle('finished', state.restTimer.finished);
    document.getElementById('restTimeDisplay').textContent = state.restTimer.finished
      ? 'VIA!'
      : formatMMSS(state.restTimer.remainingSec);
    document.getElementById('restStateTitle').textContent = state.restTimer.finished
      ? 'Recupero finito!'
      : 'Recupero';
    document.getElementById('restExerciseLabel').textContent = state.restTimer.label;
    document.getElementById('restCloseBtn').textContent = state.restTimer.finished ? 'OK' : 'Salta';
  }

  // =========================================================
  // GUIDED 3-PHASE TREADMILL TIMER (MERCOLEDÌ)
  // =========================================================
  function getTreadmillPhasesConfig() {
    const inclineMin = (state.draft && state.draft.cardio && Number(state.draft.cardio.minutes) > 0)
      ? Math.round(Number(state.draft.cardio.minutes))
      : 35;
    return [
      { key: 'p_warmup',   title: 'Fase 1 · Riscaldamento', hint: '5 min in piano a passo comodo',           sec: 5 * 60 },
      { key: 'p_incline',  title: 'Fase 2 · Salita 4–8%',   hint: inclineMin + ' min senza tenerti ai manubri', sec: inclineMin * 60 },
      { key: 'p_cooldown', title: 'Fase 3 · Defaticamento', hint: '5 min in piano rallentando il passo',     sec: 5 * 60 }
    ];
  }

  function stopTmInterval() {
    if (tmTickInterval) {
      clearInterval(tmTickInterval);
      tmTickInterval = null;
    }
  }

  function resetTreadmillTimer() {
    stopTmInterval();
    const cfg = getTreadmillPhasesConfig();
    state.tmTimer = {
      running: false,
      finished: false,
      phaseIdx: 0,
      remainingSec: cfg[0].sec,
      phaseEndAt: 0
    };
    persistTimers();
    updateTreadmillTimerDOM();
    syncWakeLock();
  }

  function toggleTreadmillTimer() {
    unlockAudio();
    if (state.tmTimer.finished) {
      resetTreadmillTimer();
    }
    if (state.tmTimer.running) {
      const rem = Math.max(1, Math.ceil((state.tmTimer.phaseEndAt - Date.now()) / 1000));
      state.tmTimer.running = false;
      state.tmTimer.remainingSec = rem;
      stopTmInterval();
      persistTimers();
      updateTreadmillTimerDOM();
      syncWakeLock();
    } else {
      const cfg = getTreadmillPhasesConfig();
      const curSec = state.tmTimer.remainingSec > 0 ? state.tmTimer.remainingSec : cfg[state.tmTimer.phaseIdx].sec;
      state.tmTimer.running = true;
      state.tmTimer.phaseEndAt = Date.now() + curSec * 1000;
      persistTimers();
      startTmTick();
      updateTreadmillTimerDOM();
      syncWakeLock();
    }
  }

  function catchUpTreadmillTimer() {
    if (!state.tmTimer.running) return;
    const cfg = getTreadmillPhasesConfig();
    let now = Date.now();
    let changed = false;
    while (state.tmTimer.running && state.tmTimer.phaseEndAt <= now) {
      if (state.draft && state.draft.type === 'cardio') {
        state.draft.phasesDone[cfg[state.tmTimer.phaseIdx].key] = true;
        saveJSON(STORAGE_KEYS.DRAFT, state.draft);
      }
      changed = true;
      if (state.tmTimer.phaseIdx < 2) {
        const overshootMs = now - state.tmTimer.phaseEndAt;
        state.tmTimer.phaseIdx += 1;
        const nextMs = cfg[state.tmTimer.phaseIdx].sec * 1000;
        state.tmTimer.phaseEndAt = now + nextMs - overshootMs;
        state.tmTimer.remainingSec = Math.max(0, Math.ceil((state.tmTimer.phaseEndAt - now) / 1000));
      } else {
        stopTmInterval();
        state.tmTimer.running = false;
        state.tmTimer.finished = true;
        state.tmTimer.remainingSec = 0;
        break;
      }
    }
    if (state.tmTimer.running) {
      state.tmTimer.remainingSec = Math.max(1, Math.ceil((state.tmTimer.phaseEndAt - now) / 1000));
    }
    if (changed) {
      persistTimers();
      playChime(state.tmTimer.finished);
      if (state.tab === 'workout') renderMain(true);
    } else {
      updateTreadmillTimerDOM();
    }
  }

  function advanceTreadmillPhase(autoTriggered) {
    unlockAudio();
    const cfg = getTreadmillPhasesConfig();
    if (state.draft && state.draft.type === 'cardio') {
      const doneKey = cfg[state.tmTimer.phaseIdx].key;
      state.draft.phasesDone[doneKey] = true;
      saveJSON(STORAGE_KEYS.DRAFT, state.draft);
    }

    if (state.tmTimer.phaseIdx < 2) {
      state.tmTimer.phaseIdx += 1;
      const nextSec = cfg[state.tmTimer.phaseIdx].sec;
      state.tmTimer.remainingSec = nextSec;
      if (state.tmTimer.running) {
        state.tmTimer.phaseEndAt = Date.now() + nextSec * 1000;
      }
      persistTimers();
      playChime(false);
      showToast('Cambio fase: ' + cfg[state.tmTimer.phaseIdx].title);
      if (state.tab === 'workout') renderMain(true);
    } else {
      stopTmInterval();
      state.tmTimer.running = false;
      state.tmTimer.finished = true;
      state.tmTimer.remainingSec = 0;
      persistTimers();
      syncWakeLock();
      playChime(true);
      showToast('🎉 Tapis Roulant completato! Passa al Crunch Addominali');
      if (state.tab === 'workout') renderMain(true);
    }
  }

  function startTmTick() {
    stopTmInterval();
    tmTickInterval = setInterval(() => {
      if (!state.tmTimer.running) return;
      const rem = Math.ceil((state.tmTimer.phaseEndAt - Date.now()) / 1000);
      if (rem <= 0) {
        advanceTreadmillPhase(true);
      } else {
        state.tmTimer.remainingSec = rem;
        updateTreadmillTimerDOM();
      }
    }, 400);
  }

  function updateTreadmillTimerDOM() {
    const box = document.getElementById('tmTimerBox');
    if (!box) return;
    const cfg = getTreadmillPhasesConfig();
    const curPhase = cfg[state.tmTimer.phaseIdx] || cfg[0];
    const clockEl = document.getElementById('tmClock');
    const nameEl = document.getElementById('tmPhaseName');
    const hintEl = document.getElementById('tmPhaseHint');
    const toggleBtn = document.getElementById('tmToggleBtn');

    if (clockEl) clockEl.textContent = state.tmTimer.finished ? 'FINE!' : formatMMSS(state.tmTimer.remainingSec);
    if (nameEl) nameEl.textContent = state.tmTimer.finished ? 'Tapis Roulant completato ✓' : curPhase.title;
    if (hintEl) hintEl.textContent = state.tmTimer.finished ? 'Bravissima! Ora Crunch Addominali + Stretching' : curPhase.hint;
    if (toggleBtn) toggleBtn.textContent = state.tmTimer.running ? '⏸ Pausa' : (state.tmTimer.finished ? '↺ Riavvia' : '▶ Avvia Tapis');

    for (let i = 0; i < 3; i++) {
      const seg = document.getElementById('tmSeg' + i);
      if (!seg) continue;
      let pct = 0;
      if (state.tmTimer.finished || i < state.tmTimer.phaseIdx) pct = 100;
      else if (i === state.tmTimer.phaseIdx) {
        const tot = Math.max(1, cfg[i].sec);
        pct = Math.max(0, Math.min(100, ((tot - state.tmTimer.remainingSec) / tot) * 100));
      }
      seg.style.width = pct.toFixed(1) + '%';
    }
  }

  // =========================================================
  // WORKOUT DRAFT CREATION & COMPLETION
  // =========================================================
  function createDraftForSession(sessionId) {
    const sess = getSessionById(sessionId);
    const nowIso = new Date().toISOString();

    if (sess.type === 'cardio') {
      const lastCardio = getLastCardioRecord();
      const lastCore = getLastExerciseRecord(sess.coreExercise.trackId);
      const coreSets = [];
      for (let i = 0; i < sess.coreExercise.sets; i++) {
        const prevSet = lastCore && lastCore.entry.sets[i];
        const prevW = prevSet && prevSet.weight !== '' && prevSet.weight !== undefined ? prevSet.weight : '';
        coreSets.push({
          weight: '',
          prevWeight: prevW,
          reps: prevSet && prevSet.reps ? prevSet.reps : sess.coreExercise.minReps,
          done: false
        });
      }
      return {
        sessionId: sess.id,
        type: 'cardio',
        startedAt: Date.now(),
        date: nowIso,
        phasesDone: { p_warmup: false, p_incline: false, p_cooldown: false, p_stretch: false },
        cardio: {
          minutes: lastCardio && lastCardio.cardio ? lastCardio.cardio.minutes : 35,
          incline: lastCardio && lastCardio.cardio ? lastCardio.cardio.incline : 6,
          speed: lastCardio && lastCardio.cardio ? lastCardio.cardio.speed : 5.0
        },
        core: {
          id: sess.coreExercise.id,
          trackId: sess.coreExercise.trackId,
          name: sess.coreExercise.name,
          usingAlt: false,
          sets: coreSets
        },
        notes: ''
      };
    }

    const exercises = sess.exercises.map((ex) => {
      const prev = getLastExerciseRecord(ex.trackId);
      const sets = [];
      for (let i = 0; i < ex.sets; i++) {
        const prevSet = prev && prev.entry.sets[i];
        const prevW = prevSet && prevSet.weight !== '' && prevSet.weight !== undefined ? prevSet.weight : '';
        sets.push({
          weight: '',
          prevWeight: prevW,
          reps: prevSet && prevSet.reps ? prevSet.reps : ex.minReps,
          done: false
        });
      }
      return {
        id: ex.id,
        trackId: ex.trackId,
        name: ex.name,
        usingAlt: false,
        sets
      };
    });

    return {
      sessionId: sess.id,
      type: 'weights',
      startedAt: Date.now(),
      date: nowIso,
      warmupDone: false,
      exercises,
      notes: ''
    };
  }

  function startSession(sessionId, forceNew) {
    if (!forceNew && state.draft && state.draft.sessionId === sessionId) {
      switchTab('workout');
      return;
    }
    if (!forceNew && state.draft && state.draft.sessionId !== sessionId) {
      const activeSess = getSessionById(state.draft.sessionId);
      const ok = window.confirm(
        'Hai già un allenamento in corso (' + activeSess.title + '). Vuoi sostituirlo e iniziare ' + getSessionById(sessionId).title + '?'
      );
      if (!ok) return;
    }
    stopRestTimer(false);
    resetTreadmillTimer();
    state.draft = createDraftForSession(sessionId);
    saveJSON(STORAGE_KEYS.DRAFT, state.draft);
    syncWakeLock();
    switchTab('workout');
    showToast('Allenamento avviato! Buon lavoro 💪');
  }

  function discardDraft() {
    if (!state.draft) return;
    if (!window.confirm('Vuoi annullare l’allenamento in corso senza salvarlo?')) return;
    stopRestTimer(false);
    resetTreadmillTimer();
    state.draft = null;
    saveJSON(STORAGE_KEYS.DRAFT, null);
    syncWakeLock();
    switchTab('home');
    showToast('Allenamento annullato');
  }

  function saveCompletedWorkout() {
    if (!state.draft) return;
    const sess = getSessionById(state.draft.sessionId);
    const durationMin = Math.max(1, Math.round((Date.now() - state.draft.startedAt) / 60000));

    let entry;
    let totalDoneSets = 0;
    let totalVolume = 0;
    const newPRs = [];

    if (state.draft.type === 'cardio') {
      const coreDoneSets = state.draft.core.sets.filter((s) => s.done);
      totalDoneSets = coreDoneSets.length;
      const phasesCompleted = Object.values(state.draft.phasesDone).filter(Boolean).length;
      if (phasesCompleted === 0 && totalDoneSets === 0) {
        if (!window.confirm('Non hai ancora spuntato nessuna fase o serie. Vuoi salvare comunque la seduta?')) return;
      }
      entry = {
        id: 'w_' + Date.now(),
        sessionId: sess.id,
        sessionTitle: sess.title,
        dayName: sess.dayName,
        type: 'cardio',
        date: new Date().toISOString(),
        durationMin,
        phasesDone: Object.assign({}, state.draft.phasesDone),
        cardio: Object.assign({}, state.draft.cardio),
        exercises: [
          {
            id: state.draft.core.id,
            trackId: state.draft.core.trackId,
            name: state.draft.core.usingAlt ? sess.coreExercise.alt : sess.coreExercise.name,
            usingAlt: state.draft.core.usingAlt,
            sets: state.draft.core.sets.map((s) => ({
              weight: parseWeight(s.weight),
              reps: Number(s.reps) || 0,
              done: Boolean(s.done)
            }))
          }
        ],
        notes: (state.draft.notes || '').trim()
      };
    } else {
      const cleanedExercises = state.draft.exercises.map((exDraft, idx) => {
        const def = sess.exercises[idx];
        const cleanedSets = exDraft.sets.map((s) => ({
          weight: parseWeight(s.weight),
          reps: Number(s.reps) || 0,
          done: Boolean(s.done)
        }));
        const doneSets = cleanedSets.filter((s) => s.done);
        totalDoneSets += doneSets.length;

        let maxW = 0;
        for (const s of doneSets) {
          const w = Number(s.weight) || 0;
          if (w > maxW) maxW = w;
          totalVolume += w * (s.reps || 0);
        }
        const usedName = exDraft.usingAlt && def.alt ? def.alt : def.name;
        if (maxW > 0) {
          const prevBest = getBestWeightForTrack(exDraft.trackId);
          if (prevBest > 0 && maxW > prevBest) {
            newPRs.push(usedName + ' (' + formatNum(maxW) + ' kg)');
          }
        }
        return {
          id: exDraft.id,
          trackId: exDraft.trackId,
          name: usedName,
          usingAlt: exDraft.usingAlt,
          sets: cleanedSets
        };
      });

      if (totalDoneSets === 0) {
        if (!window.confirm('Non hai ancora spuntato nessuna serie come completata (✓). Vuoi salvare comunque?')) return;
      }

      entry = {
        id: 'w_' + Date.now(),
        sessionId: sess.id,
        sessionTitle: sess.title,
        dayName: sess.dayName,
        type: 'weights',
        date: new Date().toISOString(),
        durationMin,
        warmupDone: Boolean(state.draft.warmupDone),
        exercises: cleanedExercises,
        totalVolume: Math.round(totalVolume),
        notes: (state.draft.notes || '').trim()
      };
    }

    state.history.unshift(entry);
    sortHistoryDesc();
    saveJSON(STORAGE_KEYS.HISTORY, state.history);
    stopRestTimer(false);
    resetTreadmillTimer();
    state.draft = null;
    saveJSON(STORAGE_KEYS.DRAFT, null);
    syncWakeLock();

    openSummaryModal(entry, totalDoneSets, newPRs);
    switchTab('home');
  }

  function getBestWeightForTrack(trackId) {
    let best = 0;
    for (const h of state.history) {
      if (!h.exercises) continue;
      const ex = h.exercises.find((e) => e.trackId === trackId);
      if (!ex || !ex.sets) continue;
      for (const s of ex.sets) {
        if (s.done && Number(s.weight) > best) best = Number(s.weight);
      }
    }
    return best;
  }

  function renderPreviousCardHTML(exDef, prevRecord) {
    if (!prevRecord || !prevRecord.entry || !prevRecord.entry.sets) {
      return `
        <div class="prev-card first-time">
          <span>🎯</span>
          <span>Prima seduta · Scegli un peso con 1–2 rip di margine</span>
        </div>
      `;
    }
    const doneSets = prevRecord.entry.sets.filter((s) => s.done);
    if (doneSets.length === 0) {
      return `
        <div class="prev-card first-time">
          <span>🎯</span>
          <span>Inizia con un peso gestibile e spunta le serie fatte</span>
        </div>
      `;
    }

    const weights = doneSets.map((s) => Number(s.weight) || 0);
    const maxW = Math.max(...weights);
    const minW = Math.min(...weights);
    const uniformW = maxW === minW;
    const dateLabel = formatDateIT(prevRecord.date);

    const headerWeightBadge = maxW <= 0
      ? '0 kg (corpo libero)'
      : (uniformW ? 'Carico: ' + formatNum(maxW) + ' kg' : 'Max: ' + formatNum(maxW) + ' kg');

    const pillsHtml = doneSets.map((s, idx) => {
      const w = Number(s.weight) || 0;
      const valText = uniformW
        ? (s.reps + ' rip')
        : (formatNum(w) + 'kg · ' + s.reps);
      return `<div class="prev-pill"><span>S${idx + 1}</span> ${esc(valText)}</div>`;
    }).join('');

    const hitAllMax = doneSets.length >= exDef.sets
      && doneSets.every((s) => (s.reps || 0) >= exDef.maxReps)
      && uniformW;

    let coachStrip = '';
    if (hitAllMax && maxW > 0) {
      const nextWeight = formatNum(maxW + state.settings.weightStep);
      const hint = exDef.minReps < exDef.maxReps
        ? 'Prova ' + nextWeight + ' kg ripartendo da ' + exDef.minReps + ' rip'
        : 'Se ti senti sicura prova ' + nextWeight + ' kg';
      coachStrip = `
        <div class="prev-coach-strip">
          <span>✨</span>
          <span>Pronta a salire! ${esc(hint)}</span>
        </div>
      `;
    }

    return `
      <div class="prev-card">
        <div class="prev-card-head">
          <span class="prev-card-label">Ultima volta · ${esc(dateLabel)}</span>
          <span class="prev-card-weight-badge">${esc(headerWeightBadge)}</span>
        </div>
        <div class="prev-pills">${pillsHtml}</div>
        ${coachStrip}
      </div>
    `;
  }

  function renderMachineRegButtonHTML(regKey, machineName, imgName) {
    const saved = (state.machineNotes[regKey] || '').trim();
    if (saved) {
      return `
        <button type="button" class="machine-reg-row" data-edit-reg="${esc(regKey)}" data-reg-title="${esc(machineName)}" data-reg-img="${esc(imgName)}">
          <span>⚙️ <strong>Regolazione:</strong> ${esc(saved)}</span>
          <span class="machine-reg-edit">Modifica</span>
        </button>
      `;
    }
    return `
      <button type="button" class="machine-reg-row is-empty" data-edit-reg="${esc(regKey)}" data-reg-title="${esc(machineName)}" data-reg-img="${esc(imgName)}">
        <span>⚙️ Segna regolazione macchina (sedile, schienale...)</span>
        <span class="machine-reg-edit">+ Aggiungi</span>
      </button>
    `;
  }

  function getTrackMeta(trackId) {
    if (trackId === '__cardio__') {
      const c = getSessionById('cardio');
      return {
        name: 'Tapis Roulant · Camminata in Salita',
        img: c.treadmillImg,
        regKey: null,
        target: '30–35 min · 4–8%',
        groupLabel: 'Cardio · Mercoledì',
        note: 'Camminata in salita sostenuta senza tenersi ai manubri laterali.'
      };
    }
    const groupNames = {
      glutei: 'Focus Glutei',
      gambe: 'Gambe',
      upper: 'Parte Alta & Postura',
      core: 'Core & Addome'
    };
    for (const s of PROGRAM) {
      if (s.type === 'weights') {
        const found = s.exercises.find((e) => e.trackId === trackId);
        if (found) {
          return {
            name: found.chartLabel || found.name,
            img: found.img,
            regKey: found.regKey,
            target: found.repsLabel + ' · Rec. ' + found.restLabel,
            groupLabel: groupNames[found.group] || 'Macchinario Panatta',
            note: found.note
          };
        }
      } else if (s.coreExercise && s.coreExercise.trackId === trackId) {
        const c = s.coreExercise;
        return {
          name: c.chartLabel || c.name,
          img: c.img,
          regKey: c.regKey,
          target: c.repsLabel + ' · Rec. ' + c.restLabel,
          groupLabel: groupNames[c.group] || 'Core',
          note: c.note
        };
      }
    }
    return null;
  }

  // =========================================================
  // RENDERING ROUTER
  // =========================================================
  function switchTab(tabName) {
    state.tab = tabName;
    document.querySelectorAll('.nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tabName);
    });
    updateHeader();
    renderMain(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateHeader() {
    const titleEl = document.getElementById('headerTitle');
    const subEl = document.getElementById('headerSubtitle');
    const badgeEl = document.getElementById('headerBadge');
    const dotEl = document.getElementById('activeWorkoutDot');
    dotEl.style.display = state.draft ? 'block' : 'none';

    if (state.tab === 'home') {
      titleEl.textContent = 'La Mia Scheda';
      subEl.textContent = 'Tonificazione & Focus Glutei · Panatta v1.0';
      const doneCount = getCompletedSessionsThisWeek().size;
      badgeEl.textContent = doneCount + '/4 settimana';
    } else if (state.tab === 'workout') {
      if (state.draft) {
        const s = getSessionById(state.draft.sessionId);
        titleEl.textContent = s.title + ' · ' + s.dayName;
        subEl.textContent = s.subtitle;
        badgeEl.textContent = s.duration;
      } else {
        titleEl.textContent = 'Scegli Allenamento';
        subEl.textContent = 'Avvia una seduta per tracciare carichi e tempi';
        badgeEl.textContent = '50–55 min';
      }
    } else if (state.tab === 'progress') {
      titleEl.textContent = 'I Miei Progressi';
      subEl.textContent = 'Glutei, calendario, grafici e storico';
      badgeEl.textContent = state.history.length + ' sedute';
    } else {
      titleEl.textContent = 'Guida & Impostazioni';
      subEl.textContent = 'Regole d’oro, timer e accessibilità';
      badgeEl.textContent = 'v1.0';
    }
  }

  function renderMain(preserveScroll) {
    const main = document.getElementById('mainContent');
    const prevScrollY = preserveScroll ? window.scrollY : 0;
    clearWorkoutTick();

    if (state.tab === 'home') {
      main.innerHTML = renderHomeHTML();
      bindHomeEvents();
    } else if (state.tab === 'workout') {
      main.innerHTML = renderWorkoutHTML();
      bindWorkoutEvents();
      if (state.draft) {
        startWorkoutTick();
        if (state.draft.type === 'cardio') updateTreadmillTimerDOM();
      }
    } else if (state.tab === 'progress') {
      main.innerHTML = renderProgressHTML();
      bindProgressEvents();
    } else {
      main.innerHTML = renderGuideHTML();
      bindGuideEvents();
    }

    if (preserveScroll) {
      window.scrollTo(0, prevScrollY);
    }
  }

  function clearWorkoutTick() {
    if (workoutTickInterval) {
      clearInterval(workoutTickInterval);
      workoutTickInterval = null;
    }
  }

  function startWorkoutTick() {
    clearWorkoutTick();
    const updateClock = () => {
      const el = document.getElementById('liveWorkoutClock');
      if (!el || !state.draft) return;
      const elapsedSec = Math.floor((Date.now() - state.draft.startedAt) / 1000);
      el.textContent = formatMMSS(elapsedSec);
    };
    updateClock();
    workoutTickInterval = setInterval(updateClock, 1000);
  }

  // =========================================================
  // TAB 1: HOME
  // =========================================================
  function renderHomeHTML() {
    const doneWeek = getCompletedSessionsThisWeek();
    const recId = getRecommendedSessionId();
    const todayDow = new Date().getDay();

    let draftHtml = '';
    if (state.draft) {
      const ds = getSessionById(state.draft.sessionId);
      const elapsedMin = Math.max(1, Math.floor((Date.now() - state.draft.startedAt) / 60000));
      draftHtml = `
        <div class="draft-banner">
          <div>
            <div class="draft-title">⏱ Allenamento in corso: ${esc(ds.title)} (${esc(ds.dayName)})</div>
            <div class="draft-sub">Avviato ${elapsedMin} min fa · I dati sono salvati in automatico</div>
          </div>
          <div class="draft-actions">
            <button type="button" class="btn btn-primary btn-sm" style="flex:1;" id="resumeDraftBtn">Continua allenamento</button>
            <button type="button" class="btn btn-outline btn-sm" id="discardDraftHomeBtn">Annulla</button>
          </div>
        </div>
      `;
    }

    const weekPills = PROGRAM.map((s) => {
      const isDone = doneWeek.has(s.id);
      const isToday = s.dayOfWeek === todayDow;
      const cls = isDone ? 'is-done' : (isToday ? 'is-today' : '');
      const icon = isDone ? '✓' : (s.type === 'cardio' ? '♥' : '•');
      return `
        <button type="button" class="week-pill ${cls}" data-start-session="${s.id}">
          <span class="week-pill-day">${esc(s.dayShort)}</span>
          <span class="week-pill-kind">${esc(s.type === 'cardio' ? 'Tapis' : s.title.replace('Seduta ', 'S'))}</span>
          <span class="week-pill-status">${icon}</span>
        </button>
      `;
    }).join('');

    const cardsHtml = PROGRAM.map((s) => {
      const last = getLastSessionLog(s.id);
      const isRec = s.id === recId && !doneWeek.has(s.id);
      const isDone = doneWeek.has(s.id);
      const isDraftThis = state.draft && state.draft.sessionId === s.id;
      const thumbs = s.type === 'cardio'
        ? [s.treadmillImg, s.coreExercise.img]
        : s.exercises.map((e) => e.img);

      const thumbsHtml = thumbs.map((img) =>
        `<img class="session-thumb" src="${getImgSrc(img)}" alt="Panatta" loading="lazy" />`
      ).join('');

      const btnClass = s.type === 'cardio' ? 'btn-teal' : 'btn-primary';
      const btnText = isDraftThis
        ? 'Continua ' + s.title
        : (isDone ? 'Ripeti ' + s.title : 'Inizia ' + s.title);

      return `
        <article class="session-card ${s.type === 'cardio' ? 'cardio-card' : ''} ${isRec ? 'recommended' : ''}">
          <div class="session-badges">
            <span class="badge ${s.type === 'cardio' ? 'badge-teal' : 'badge-navy'}">${esc(s.dayName.toUpperCase())}</span>
            <span class="badge badge-soft">${esc(s.badge)}</span>
            ${isRec ? '<span class="badge badge-amber">Consigliata oggi</span>' : ''}
            ${isDone ? '<span class="badge badge-green">✓ Fatta questa settimana</span>' : ''}
          </div>
          <h2 class="session-name">${esc(s.title)}</h2>
          <p class="session-desc">${esc(s.subtitle)}</p>
          <div class="session-meta">
            <span>⏱ ${esc(s.duration)}</span>
            <span>${s.type === 'cardio' ? '🏃 Salita + 3×15 Crunch' : '🏋️ 6 esercizi · 18 serie'}</span>
            <span>${last ? '📅 Ultima: ' + esc(formatDateIT(last.date)) : '✨ Mai eseguita'}</span>
          </div>
          <div class="session-thumbs">${thumbsHtml}</div>
          <button type="button" class="btn ${btnClass} btn-full" data-start-session="${s.id}">
            ${esc(btnText)} →
          </button>
        </article>
      `;
    }).join('');

    return `
      ${draftHtml}
      <div class="card">
        <div class="week-strip-header">
          <span class="week-strip-title">Settimana in corso</span>
          <span class="week-count">${doneWeek.size} di 4 completate</span>
        </div>
        <div class="week-grid">${weekPills}</div>
      </div>

      <div class="section-heading">Le tue 4 sedute settimanali</div>
      ${cardsHtml}
    `;
  }

  function bindHomeEvents() {
    const resumeBtn = document.getElementById('resumeDraftBtn');
    if (resumeBtn) resumeBtn.addEventListener('click', () => switchTab('workout'));
    const discardBtn = document.getElementById('discardDraftHomeBtn');
    if (discardBtn) discardBtn.addEventListener('click', discardDraft);

    document.querySelectorAll('[data-start-session]').forEach((btn) => {
      btn.addEventListener('click', () => startSession(btn.dataset.startSession, false));
    });
  }

  // =========================================================
  // TAB 2: ACTIVE WORKOUT RUNNER
  // =========================================================
  function renderWorkoutHTML() {
    if (!state.draft) {
      const recId = getRecommendedSessionId();
      const btns = PROGRAM.map((s) => `
        <button type="button" class="btn ${s.id === recId ? (s.type === 'cardio' ? 'btn-teal' : 'btn-primary') : 'btn-outline'} btn-full" style="margin-bottom:10px;justify-content:space-between;" data-pick-session="${s.id}">
          <span><strong>${esc(s.dayName)}</strong> · ${esc(s.title)}</span>
          <span>Inizia →</span>
        </button>
      `).join('');
      return `
        <div class="card">
          <h2 class="session-name" style="margin-bottom:6px;">Nessun allenamento attivo</h2>
          <p class="session-desc" style="margin-bottom:16px;">Scegli la seduta di oggi per iniziare a registrare i pesi, usare il timer e salvare i progressi.</p>
          ${btns}
        </div>
      `;
    }
    return state.draft.type === 'cardio' ? renderCardioWorkoutHTML() : renderWeightsWorkoutHTML();
  }

  function countDraftProgress() {
    if (!state.draft) return { done: 0, total: 0 };
    if (state.draft.type === 'cardio') {
      const pDone = Object.values(state.draft.phasesDone).filter(Boolean).length;
      const cDone = state.draft.core.sets.filter((s) => s.done).length;
      return { done: pDone + cDone, total: 4 + state.draft.core.sets.length };
    }
    let done = 0;
    let total = 0;
    for (const ex of state.draft.exercises) {
      total += ex.sets.length;
      done += ex.sets.filter((s) => s.done).length;
    }
    return { done, total };
  }

  function renderWeightsWorkoutHTML() {
    const sess = getSessionById(state.draft.sessionId);
    const prog = countDraftProgress();
    const pct = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;

    const exCardsHtml = sess.exercises.map((exDef, exIdx) => {
      const exState = state.draft.exercises[exIdx];
      const allDone = exState.sets.every((s) => s.done);
      const prevRec = getLastExerciseRecord(exDef.trackId);
      const prevCardHtml = renderPreviousCardHTML(exDef, prevRec);
      const displayName = exState.usingAlt && exDef.alt ? exDef.alt : exDef.name;
      const regBtnHtml = renderMachineRegButtonHTML(exDef.regKey, exDef.name, exDef.img);

      const setsRows = exState.sets.map((s, sIdx) => {
        const hasPrevW = s.prevWeight !== '' && s.prevWeight !== undefined && s.prevWeight !== null;
        const ph = hasPrevW ? formatNum(s.prevWeight) : 'kg';
        const wVal = (s.weight === '' || s.weight === null || s.weight === undefined) ? '' : String(s.weight).replace('.', ',');
        return `
        <div class="set-row ${s.done ? 'done' : ''}" data-ex="${exIdx}" data-set="${sIdx}">
          <div class="set-label">S${sIdx + 1}</div>
          <div class="stepper">
            <button type="button" class="stepper-btn" data-step-weight="-1" data-ex="${exIdx}" data-set="${sIdx}" aria-label="Diminuisci peso">−</button>
            <input type="text" inputmode="decimal" class="stepper-input ${hasPrevW ? 'has-prev-hint' : ''}" placeholder="${esc(ph)}"
              value="${esc(wVal)}"
              data-input-weight="1" data-ex="${exIdx}" data-set="${sIdx}" aria-label="Peso serie ${sIdx + 1}" />
            <button type="button" class="stepper-btn" data-step-weight="1" data-ex="${exIdx}" data-set="${sIdx}" aria-label="Aumenta peso">+</button>
          </div>
          <div class="stepper">
            <button type="button" class="stepper-btn" data-step-reps="-1" data-ex="${exIdx}" data-set="${sIdx}" aria-label="Diminuisci ripetizioni">−</button>
            <input type="number" inputmode="numeric" class="stepper-input" value="${esc(s.reps)}"
              data-input-reps="1" data-ex="${exIdx}" data-set="${sIdx}" aria-label="Ripetizioni serie ${sIdx + 1}" />
            <button type="button" class="stepper-btn" data-step-reps="1" data-ex="${exIdx}" data-set="${sIdx}" aria-label="Aumenta ripetizioni">+</button>
          </div>
          <button type="button" class="set-check-btn ${s.done ? 'done' : ''}"
            data-toggle-set="1" data-ex="${exIdx}" data-set="${sIdx}" aria-label="Segna serie ${sIdx + 1} completata">
            ✓
          </button>
        </div>
      `;
      }).join('');

      const altButton = exDef.alt
        ? `<button type="button" class="alt-toggle ${exState.usingAlt ? 'active' : ''}" data-toggle-alt="${exIdx}">
             ${exState.usingAlt ? '✓ Alternativa attiva: ' + esc(exDef.alt) : '↔ Alternativa: ' + esc(exDef.alt)}
           </button>`
        : '';

      return `
        <article class="exercise-card ${allDone ? 'all-done' : ''}">
          <div class="exercise-head">
            <button type="button" class="machine-photo-btn" data-zoom-img="${esc(exDef.img)}" data-zoom-title="${esc(displayName)}" data-zoom-note="${esc(exDef.note)}">
              <img src="${getImgSrc(exDef.img)}" alt="${esc(exDef.name)}" loading="lazy" />
              <span class="zoom-hint">🔍</span>
            </button>
            <div class="exercise-info">
              <div class="ex-num-row">
                <span class="ex-num">${allDone ? '✓' : (exIdx + 1)}</span>
                <span class="ex-target-pill">${esc(exDef.repsLabel)}</span>
                <span class="ex-rest-pill">Rec. ${esc(exDef.restLabel)}</span>
              </div>
              <h3 class="ex-title">${esc(displayName)}</h3>
              ${altButton}
            </div>
          </div>

          <p class="ex-note">${esc(exDef.note)}</p>
          ${regBtnHtml}
          ${prevCardHtml}

          <div class="sets-container">
            <div class="sets-header">
              <span>Serie</span>
              <span>Carico (kg)</span>
              <span>Rip.${exDef.perSide ? '/lato' : ''}</span>
              <span>Fatta</span>
            </div>
            ${setsRows}
          </div>

          <div class="ex-footer-actions">
            <button type="button" class="mini-action-btn" data-copy-s1="${exIdx}">= Copia peso S1 su tutte</button>
            <button type="button" class="mini-action-btn" data-manual-rest="${exDef.restSec}" data-rest-name="${esc(displayName)}">⏱ Timer ${esc(exDef.restLabel)}</button>
          </div>
        </article>
      `;
    }).join('');

    return `
      <div class="workout-status-card">
        <div class="workout-status-row">
          <div>
            <div style="font-weight:800;color:var(--navy);font-size:0.96rem;">${esc(sess.title)} · ${esc(sess.dayName)}</div>
            <div style="font-size:0.82rem;color:var(--muted);">Tocca la foto per ingrandire il macchinario</div>
          </div>
          <div class="workout-timer-chip">⏱ <span id="liveWorkoutClock">00:00</span></div>
        </div>
        <div class="progress-track"><div class="progress-fill" id="progressBarFill" style="width:${pct}%;"></div></div>
        <div class="progress-label">
          <span id="progressTextLabel">${prog.done} di ${prog.total} serie completate</span>
          <span id="progressPctLabel">${pct}%</span>
        </div>
      </div>

      <div class="warmup-box ${state.draft.warmupDone ? 'done' : ''}" id="warmupToggle">
        <span class="warmup-check">${state.draft.warmupDone ? '✓' : ''}</span>
        <div class="warmup-text">
          <strong>Riscaldamento (5–7 min)</strong>
          ${esc(WARMUP_TEXT)}
        </div>
      </div>

      ${exCardsHtml}

      <div class="card">
        <label for="sessionNotes" style="display:block;font-weight:800;color:var(--navy);margin-bottom:8px;">Note della seduta (facoltative)</label>
        <textarea id="sessionNotes" class="session-notes-input" placeholder="Es. Hip Thrust leggero, prossima volta +2,5 kg...">${esc(state.draft.notes || '')}</textarea>
      </div>

      <button type="button" class="btn btn-green btn-full" id="finishWorkoutBtn" style="margin-bottom:10px;">
        ✓ Termina e Salva Allenamento
      </button>
      <button type="button" class="btn btn-outline btn-full" id="cancelWorkoutBtn">
        Annulla allenamento
      </button>
    `;
  }

  function renderCardioWorkoutHTML() {
    const sess = getSessionById('cardio');
    const prog = countDraftProgress();
    const pct = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;
    const coreDef = sess.coreExercise;
    const coreState = state.draft.core;
    const prevCore = getLastExerciseRecord(coreDef.trackId);
    const corePrevCardHtml = renderPreviousCardHTML(coreDef, prevCore);
    const coreRegHtml = renderMachineRegButtonHTML(coreDef.regKey, coreDef.name, coreDef.img);

    const phasesHtml = sess.phases.map((p) => {
      const done = Boolean(state.draft.phasesDone[p.id]);
      return `
        <div class="phase-check ${done ? 'done' : ''}" data-toggle-phase="${p.id}">
          <span class="phase-box">${done ? '✓' : ''}</span>
          <div>
            <div style="font-weight:800;color:var(--navy);font-size:0.94rem;">${esc(p.title)}</div>
            <div style="font-size:0.86rem;color:var(--muted);margin-top:2px;">${esc(p.desc)}</div>
          </div>
        </div>
      `;
    }).join('');

    const coreRows = coreState.sets.map((s, sIdx) => {
      const hasPrevW = s.prevWeight !== '' && s.prevWeight !== undefined && s.prevWeight !== null;
      const ph = hasPrevW ? formatNum(s.prevWeight) : 'kg';
      const wVal = (s.weight === '' || s.weight === null || s.weight === undefined) ? '' : String(s.weight).replace('.', ',');
      return `
      <div class="set-row ${s.done ? 'done' : ''}">
        <div class="set-label">S${sIdx + 1}</div>
        <div class="stepper">
          <button type="button" class="stepper-btn" data-core-step-weight="-1" data-set="${sIdx}">−</button>
          <input type="text" inputmode="decimal" class="stepper-input ${hasPrevW ? 'has-prev-hint' : ''}" placeholder="${esc(ph)}"
            value="${esc(wVal)}"
            data-core-input-weight="1" data-set="${sIdx}" />
          <button type="button" class="stepper-btn" data-core-step-weight="1" data-set="${sIdx}">+</button>
        </div>
        <div class="stepper">
          <button type="button" class="stepper-btn" data-core-step-reps="-1" data-set="${sIdx}">−</button>
          <input type="number" inputmode="numeric" class="stepper-input" value="${esc(s.reps)}"
            data-core-input-reps="1" data-set="${sIdx}" />
          <button type="button" class="stepper-btn" data-core-step-reps="1" data-set="${sIdx}">+</button>
        </div>
        <button type="button" class="set-check-btn ${s.done ? 'done' : ''}" data-core-toggle-set="${sIdx}">✓</button>
      </div>
    `;
    }).join('');

    return `
      <div class="workout-status-card is-cardio">
        <div class="workout-status-row">
          <div>
            <div style="font-weight:800;color:var(--teal-dark);font-size:0.96rem;">Cardio &amp; Core · Mercoledì</div>
            <div style="font-size:0.82rem;color:var(--muted);">Camminata in salita + Crunch Addominali</div>
          </div>
          <div class="workout-timer-chip" style="background:var(--teal-soft);color:var(--teal-dark);">⏱ <span id="liveWorkoutClock">00:00</span></div>
        </div>
        <div class="progress-track"><div class="progress-fill" id="progressBarFill" style="width:${pct}%;"></div></div>
        <div class="progress-label">
          <span id="progressTextLabel">${prog.done} di ${prog.total} tappe completate</span>
          <span id="progressPctLabel">${pct}%</span>
        </div>
      </div>

      <article class="exercise-card">
        <div class="exercise-head">
          <button type="button" class="machine-photo-btn" data-zoom-img="${esc(sess.treadmillImg)}" data-zoom-title="Tapis Roulant Panatta" data-zoom-note="Camminata in salita 4–8%, ritmo sostenuto senza tenersi ai manubri.">
            <img src="${getImgSrc(sess.treadmillImg)}" alt="Tapis Roulant Panatta" />
            <span class="zoom-hint">🔍</span>
          </button>
          <div class="exercise-info">
            <div class="ex-num-row">
              <span class="badge badge-teal">TAPIS ROULANT</span>
              <span class="ex-rest-pill">40–45 min</span>
            </div>
            <h3 class="ex-title">Camminata in Salita (Zona 2)</h3>
            <p style="margin:4px 0 0;font-size:0.85rem;color:var(--muted);">Timer guidato a 3 fasi con avviso sonoro:</p>
          </div>
        </div>

        <div class="treadmill-timer-box" id="tmTimerBox">
          <div class="treadmill-timer-top">
            <div>
              <div class="treadmill-phase-name" id="tmPhaseName">Fase 1 · Riscaldamento</div>
              <div class="treadmill-phase-hint" id="tmPhaseHint">5 min in piano a passo comodo</div>
            </div>
            <div class="treadmill-clock" id="tmClock">05:00</div>
          </div>
          <div class="treadmill-segments">
            <div class="treadmill-seg"><div class="treadmill-seg-fill" id="tmSeg0" style="width:0%;"></div></div>
            <div class="treadmill-seg"><div class="treadmill-seg-fill" id="tmSeg1" style="width:0%;"></div></div>
            <div class="treadmill-seg"><div class="treadmill-seg-fill" id="tmSeg2" style="width:0%;"></div></div>
          </div>
          <div class="treadmill-controls">
            <button type="button" class="tm-btn tm-primary" id="tmToggleBtn">▶ Avvia Tapis</button>
            <button type="button" class="tm-btn" id="tmNextBtn">⏭ Fase succ.</button>
            <button type="button" class="tm-btn" id="tmResetBtn">↺ Reset</button>
          </div>
        </div>

        <div class="cardio-grid">
          <div class="cardio-field">
            <label for="cardioMin">Minuti salita</label>
            <input id="cardioMin" type="number" inputmode="numeric" value="${esc(state.draft.cardio.minutes)}" />
          </div>
          <div class="cardio-field">
            <label for="cardioInc">Pendenza %</label>
            <input id="cardioInc" type="text" inputmode="decimal" value="${esc(String(state.draft.cardio.incline).replace('.', ','))}" />
          </div>
          <div class="cardio-field">
            <label for="cardioSpd">Vel. km/h</label>
            <input id="cardioSpd" type="text" inputmode="decimal" value="${esc(String(state.draft.cardio.speed).replace('.', ','))}" />
          </div>
        </div>

        ${phasesHtml}
      </article>

      <article class="exercise-card ${coreState.sets.every((s) => s.done) ? 'all-done' : ''}">
        <div class="exercise-head">
          <button type="button" class="machine-photo-btn" data-zoom-img="${esc(coreDef.img)}" data-zoom-title="${esc(coreDef.name)}" data-zoom-note="${esc(coreDef.note)}">
            <img src="${getImgSrc(coreDef.img)}" alt="${esc(coreDef.name)}" />
            <span class="zoom-hint">🔍</span>
          </button>
          <div class="exercise-info">
            <div class="ex-num-row">
              <span class="badge badge-navy">CORE</span>
              <span class="ex-target-pill">${esc(coreDef.repsLabel)}</span>
              <span class="ex-rest-pill">Rec. ${esc(coreDef.restLabel)}</span>
            </div>
            <h3 class="ex-title">${esc(coreDef.name)}</h3>
          </div>
        </div>

        <p class="ex-note">${esc(coreDef.note)}</p>
        ${coreRegHtml}
        ${corePrevCardHtml}

        <div class="sets-container">
          <div class="sets-header">
            <span>Serie</span><span>Carico (kg)</span><span>Rip.</span><span>Fatta</span>
          </div>
          ${coreRows}
        </div>

        <div class="ex-footer-actions">
          <button type="button" class="mini-action-btn" id="copyCoreS1Btn">= Copia peso S1 su tutte</button>
          <button type="button" class="mini-action-btn" data-manual-rest="${coreDef.restSec}" data-rest-name="${esc(coreDef.name)}">⏱ Timer ${esc(coreDef.restLabel)}</button>
        </div>
      </article>

      <div class="card">
        <label for="sessionNotes" style="display:block;font-weight:800;color:var(--navy);margin-bottom:8px;">Note della seduta (facoltative)</label>
        <textarea id="sessionNotes" class="session-notes-input" placeholder="Es. Pendenza 6% gestita benissimo...">${esc(state.draft.notes || '')}</textarea>
      </div>

      <button type="button" class="btn btn-green btn-full" id="finishWorkoutBtn" style="margin-bottom:10px;">
        ✓ Termina e Salva Cardio &amp; Core
      </button>
      <button type="button" class="btn btn-outline btn-full" id="cancelWorkoutBtn">
        Annulla allenamento
      </button>
    `;
  }

  function bindWorkoutEvents() {
    document.querySelectorAll('[data-pick-session]').forEach((b) => {
      b.addEventListener('click', () => startSession(b.dataset.pickSession, false));
    });

    if (!state.draft) return;

    document.querySelectorAll('[data-zoom-img]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPhotoModal(btn.dataset.zoomImg, btn.dataset.zoomTitle, btn.dataset.zoomNote);
      });
    });

    document.querySelectorAll('[data-edit-reg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openMachineNoteModal(btn.dataset.editReg, btn.dataset.regTitle, btn.dataset.regImg);
      });
    });

    document.querySelectorAll('[data-manual-rest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startRestTimer(Number(btn.dataset.manualRest) || 60, btn.dataset.restName);
      });
    });

    const notesEl = document.getElementById('sessionNotes');
    if (notesEl) {
      notesEl.addEventListener('input', () => {
        state.draft.notes = notesEl.value;
        saveJSON(STORAGE_KEYS.DRAFT, state.draft);
      });
    }

    const finBtn = document.getElementById('finishWorkoutBtn');
    if (finBtn) finBtn.addEventListener('click', saveCompletedWorkout);
    const canBtn = document.getElementById('cancelWorkoutBtn');
    if (canBtn) canBtn.addEventListener('click', discardDraft);

    if (state.draft.type === 'cardio') {
      const tmToggle = document.getElementById('tmToggleBtn');
      if (tmToggle) tmToggle.addEventListener('click', toggleTreadmillTimer);
      const tmNext = document.getElementById('tmNextBtn');
      if (tmNext) tmNext.addEventListener('click', () => advanceTreadmillPhase(false));
      const tmReset = document.getElementById('tmResetBtn');
      if (tmReset) tmReset.addEventListener('click', resetTreadmillTimer);

      const bindCardioNum = (id, field, isFloat) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('input', () => {
          const raw = el.value.replace(',', '.').trim();
          const num = isFloat ? parseFloat(raw) : parseInt(raw, 10);
          state.draft.cardio[field] = isNaN(num) ? '' : num;
          saveJSON(STORAGE_KEYS.DRAFT, state.draft);
          if (field === 'minutes' && !state.tmTimer.running && state.tmTimer.phaseIdx === 1) {
            state.tmTimer.remainingSec = (Number(state.draft.cardio.minutes) || 35) * 60;
            updateTreadmillTimerDOM();
          }
        });
      };
      bindCardioNum('cardioMin', 'minutes', false);
      bindCardioNum('cardioInc', 'incline', true);
      bindCardioNum('cardioSpd', 'speed', true);

      document.querySelectorAll('[data-toggle-phase]').forEach((el) => {
        el.addEventListener('click', () => {
          const pid = el.dataset.togglePhase;
          state.draft.phasesDone[pid] = !state.draft.phasesDone[pid];
          saveJSON(STORAGE_KEYS.DRAFT, state.draft);
          renderMain(true);
        });
      });

      const step = state.settings.weightStep || 2.5;
      document.querySelectorAll('[data-core-step-weight]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sIdx = Number(btn.dataset.set);
          const dir = Number(btn.dataset.coreStepWeight);
          const setObj = state.draft.core.sets[sIdx];
          const isEmpty = setObj.weight === '' || setObj.weight === null || setObj.weight === undefined;
          const prevW = Number(parseWeight(setObj.prevWeight)) || 0;
          let next;
          if (isEmpty && prevW > 0) {
            next = dir > 0 ? prevW : Math.max(0, Math.round((prevW - step) * 10) / 10);
          } else {
            const cur = Number(parseWeight(setObj.weight)) || 0;
            next = Math.max(0, Math.round((cur + dir * step) * 10) / 10);
          }
          setObj.weight = next;
          saveJSON(STORAGE_KEYS.DRAFT, state.draft);
          renderMain(true);
        });
      });

      document.querySelectorAll('[data-core-input-weight]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const sIdx = Number(inp.dataset.set);
          state.draft.core.sets[sIdx].weight = parseWeight(inp.value);
          saveJSON(STORAGE_KEYS.DRAFT, state.draft);
        });
      });

      document.querySelectorAll('[data-core-step-reps]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sIdx = Number(btn.dataset.set);
          const dir = Number(btn.dataset.coreStepReps);
          const cur = Number(state.draft.core.sets[sIdx].reps) || 0;
          state.draft.core.sets[sIdx].reps = Math.max(1, cur + dir);
          saveJSON(STORAGE_KEYS.DRAFT, state.draft);
          renderMain(true);
        });
      });

      document.querySelectorAll('[data-core-input-reps]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const sIdx = Number(inp.dataset.set);
          state.draft.core.sets[sIdx].reps = Math.max(0, parseInt(inp.value, 10) || 0);
          saveJSON(STORAGE_KEYS.DRAFT, state.draft);
        });
      });

      document.querySelectorAll('[data-core-toggle-set]').forEach((btn) => {
        btn.addEventListener('click', () => {
          unlockAudio();
          const sIdx = Number(btn.dataset.coreToggleSet);
          const s = state.draft.core.sets[sIdx];
          const coreDef = getSessionById('cardio').coreExercise;
          if (s.done) {
            s.done = false;
            saveJSON(STORAGE_KEYS.DRAFT, state.draft);
            renderMain(true);
            return;
          }
          handleCompleteSetWithOptionB({
            setObj: s,
            setLabel: 'S' + (sIdx + 1),
            exerciseName: coreDef.name,
            restSec: coreDef.restSec,
            inputSelector: '[data-core-input-weight="1"][data-set="' + sIdx + '"]'
          });
        });
      });

      const copyCoreBtn = document.getElementById('copyCoreS1Btn');
      if (copyCoreBtn) {
        copyCoreBtn.addEventListener('click', () => {
          const w1 = state.draft.core.sets[0].weight;
          if (w1 === '' || w1 === null || w1 === undefined) { showToast('Inserisci prima il peso in S1'); return; }
          state.draft.core.sets.forEach((s) => { s.weight = w1; });
          saveJSON(STORAGE_KEYS.DRAFT, state.draft);
          renderMain(true);
          showToast('Peso S1 copiato su S2 e S3');
        });
      }
      return;
    }

    // WEIGHTS EVENTS
    const warmupEl = document.getElementById('warmupToggle');
    if (warmupEl) {
      warmupEl.addEventListener('click', () => {
        state.draft.warmupDone = !state.draft.warmupDone;
        saveJSON(STORAGE_KEYS.DRAFT, state.draft);
        renderMain(true);
      });
    }

    document.querySelectorAll('[data-toggle-alt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.toggleAlt);
        state.draft.exercises[exIdx].usingAlt = !state.draft.exercises[exIdx].usingAlt;
        saveJSON(STORAGE_KEYS.DRAFT, state.draft);
        renderMain(true);
      });
    });

    const step = state.settings.weightStep || 2.5;
    document.querySelectorAll('[data-step-weight]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.ex);
        const sIdx = Number(btn.dataset.set);
        const dir = Number(btn.dataset.stepWeight);
        const setObj = state.draft.exercises[exIdx].sets[sIdx];
        const isEmpty = setObj.weight === '' || setObj.weight === null || setObj.weight === undefined;
        const prevW = Number(parseWeight(setObj.prevWeight)) || 0;
        let next;
        if (isEmpty && prevW > 0) {
          next = dir > 0 ? prevW : Math.max(0, Math.round((prevW - step) * 10) / 10);
        } else {
          const cur = Number(parseWeight(setObj.weight)) || 0;
          next = Math.max(0, Math.round((cur + dir * step) * 10) / 10);
        }
        setObj.weight = next;
        saveJSON(STORAGE_KEYS.DRAFT, state.draft);
        renderMain(true);
      });
    });

    document.querySelectorAll('[data-input-weight]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const exIdx = Number(inp.dataset.ex);
        const sIdx = Number(inp.dataset.set);
        state.draft.exercises[exIdx].sets[sIdx].weight = parseWeight(inp.value);
        saveJSON(STORAGE_KEYS.DRAFT, state.draft);
      });
    });

    document.querySelectorAll('[data-step-reps]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.ex);
        const sIdx = Number(btn.dataset.set);
        const dir = Number(btn.dataset.stepReps);
        const setObj = state.draft.exercises[exIdx].sets[sIdx];
        setObj.reps = Math.max(1, (Number(setObj.reps) || 0) + dir);
        saveJSON(STORAGE_KEYS.DRAFT, state.draft);
        renderMain(true);
      });
    });

    document.querySelectorAll('[data-input-reps]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const exIdx = Number(inp.dataset.ex);
        const sIdx = Number(inp.dataset.set);
        state.draft.exercises[exIdx].sets[sIdx].reps = Math.max(0, parseInt(inp.value, 10) || 0);
        saveJSON(STORAGE_KEYS.DRAFT, state.draft);
      });
    });

    document.querySelectorAll('[data-toggle-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        unlockAudio();
        const exIdx = Number(btn.dataset.ex);
        const sIdx = Number(btn.dataset.set);
        const exState = state.draft.exercises[exIdx];
        const s = exState.sets[sIdx];
        if (s.done) {
          s.done = false;
          saveJSON(STORAGE_KEYS.DRAFT, state.draft);
          renderMain(true);
          return;
        }
        const exDef = getSessionById(state.draft.sessionId).exercises[exIdx];
        const label = exState.usingAlt && exDef.alt ? exDef.alt : exDef.name;
        handleCompleteSetWithOptionB({
          setObj: s,
          setLabel: 'S' + (sIdx + 1),
          exerciseName: label,
          restSec: exDef.restSec,
          inputSelector: '[data-input-weight="1"][data-ex="' + exIdx + '"][data-set="' + sIdx + '"]'
        });
      });
    });

    document.querySelectorAll('[data-copy-s1]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exIdx = Number(btn.dataset.copyS1);
        const w1 = state.draft.exercises[exIdx].sets[0].weight;
        if (w1 === '' || w1 === null || w1 === undefined) { showToast('Inserisci prima il peso in S1'); return; }
        state.draft.exercises[exIdx].sets.forEach((s) => { s.weight = w1; });
        saveJSON(STORAGE_KEYS.DRAFT, state.draft);
        renderMain(true);
        showToast('Peso S1 copiato su tutte le serie');
      });
    });
  }

  // =========================================================
  // TAB 3: PROGRESS, GLUTES OVERVIEW, CALENDAR & HISTORY
  // =========================================================
  function buildExercisePoints(trackId) {
    const points = [];
    if (trackId === '__cardio__') {
      for (let i = state.history.length - 1; i >= 0; i--) {
        const h = state.history[i];
        if (h.sessionId === 'cardio' && h.cardio) {
          points.push({
            date: h.date,
            val: Number(h.cardio.incline) || 0,
            detail: (h.cardio.minutes || 0) + ' min · ' + formatNum(h.cardio.incline) + '% · ' + formatNum(h.cardio.speed) + ' km/h'
          });
        }
      }
      return { unit: '%', label: 'Pendenza Tapis Roulant', points };
    }

    for (let i = state.history.length - 1; i >= 0; i--) {
      const h = state.history[i];
      if (!h.exercises) continue;
      const ex = h.exercises.find((e) => e.trackId === trackId);
      if (!ex || !ex.sets) continue;
      const done = ex.sets.filter((s) => s.done);
      if (done.length === 0) continue;
      const weights = done.map((s) => Number(s.weight) || 0);
      const maxW = Math.max(...weights);
      const minW = Math.min(...weights);
      const repsList = done.map((s) => s.reps).join(' / ');
      const detail = maxW <= 0
        ? 'Corpo libero · ' + repsList + ' rip'
        : (maxW === minW
          ? formatNum(maxW) + ' kg · ' + repsList + ' rip'
          : done.map((s) => formatNum(s.weight) + 'kg×' + s.reps).join(' · '));
      points.push({
        date: h.date,
        val: maxW,
        detail
      });
    }
    return { unit: 'kg', label: 'Carico massimo', points };
  }

  function renderGlutesOverviewHTML(gluteExercises) {
    const rows = gluteExercises.map((ex) => {
      const data = buildExercisePoints(ex.trackId);
      const pts = data.points;
      let valHtml = '<div class="glute-row-kg" style="color:var(--muted);">—</div><div class="glute-delta flat">In attesa</div>';
      if (pts.length === 1) {
        valHtml = `<div class="glute-row-kg">${formatNum(pts[0].val)} kg</div><div class="glute-delta flat">1ª seduta</div>`;
      } else if (pts.length > 1) {
        const first = pts[0].val;
        const last = pts[pts.length - 1].val;
        const delta = Math.round((last - first) * 10) / 10;
        const deltaTxt = delta > 0 ? ('+' + formatNum(delta) + ' kg') : (delta === 0 ? 'Stabile' : formatNum(delta) + ' kg');
        valHtml = `
          <div class="glute-row-kg">${formatNum(first)} → ${formatNum(last)} kg</div>
          <div class="glute-delta ${delta <= 0 ? 'flat' : ''}">${esc(deltaTxt)}</div>
        `;
      }
      return `
        <button type="button" class="glute-row" data-jump-chart="${esc(ex.trackId)}">
          <img class="glute-row-thumb" src="${getImgSrc(ex.img)}" alt="${esc(ex.name)}" loading="lazy" />
          <div class="glute-row-info">
            <div class="glute-row-name">${esc(ex.chartLabel)}</div>
            <div class="glute-row-sub">${esc(ex.repsLabel)} · Tocca per grafico</div>
          </div>
          <div class="glute-row-vals">${valHtml}</div>
        </button>
      `;
    }).join('');

    return `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div style="font-weight:800;color:var(--navy);font-size:0.98rem;">🍑 Panoramica Glutei · Inizio vs Oggi</div>
        </div>
        <div class="glutes-overview-list">${rows}</div>
      </div>
    `;
  }

  function renderMonthlyCalendarHTML() {
    const year = state.calYear;
    const month = state.calMonth;
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7; // Mon=0..Sun=6
    const monthTitle = firstDay.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' });
    const todayKey = dateKeyFromDate(new Date());

    // Group workouts by local YYYY-MM-DD for this month
    const byDay = {};
    let monthCount = 0;
    for (const h of state.history) {
      const d = new Date(h.date);
      if (d.getFullYear() === year && d.getMonth() === month) {
        const k = dateKeyFromDate(d);
        if (!byDay[k]) byDay[k] = [];
        byDay[k].push(h);
        monthCount++;
      }
    }

    let cells = '';
    for (let i = 0; i < startOffset; i++) {
      cells += '<div class="cal-cell"></div>';
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const k = year + '-' + String(month + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
      const list = byDay[k] || [];
      let cls = '';
      if (list.length > 0) {
        const hasW = list.some((x) => x.type !== 'cardio');
        const hasC = list.some((x) => x.type === 'cardio');
        cls = (hasW && hasC) ? 'has-both' : (hasC ? 'has-cardio' : 'has-weights');
      } else if (k === todayKey) {
        cls = 'is-today';
      }
      const selCls = state.calSelectedDayKey === k ? ' is-selected' : '';
      if (list.length > 0) {
        cells += `<button type="button" class="cal-cell ${cls}${selCls}" data-cal-day="${k}">${day}</button>`;
      } else {
        cells += `<div class="cal-cell ${cls}">${day}</div>`;
      }
    }

    let detailHtml = '';
    if (state.calSelectedDayKey && byDay[state.calSelectedDayKey]) {
      const items = byDay[state.calSelectedDayKey].map((h) =>
        esc(h.sessionTitle) + ' (' + esc(h.durationMin) + ' min)'
      ).join(' · ');
      detailHtml = `<div class="cal-day-detail">📅 ${esc(formatDateIT(state.calSelectedDayKey + 'T12:00:00'))}: ${items}</div>`;
    }

    return `
      <div class="card">
        <div class="cal-header">
          <button type="button" class="cal-nav-btn" id="calPrevBtn" aria-label="Mese precedente">‹</button>
          <div class="cal-month-title">📅 ${esc(monthTitle)}</div>
          <button type="button" class="cal-nav-btn" id="calNextBtn" aria-label="Mese successivo">›</button>
        </div>
        <div class="cal-weekdays">
          <span>Lun</span><span>Mar</span><span>Mer</span><span>Gio</span><span>Ven</span><span>Sab</span><span>Dom</span>
        </div>
        <div class="cal-grid">${cells}</div>
        ${detailHtml}
        <div class="cal-legend">
          <div>
            <span class="cal-dot-key"><span class="cal-dot" style="background:var(--navy);"></span>Pesi</span>
            <span class="cal-dot-key"><span class="cal-dot" style="background:var(--teal);"></span>Tapis</span>
          </div>
          <span style="color:var(--navy);font-weight:800;">${monthCount} sedut${monthCount === 1 ? 'a' : 'e'} nel mese</span>
        </div>
      </div>
    `;
  }

  function renderSVGChart(chartData) {
    const pts = chartData.points;
    if (pts.length === 0) {
      return `
        <div class="empty-state" style="padding:18px 10px;">
          <div style="font-size:1.8rem;margin-bottom:6px;">📈</div>
          <div style="font-size:0.88rem;">Nessun dato ancora registrato per questo esercizio.<br/>Appena salvi la prima seduta vedrai qui grafico e miglioramenti!</div>
        </div>
      `;
    }

    const W = 380;
    const H = 180;
    const padL = 42;
    const padR = 22;
    const padT = 26;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const vals = pts.map((p) => p.val);
    const minVal = Math.min(...vals);
    const maxVal = Math.max(...vals);
    const yMin = Math.max(0, Math.floor(minVal - (maxVal - minVal) * 0.25 - 2));
    const yMax = Math.ceil(maxVal + (maxVal - minVal) * 0.2 + 2);
    const spanY = Math.max(1, yMax - yMin);

    const coords = pts.map((p, idx) => {
      const x = pts.length === 1
        ? padL + plotW / 2
        : padL + (idx / (pts.length - 1)) * plotW;
      const y = padT + plotH - ((p.val - yMin) / spanY) * plotH;
      return { x, y, p, idx };
    });

    const lineD = coords.map((c, i) => (i === 0 ? 'M' : 'L') + c.x.toFixed(1) + ',' + c.y.toFixed(1)).join(' ');
    const areaD = coords.length > 1
      ? lineD + ` L${coords[coords.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${coords[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`
      : '';

    const gridLines = [0, 0.5, 1].map((frac) => {
      const y = padT + plotH - frac * plotH;
      const v = Math.round((yMin + frac * spanY) * 10) / 10;
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-dasharray="3,3" />
        <text x="${padL - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#64748B" font-weight="700">${formatNum(v)}</text>
      `;
    }).join('');

    const stepLabel = pts.length > 7 ? Math.ceil(pts.length / 6) : 1;
    const dots = coords.map((c) => {
      const showLbl = (c.idx % stepLabel === 0) || (c.idx === coords.length - 1);
      return `
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="5.5" fill="#1F3A5F" stroke="#FFFFFF" stroke-width="2.2" />
        ${showLbl ? `<text x="${c.x.toFixed(1)}" y="${(c.y - 11).toFixed(1)}" text-anchor="middle" font-size="10.5" fill="#1F3A5F" font-weight="800">${formatNum(c.p.val)}${chartData.unit}</text>` : ''}
        ${showLbl ? `<text x="${c.x.toFixed(1)}" y="${(H - 8).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#64748B" font-weight="600">${esc(formatShortDate(c.p.date))}</text>` : ''}
      `;
    }).join('');

    const recentLogs = pts.slice(-5).reverse().map((p) => `
      <div class="chart-log-row">
        <span class="chart-log-date">${esc(formatDateIT(p.date))}</span>
        <span class="chart-log-val">${esc(p.detail)}</span>
      </div>
    `).join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" role="img" aria-label="Grafico progressione">
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2B7A78" stop-opacity="0.30" />
            <stop offset="100%" stop-color="#2B7A78" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${areaD ? `<path d="${areaD}" fill="url(#chartGrad)" />` : ''}
        ${coords.length > 1 ? `<path d="${lineD}" fill="none" stroke="#2B7A78" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />` : ''}
        ${dots}
      </svg>
      <div class="chart-log-list">
        <div class="chart-log-title">Ultime registrazioni</div>
        ${recentLogs}
      </div>
    `;
  }

  function shouldShowBackupReminder() {
    if (state.history.length < 4) return false;
    const now = Date.now();
    if (state.settings.backupSnoozeUntil && now < state.settings.backupSnoozeUntil) return false;
    const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
    if (state.settings.lastBackupAt) {
      return (now - new Date(state.settings.lastBackupAt).getTime()) >= thirtyDaysMs;
    }
    const oldest = state.history[state.history.length - 1];
    if (!oldest || !oldest.date) return false;
    return (now - new Date(oldest.date).getTime()) >= thirtyDaysMs;
  }

  function renderBackupReminderHTML() {
    if (!shouldShowBackupReminder()) return '';
    return `
      <div class="backup-reminder">
        <div>
          <div class="backup-reminder-title">💾 Promemoria Backup mensile</div>
          <div class="backup-reminder-sub">È passato più di un mese dall’ultimo salvataggio: esporta una copia in 2 secondi per tenere al sicuro i tuoi progressi anche negli anni.</div>
        </div>
        <div class="backup-reminder-actions">
          <button type="button" class="btn btn-primary btn-sm" style="flex:1;" id="reminderBackupNowBtn">⬇ Esporta Backup ora</button>
          <button type="button" class="btn btn-outline btn-sm" id="reminderBackupLaterBtn">Più tardi</button>
        </div>
      </div>
    `;
  }

  function renderProgressHTML() {
    const doneWeek = getCompletedSessionsThisWeek().size;
    let totalSetsAll = 0;
    for (const h of state.history) {
      if (h.exercises) {
        for (const ex of h.exercises) {
          totalSetsAll += (ex.sets || []).filter((s) => s.done).length;
        }
      }
    }

    const groups = getAllTrackableExercises();
    const makeOpts = (arr) => arr.map((e) =>
      `<option value="${esc(e.trackId)}" ${state.selectedChartTrackId === e.trackId ? 'selected' : ''}>${esc(e.chartLabel)}</option>`
    ).join('');

    const chartData = buildExercisePoints(state.selectedChartTrackId);
    const meta = getTrackMeta(state.selectedChartTrackId);
    const pts = chartData.points;
    let chipsHtml = '<span class="stat-chip">In attesa della 1ª seduta</span>';
    if (pts.length > 0) {
      const vals = pts.map((p) => p.val);
      const maxVal = Math.max(...vals);
      const delta = Math.round((pts[pts.length - 1].val - pts[0].val) * 10) / 10;
      const deltaChip = pts.length > 1
        ? `<span class="stat-chip ${delta > 0 ? 'positive' : ''}">${delta > 0 ? '+' : ''}${formatNum(delta)} ${chartData.unit}</span>`
        : `<span class="stat-chip">${pts.length} seduta</span>`;
      chipsHtml = `
        <span class="stat-chip record">🏆 Record: ${formatNum(maxVal)} ${chartData.unit}</span>
        ${deltaChip}
      `;
    }

    const spotlightReg = meta && meta.regKey
      ? renderMachineRegButtonHTML(meta.regKey, meta.name, meta.img)
      : '';

    const spotlightHtml = meta ? `
      <div class="progress-machine-card">
        <button type="button" class="progress-machine-photo" data-zoom-img="${esc(meta.img)}" data-zoom-title="${esc(meta.name)}" data-zoom-note="${esc(meta.note)}">
          <img src="${getImgSrc(meta.img)}" alt="${esc(meta.name)}" />
          <span class="zoom-hint">🔍</span>
        </button>
        <div class="progress-machine-meta">
          <div class="progress-machine-name">${esc(meta.name)}</div>
          <div class="progress-machine-sub">${esc(meta.groupLabel)} · ${esc(meta.target)}</div>
          <div class="progress-stat-chips">${chipsHtml}</div>
        </div>
      </div>
      ${spotlightReg}
    ` : '';

    const historyHtml = state.history.length === 0
      ? `<div class="card empty-state"><div class="empty-icon">🗓️</div><div>Non hai ancora salvato nessun allenamento.<br/>Avvia una seduta o premi <strong>+ Aggiungi</strong> per inserirne una manualmente!</div></div>`
      : state.history.map((h) => {
          const isOpen = Boolean(state.openHistoryIds[h.id]);
          let doneSetsCount = 0;
          let details = '';
          if (h.type === 'cardio' && h.cardio) {
            details += `<div class="hist-ex-row"><span><strong>Tapis Roulant</strong></span><span style="color:var(--teal-dark);font-weight:700;">${esc(h.cardio.minutes)} min · ${formatNum(h.cardio.incline)}% · ${formatNum(h.cardio.speed)} km/h</span></div>`;
          }
          if (h.exercises) {
            for (const ex of h.exercises) {
              const doneSets = (ex.sets || []).filter((s) => s.done);
              doneSetsCount += doneSets.length;
              if (doneSets.length === 0) continue;
              const str = doneSets.map((s) => (s.weight !== '' && s.weight !== null && s.weight !== undefined ? formatNum(s.weight) + 'kg' : '0kg') + '×' + s.reps).join(' · ');
              details += `<div class="hist-ex-row"><span><strong>${esc(ex.name)}</strong></span><span style="text-align:right;color:var(--navy);font-weight:700;">${esc(str)}</span></div>`;
            }
          }
          if (h.notes) {
            details += `<div style="margin-top:8px;font-style:italic;color:var(--muted);">📝 "${esc(h.notes)}"</div>`;
          }
          details += `
            <div class="hist-actions">
              <button type="button" class="btn btn-outline btn-sm" data-edit-history="${esc(h.id)}">✏️ Modifica</button>
              <button type="button" class="btn btn-danger-soft btn-sm" data-del-history="${esc(h.id)}">Elimina</button>
            </div>
          `;

          const pillText = h.type === 'cardio'
            ? (h.cardio ? h.cardio.minutes + ' min' : 'Cardio')
            : (doneSetsCount + ' serie');

          return `
            <div class="history-item ${h.type === 'cardio' ? 'is-cardio' : ''} ${isOpen ? 'open' : ''}">
              <button type="button" class="history-summary" data-toggle-hist="${esc(h.id)}">
                <div>
                  <div class="history-title">${esc(h.sessionTitle)} · ${esc(h.dayName)}</div>
                  <div class="history-date">${esc(formatDateIT(h.date))} · ⏱ ${esc(h.durationMin)} min</div>
                </div>
                <div class="history-right">
                  <span class="badge ${h.type === 'cardio' ? 'badge-teal' : 'badge-soft'}">${esc(pillText)}</span>
                  <span style="font-weight:800;color:var(--muted);font-size:0.85rem;">${isOpen ? '▲' : '▼'}</span>
                </div>
              </button>
              <div class="history-details">${details}</div>
            </div>
          `;
        }).join('');

    return `
      ${renderBackupReminderHTML()}

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-val">${state.history.length}</div>
          <div class="kpi-lbl">Sedute totali</div>
        </div>
        <div class="kpi-card kpi-teal">
          <div class="kpi-val" style="color:var(--teal);">${doneWeek}/4</div>
          <div class="kpi-lbl">Questa sett.</div>
        </div>
        <div class="kpi-card kpi-green">
          <div class="kpi-val" style="color:var(--green);">${totalSetsAll}</div>
          <div class="kpi-lbl">Serie fatte</div>
        </div>
      </div>

      ${renderMonthlyCalendarHTML()}

      ${renderGlutesOverviewHTML(groups.glutei)}

      <div class="card" id="chartDetailCard">
        <label for="chartSelect" style="display:block;font-weight:800;color:var(--navy);margin-bottom:8px;">Dettaglio progressione esercizio</label>
        <select id="chartSelect" class="select-box">
          <optgroup label="🍑 Focus Glutei">${makeOpts(groups.glutei)}</optgroup>
          <optgroup label="🦵 Gambe">${makeOpts(groups.gambe)}</optgroup>
          <optgroup label="💪 Parte Alta &amp; Postura">${makeOpts(groups.upper)}</optgroup>
          <optgroup label="🧘 Core">${makeOpts(groups.core)}</optgroup>
          <optgroup label="🏃 Cardio">
            <option value="__cardio__" ${state.selectedChartTrackId === '__cardio__' ? 'selected' : ''}>Tapis Roulant (Pendenza %)</option>
          </optgroup>
        </select>
        ${spotlightHtml}
        <div class="chart-wrap">${renderSVGChart(chartData)}</div>
      </div>

      <div class="section-heading-row">
        <div class="section-heading">Storico allenamenti</div>
        <button type="button" class="btn btn-primary btn-sm" id="addManualHistoryBtn">+ Aggiungi seduta</button>
      </div>
      ${historyHtml}

      <div class="card" style="margin-top:16px;">
        <div style="font-weight:800;color:var(--navy);margin-bottom:6px;">Backup e Condivisione Dati</div>
        <p style="margin:0 0 12px;font-size:0.86rem;color:var(--muted);">Include storico allenamenti, impostazioni e tutte le regolazioni salvate dei macchinari Panatta.</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
          <button type="button" class="btn btn-outline btn-sm" id="exportJsonBtn">⬇ Esporta Backup</button>
          <button type="button" class="btn btn-outline btn-sm" id="importJsonBtn">⬆ Importa Backup</button>
        </div>
        <button type="button" class="btn btn-teal btn-sm btn-full" id="copySummaryBtn">📋 Copia riepilogo recente (WhatsApp)</button>
      </div>
    `;
  }

  function bindProgressEvents() {
    const remNow = document.getElementById('reminderBackupNowBtn');
    if (remNow) remNow.addEventListener('click', exportBackupJSON);
    const remLater = document.getElementById('reminderBackupLaterBtn');
    if (remLater) {
      remLater.addEventListener('click', () => {
        state.settings.backupSnoozeUntil = Date.now() + 7 * 24 * 60 * 60 * 1000;
        saveJSON(STORAGE_KEYS.SETTINGS, state.settings);
        renderMain(true);
        showToast('Te lo ricorderò tra una settimana');
      });
    }

    const calPrev = document.getElementById('calPrevBtn');
    if (calPrev) {
      calPrev.addEventListener('click', () => {
        state.calMonth -= 1;
        if (state.calMonth < 0) { state.calMonth = 11; state.calYear -= 1; }
        state.calSelectedDayKey = null;
        renderMain(true);
      });
    }
    const calNext = document.getElementById('calNextBtn');
    if (calNext) {
      calNext.addEventListener('click', () => {
        state.calMonth += 1;
        if (state.calMonth > 11) { state.calMonth = 0; state.calYear += 1; }
        state.calSelectedDayKey = null;
        renderMain(true);
      });
    }
    document.querySelectorAll('[data-cal-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.calDay;
        state.calSelectedDayKey = state.calSelectedDayKey === k ? null : k;
        renderMain(true);
      });
    });

    document.querySelectorAll('[data-jump-chart]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedChartTrackId = btn.dataset.jumpChart;
        renderMain(true);
        const card = document.getElementById('chartDetailCard');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    const sel = document.getElementById('chartSelect');
    if (sel) {
      sel.addEventListener('change', () => {
        state.selectedChartTrackId = sel.value;
        renderMain(true);
      });
    }

    document.querySelectorAll('[data-zoom-img]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPhotoModal(btn.dataset.zoomImg, btn.dataset.zoomTitle, btn.dataset.zoomNote);
      });
    });

    document.querySelectorAll('[data-edit-reg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openMachineNoteModal(btn.dataset.editReg, btn.dataset.regTitle, btn.dataset.regImg);
      });
    });

    const addBtn = document.getElementById('addManualHistoryBtn');
    if (addBtn) addBtn.addEventListener('click', () => openHistoryEditor(null, 'seduta1'));

    document.querySelectorAll('[data-toggle-hist]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleHist;
        state.openHistoryIds[id] = !state.openHistoryIds[id];
        renderMain(true);
      });
    });

    document.querySelectorAll('[data-edit-history]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = state.history.find((h) => h.id === btn.dataset.editHistory);
        if (item) openHistoryEditor(item, item.sessionId);
      });
    });

    document.querySelectorAll('[data-del-history]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delHistory;
        if (!window.confirm('Eliminare definitivamente questa seduta dallo storico?')) return;
        state.history = state.history.filter((h) => h.id !== id);
        saveJSON(STORAGE_KEYS.HISTORY, state.history);
        updateHeader();
        renderMain(true);
        showToast('Seduta eliminata');
      });
    });

    const expBtn = document.getElementById('exportJsonBtn');
    if (expBtn) expBtn.addEventListener('click', exportBackupJSON);
    const impBtn = document.getElementById('importJsonBtn');
    if (impBtn) impBtn.addEventListener('click', () => document.getElementById('importFileInput').click());
    const copyBtn = document.getElementById('copySummaryBtn');
    if (copyBtn) copyBtn.addEventListener('click', copyRecentSummary);
  }

  // =========================================================
  // HISTORY ADD / EDIT MODAL
  // =========================================================
  function buildEditorModel(existingItem, sessionId) {
    const sess = getSessionById(existingItem ? existingItem.sessionId : (sessionId || 'seduta1'));
    if (existingItem) {
      return {
        isEdit: true,
        id: existingItem.id,
        sessionId: sess.id,
        type: sess.type,
        dateVal: toLocalDateInputValue(existingItem.date),
        durationMin: existingItem.durationMin || 50,
        cardio: existingItem.cardio ? Object.assign({}, existingItem.cardio) : { minutes: 35, incline: 6, speed: 5.0 },
        exercises: JSON.parse(JSON.stringify(existingItem.exercises || [])),
        notes: existingItem.notes || ''
      };
    }

    if (sess.type === 'cardio') {
      const cDef = sess.coreExercise;
      return {
        isEdit: false,
        id: 'w_' + Date.now(),
        sessionId: sess.id,
        type: 'cardio',
        dateVal: toLocalDateInputValue(null),
        durationMin: 50,
        cardio: { minutes: 35, incline: 6, speed: 5.0 },
        exercises: [
          {
            id: cDef.id,
            trackId: cDef.trackId,
            name: cDef.name,
            usingAlt: false,
            sets: Array.from({ length: cDef.sets }, () => ({ weight: '', reps: cDef.minReps, done: true }))
          }
        ],
        notes: ''
      };
    }

    return {
      isEdit: false,
      id: 'w_' + Date.now(),
      sessionId: sess.id,
      type: 'weights',
      dateVal: toLocalDateInputValue(null),
      durationMin: 50,
      cardio: null,
      exercises: sess.exercises.map((ex) => {
        const prev = getLastExerciseRecord(ex.trackId);
        return {
          id: ex.id,
          trackId: ex.trackId,
          name: ex.name,
          usingAlt: false,
          sets: Array.from({ length: ex.sets }, (_, i) => ({
            weight: prev && prev.entry.sets[i] && prev.entry.sets[i].weight !== '' ? prev.entry.sets[i].weight : '',
            reps: prev && prev.entry.sets[i] && prev.entry.sets[i].reps ? prev.entry.sets[i].reps : ex.minReps,
            done: true
          }))
        };
      }),
      notes: ''
    };
  }

  function openHistoryEditor(existingItem, sessionId) {
    state.historyEditor = buildEditorModel(existingItem, sessionId);
    renderHistoryEditorModal();
    document.getElementById('historyEditorModal').classList.add('open');
  }

  function closeHistoryEditor() {
    document.getElementById('historyEditorModal').classList.remove('open');
    state.historyEditor = null;
  }

  function renderHistoryEditorModal() {
    const ed = state.historyEditor;
    if (!ed) return;
    const sessOpts = PROGRAM.map((s) =>
      `<option value="${s.id}" ${ed.sessionId === s.id ? 'selected' : ''}>${esc(s.title)} (${esc(s.dayName)})</option>`
    ).join('');

    let cardioFieldsHtml = '';
    if (ed.type === 'cardio') {
      cardioFieldsHtml = `
        <div class="editor-ex-block">
          <div class="editor-ex-title">🏃 Tapis Roulant (Salita)</div>
          <div class="cardio-grid" style="margin:6px 0 0;">
            <div class="cardio-field"><label>Minuti</label><input type="number" id="edCardioMin" value="${esc(ed.cardio.minutes)}" /></div>
            <div class="cardio-field"><label>Pend. %</label><input type="text" inputmode="decimal" id="edCardioInc" value="${esc(String(ed.cardio.incline).replace('.', ','))}" /></div>
            <div class="cardio-field"><label>Vel.</label><input type="text" inputmode="decimal" id="edCardioSpd" value="${esc(String(ed.cardio.speed).replace('.', ','))}" /></div>
          </div>
        </div>
      `;
    }

    const exBlocksHtml = ed.exercises.map((ex, exIdx) => {
      const sRows = ex.sets.map((s, sIdx) => `
        <div class="editor-set-row">
          <span style="font-weight:800;font-size:0.8rem;color:var(--navy);">S${sIdx + 1}</span>
          <input type="text" inputmode="decimal" placeholder="kg" value="${esc(s.weight === '' ? '' : String(s.weight).replace('.', ','))}" data-ed-w="${exIdx}:${sIdx}" />
          <input type="number" inputmode="numeric" placeholder="rip" value="${esc(s.reps)}" data-ed-r="${exIdx}:${sIdx}" />
          <input type="checkbox" class="editor-chk" ${s.done ? 'checked' : ''} data-ed-d="${exIdx}:${sIdx}" title="Serie eseguita" />
        </div>
      `).join('');
      return `
        <div class="editor-ex-block">
          <div class="editor-ex-title">${esc(ex.name)}</div>
          <div class="editor-set-row" style="font-size:0.7rem;font-weight:800;color:var(--muted);text-align:center;">
            <span></span><span>Kg</span><span>Rip</span><span>✓</span>
          </div>
          ${sRows}
        </div>
      `;
    }).join('');

    document.getElementById('historyEditorContent').innerHTML = `
      <h3 class="modal-title">${ed.isEdit ? '✏️ Modifica seduta salvata' : '+ Inserisci seduta manualmente'}</h3>
      <p class="modal-text" style="margin-bottom:12px;">Compila o aggiorna data, durata e carichi.</p>

      ${!ed.isEdit ? `
        <div class="editor-field" style="margin-bottom:10px;">
          <label for="edSessionSel">Seduta</label>
          <select id="edSessionSel">${sessOpts}</select>
        </div>
      ` : ''}

      <div class="editor-grid-2">
        <div class="editor-field">
          <label for="edDate">Data</label>
          <input type="date" id="edDate" value="${esc(ed.dateVal)}" />
        </div>
        <div class="editor-field">
          <label for="edDuration">Durata (min)</label>
          <input type="number" inputmode="numeric" id="edDuration" value="${esc(ed.durationMin)}" />
        </div>
      </div>

      ${cardioFieldsHtml}
      ${exBlocksHtml}

      <div class="editor-field" style="margin-bottom:12px;">
        <label for="edNotes">Note</label>
        <textarea id="edNotes" class="session-notes-input" style="min-height:58px;">${esc(ed.notes)}</textarea>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <button type="button" class="btn btn-outline" id="edCancelBtn">Annulla</button>
        <button type="button" class="btn btn-green" id="edSaveBtn">Salva seduta</button>
      </div>
    `;

    // Bind editor events
    const sel = document.getElementById('edSessionSel');
    if (sel) {
      sel.addEventListener('change', () => {
        const keepDate = ed.dateVal;
        const keepDur = ed.durationMin;
        state.historyEditor = buildEditorModel(null, sel.value);
        state.historyEditor.dateVal = keepDate;
        state.historyEditor.durationMin = keepDur;
        renderHistoryEditorModal();
      });
    }

    document.getElementById('edDate').addEventListener('change', (e) => { ed.dateVal = e.target.value; });
    document.getElementById('edDuration').addEventListener('input', (e) => { ed.durationMin = Math.max(1, parseInt(e.target.value, 10) || 50); });
    document.getElementById('edNotes').addEventListener('input', (e) => { ed.notes = e.target.value; });

    if (ed.type === 'cardio') {
      document.getElementById('edCardioMin').addEventListener('input', (e) => { ed.cardio.minutes = parseInt(e.target.value, 10) || 0; });
      document.getElementById('edCardioInc').addEventListener('input', (e) => { ed.cardio.incline = parseWeight(e.target.value); });
      document.getElementById('edCardioSpd').addEventListener('input', (e) => { ed.cardio.speed = parseWeight(e.target.value); });
    }

    document.querySelectorAll('[data-ed-w]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const [ei, si] = inp.dataset.edW.split(':').map(Number);
        ed.exercises[ei].sets[si].weight = parseWeight(inp.value);
      });
    });
    document.querySelectorAll('[data-ed-r]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const [ei, si] = inp.dataset.edR.split(':').map(Number);
        ed.exercises[ei].sets[si].reps = Math.max(0, parseInt(inp.value, 10) || 0);
      });
    });
    document.querySelectorAll('[data-ed-d]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const [ei, si] = chk.dataset.edD.split(':').map(Number);
        ed.exercises[ei].sets[si].done = chk.checked;
      });
    });

    document.getElementById('edCancelBtn').addEventListener('click', closeHistoryEditor);
    document.getElementById('edSaveBtn').addEventListener('click', () => {
      const sess = getSessionById(ed.sessionId);
      const isoDate = (ed.dateVal || toLocalDateInputValue(null)) + 'T12:00:00';
      let totalVol = 0;
      const cleanedEx = ed.exercises.map((ex) => ({
        id: ex.id,
        trackId: ex.trackId,
        name: ex.name,
        usingAlt: Boolean(ex.usingAlt),
        sets: ex.sets.map((s) => {
          const w = parseWeight(s.weight);
          const r = Number(s.reps) || 0;
          if (s.done && w !== '') totalVol += Number(w) * r;
          return { weight: w, reps: r, done: Boolean(s.done) };
        })
      }));

      const savedObj = {
        id: ed.id,
        sessionId: sess.id,
        sessionTitle: sess.title,
        dayName: sess.dayName,
        type: sess.type,
        date: new Date(isoDate).toISOString(),
        durationMin: ed.durationMin || 50,
        exercises: cleanedEx,
        totalVolume: Math.round(totalVol),
        notes: (ed.notes || '').trim()
      };
      if (sess.type === 'cardio') {
        savedObj.cardio = Object.assign({}, ed.cardio);
      }

      if (ed.isEdit) {
        const idx = state.history.findIndex((h) => h.id === ed.id);
        if (idx >= 0) state.history[idx] = savedObj;
        else state.history.unshift(savedObj);
      } else {
        state.history.unshift(savedObj);
      }
      sortHistoryDesc();
      saveJSON(STORAGE_KEYS.HISTORY, state.history);
      closeHistoryEditor();
      updateHeader();
      renderMain(true);
      showToast(ed.isEdit ? 'Seduta aggiornata!' : 'Seduta aggiunta allo storico!');
    });
  }

  // =========================================================
  // BACKUP & EXPORT
  // =========================================================
  function exportBackupJSON() {
    const payload = {
      app: 'Scheda_Panatta_v1.0',
      exportedAt: new Date().toISOString(),
      settings: state.settings,
      machineNotes: state.machineNotes,
      history: state.history
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'backup_scheda_palestra_' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    state.settings.lastBackupAt = new Date().toISOString();
    state.settings.backupSnoozeUntil = null;
    saveJSON(STORAGE_KEYS.SETTINGS, state.settings);
    if (state.tab === 'progress') renderMain(true);
    showToast('Backup scaricato e registrato!');
  }

  function copyRecentSummary() {
    if (state.history.length === 0) {
      showToast('Nessun allenamento da copiare');
      return;
    }
    const recent = state.history.slice(0, 4);
    const lines = ['🏋️ Riepilogo Allenamenti (Scheda Panatta)'];
    for (const h of recent) {
      lines.push('\n📅 ' + formatDateIT(h.date) + ' — ' + h.sessionTitle + ' (' + h.durationMin + ' min)');
      if (h.type === 'cardio' && h.cardio) {
        lines.push('• Tapis: ' + h.cardio.minutes + ' min, pendenza ' + formatNum(h.cardio.incline) + '%, ' + formatNum(h.cardio.speed) + ' km/h');
      }
      if (h.exercises) {
        for (const ex of h.exercises) {
          const done = (ex.sets || []).filter((s) => s.done);
          if (done.length === 0) continue;
          const txt = done.map((s) => (s.weight !== '' && s.weight !== null && s.weight !== undefined ? formatNum(s.weight) + 'kg' : '0kg') + '×' + s.reps).join(', ');
          lines.push('• ' + ex.name + ': ' + txt);
        }
      }
    }
    const full = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full)
        .then(() => showToast('Riepilogo copiato! Incollalo su WhatsApp'))
        .catch(() => window.prompt('Copia il testo qui sotto:', full));
    } else {
      window.prompt('Copia il testo qui sotto:', full);
    }
  }

  // =========================================================
  // TAB 4: GUIDE & SETTINGS
  // =========================================================
  function renderGuideHTML() {
    const rulesHtml = GOLDEN_RULES.map((r) => `
      <div class="rule-card">
        <h3 class="rule-title">${esc(r.title)}</h3>
        <p class="rule-body">${esc(r.body)}</p>
      </div>
    `).join('');

    return `
      <div class="section-heading">Riscaldamento &amp; Riposo</div>
      <div class="rule-card teal-accent">
        <h3 class="rule-title">Riscaldamento pre-pesi (5–7 min)</h3>
        <p class="rule-body">${esc(WARMUP_TEXT)}</p>
      </div>
      <div class="rule-card teal-accent">
        <h3 class="rule-title">Gestione della settimana (Lun · Mar · Mer · Ven)</h3>
        <p class="rule-body">Poiché Lunedì e Martedì sono due sedute pesi consecutive, tieni sempre <strong>2 ripetizioni di margine</strong> in quei due giorni (senza arrivare a cedimento). Al <strong>Venerdì</strong>, dopo 72 ore di recupero dai pesi, puoi spingere al massimo sui carichi!</p>
      </div>

      <div class="section-heading">Le 4 Regole d’Oro</div>
      ${rulesHtml}

      <div class="section-heading">Impostazioni &amp; Accessibilità</div>
      <div class="card">
        <div class="setting-row">
          <div>
            <div style="font-weight:800;color:var(--navy);">🔎 Modalità Testo Grande</div>
            <div style="font-size:0.83rem;color:var(--muted);">Ingrandisce testi e pulsanti per leggere facilmente senza occhiali</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="settingLargeText" ${state.settings.largeText ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div>
            <div style="font-weight:800;color:var(--navy);">📱 Tieni schermo acceso in allenamento</div>
            <div style="font-size:0.83rem;color:var(--muted);">Evita che lo schermo si spenga durante serie, recuperi e tapis roulant</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="settingKeepAwake" ${state.settings.keepScreenAwake ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div>
            <div style="font-weight:800;color:var(--navy);">Scatto pulsanti + / − peso</div>
            <div style="font-size:0.83rem;color:var(--muted);">Aumento di carico per ogni tocco</div>
          </div>
          <select id="settingWeightStep" class="select-box" style="width:110px;min-height:40px;padding:6px 10px;">
            <option value="1" ${state.settings.weightStep === 1 ? 'selected' : ''}>1 kg</option>
            <option value="2.5" ${state.settings.weightStep === 2.5 ? 'selected' : ''}>2,5 kg</option>
            <option value="5" ${state.settings.weightStep === 5 ? 'selected' : ''}>5 kg</option>
          </select>
        </div>

        <div class="setting-row">
          <div>
            <div style="font-weight:800;color:var(--navy);">Avvio automatico timer recupero</div>
            <div style="font-size:0.83rem;color:var(--muted);">Parte subito quando spunti ✓ una serie</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="settingAutoRest" ${state.settings.autoRestTimer ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div>
            <div style="font-weight:800;color:var(--navy);">Segnale sonoro fine recupero / tapis</div>
            <div style="font-size:0.83rem;color:var(--muted);">Suono delicato a fine pausa o cambio fase</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="settingSound" ${state.settings.soundEnabled ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="setting-row">
          <div>
            <div style="font-weight:800;color:var(--navy);">Vibrazione avvisi</div>
            <div style="font-size:0.83rem;color:var(--muted);">Supportata su Android</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="settingVibrate" ${state.settings.vibrateEnabled ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>
      </div>

      <div class="card">
        <div style="font-weight:800;color:var(--navy);margin-bottom:6px;">Come aggiungerla alla schermata Home</div>
        <p style="margin:0;font-size:0.86rem;color:var(--muted);">
          <strong>iPhone (Safari):</strong> tocca Condividi → <em>Aggiungi alla schermata Home</em>.<br/>
          <strong>Android (Chrome):</strong> tocca i tre puntini (⋮) → <em>Aggiungi a schermata Home / Installa app</em>.
        </p>
      </div>
    `;
  }

  function bindGuideEvents() {
    const largeChk = document.getElementById('settingLargeText');
    if (largeChk) {
      largeChk.addEventListener('change', () => {
        state.settings.largeText = largeChk.checked;
        saveJSON(STORAGE_KEYS.SETTINGS, state.settings);
        applyAccessibilitySettings();
        showToast(largeChk.checked ? 'Testo Grande attivato' : 'Dimensione testo normale');
      });
    }
    const awakeChk = document.getElementById('settingKeepAwake');
    if (awakeChk) {
      awakeChk.addEventListener('change', () => {
        state.settings.keepScreenAwake = awakeChk.checked;
        saveJSON(STORAGE_KEYS.SETTINGS, state.settings);
        syncWakeLock();
        showToast(awakeChk.checked ? 'Schermo sempre acceso attivo' : 'Spegnimento schermo normale');
      });
    }
    const stepSel = document.getElementById('settingWeightStep');
    if (stepSel) {
      stepSel.addEventListener('change', () => {
        state.settings.weightStep = Number(stepSel.value) || 2.5;
        saveJSON(STORAGE_KEYS.SETTINGS, state.settings);
        showToast('Scatto peso salvato: ' + formatNum(state.settings.weightStep) + ' kg');
      });
    }
    const bindChk = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('change', () => {
        state.settings[key] = el.checked;
        saveJSON(STORAGE_KEYS.SETTINGS, state.settings);
      });
    };
    bindChk('settingAutoRest', 'autoRestTimer');
    bindChk('settingSound', 'soundEnabled');
    bindChk('settingVibrate', 'vibrateEnabled');
  }

  // =========================================================
  // MODALS: PHOTO, MACHINE REGULATION NOTE, SUMMARY, TOAST
  // =========================================================
  function openPhotoModal(imgName, title, note) {
    document.getElementById('photoModalImg').src = getImgSrc(imgName);
    document.getElementById('photoModalTitle').textContent = title || 'Macchinario Panatta';
    document.getElementById('photoModalNote').textContent = note || '';
    document.getElementById('photoModal').classList.add('open');
  }

  function closePhotoModal() {
    document.getElementById('photoModal').classList.remove('open');
  }

  function openMachineNoteModal(regKey, title, imgName) {
    state.editingMachineRegKey = regKey;
    document.getElementById('machineNoteImg').src = getImgSrc(imgName);
    document.getElementById('machineNoteTitle').textContent = title || 'Regolazione macchina';
    document.getElementById('machineNoteInput').value = state.machineNotes[regKey] || '';
    document.getElementById('machineNoteModal').classList.add('open');
  }

  function closeMachineNoteModal() {
    document.getElementById('machineNoteModal').classList.remove('open');
    state.editingMachineRegKey = null;
  }

  function saveMachineNote() {
    if (!state.editingMachineRegKey) return;
    const val = (document.getElementById('machineNoteInput').value || '').trim();
    if (val) state.machineNotes[state.editingMachineRegKey] = val;
    else delete state.machineNotes[state.editingMachineRegKey];
    saveJSON(STORAGE_KEYS.MACHINE_NOTES, state.machineNotes);
    closeMachineNoteModal();
    renderMain(true);
    showToast(val ? 'Regolazione salvata!' : 'Regolazione rimossa');
  }

  function openSummaryModal(entry, doneSets, prs) {
    const prHtml = prs.length > 0
      ? `<div style="background:var(--amber-soft);color:#92400E;border-radius:12px;padding:10px;margin-bottom:14px;font-weight:700;font-size:0.88rem;">🏆 Nuovo record personale!<br/>${prs.map(esc).join('<br/>')}</div>`
      : '';
    const extraStat = entry.type === 'cardio'
      ? `Tapis: <strong>${esc(entry.cardio.minutes)} min</strong> (${formatNum(entry.cardio.incline)}%) · Serie Crunch: <strong>${doneSets}</strong>`
      : `Serie completate: <strong>${doneSets}</strong>${entry.totalVolume ? ' · Volume: <strong>' + entry.totalVolume.toLocaleString('it-IT') + ' kg</strong>' : ''}`;

    document.getElementById('summaryModalContent').innerHTML = `
      <div style="font-size:2.6rem;margin-bottom:6px;">🎉</div>
      <h3 class="modal-title">Bravissima! Seduta salvata</h3>
      <p class="modal-text">
        <strong>${esc(entry.sessionTitle)}</strong> completata in <strong>${esc(entry.durationMin)} minuti</strong>.<br/>
        ${extraStat}
      </p>
      ${prHtml}
      <button type="button" class="btn btn-primary btn-full" id="closeSummaryBtn">Ottimo, continua!</button>
    `;
    document.getElementById('summaryModal').classList.add('open');
    document.getElementById('closeSummaryBtn').addEventListener('click', () => {
      document.getElementById('summaryModal').classList.remove('open');
    });
  }

  function closeWeightConfirmModal() {
    document.getElementById('weightConfirmModal').classList.remove('open');
  }

  function finalizeSetCompletion(ctx, chosenWeight) {
    ctx.setObj.weight = chosenWeight;
    ctx.setObj.done = true;
    saveJSON(STORAGE_KEYS.DRAFT, state.draft);
    closeWeightConfirmModal();
    if (state.settings.autoRestTimer) {
      startRestTimer(ctx.restSec, ctx.exerciseName);
    }
    renderMain(true);
  }

  function handleCompleteSetWithOptionB(ctx) {
    const rawW = ctx.setObj.weight;
    const isEmpty = rawW === '' || rawW === null || rawW === undefined;
    const parsedW = parseWeight(rawW);
    const isExplicitZero = !isEmpty && parsedW === 0;

    // Case 1: real weight > 0 already entered -> complete immediately with zero friction!
    if (!isEmpty && parsedW !== '' && Number(parsedW) > 0) {
      finalizeSetCompletion(ctx, parsedW);
      return;
    }

    const prevParsed = parseWeight(ctx.setObj.prevWeight);
    const hasPositivePrev = prevParsed !== '' && Number(prevParsed) > 0;
    const modal = document.getElementById('weightConfirmModal');
    const box = document.getElementById('weightConfirmContent');

    if (isEmpty && hasPositivePrev) {
      // Case 2: empty box + positive gray hint from last session -> ask clearly to confirm hint, enter another, or 0 kg
      const prevStr = formatNum(prevParsed) + ' kg';
      box.innerHTML = `
        <div style="font-size:2rem;margin-bottom:4px;">⚖️</div>
        <h3 class="modal-title">Confermi ${esc(prevStr)} su ${esc(ctx.setLabel)}?</h3>
        <p class="modal-text">
          <strong>${esc(ctx.exerciseName)}</strong><br/>
          Non hai inserito i kg. L’ultima volta hai usato <strong>${esc(prevStr)}</strong>: vuoi confermarlo solo per questa serie?
        </p>
        <button type="button" class="btn btn-green btn-full" id="wcConfirmPrevBtn" style="margin-bottom:8px;">✓ Conferma ${esc(prevStr)}</button>
        <button type="button" class="btn btn-primary btn-full" id="wcEnterOtherBtn" style="margin-bottom:8px;">✏️ Inserisci un altro peso</button>
        <button type="button" class="btn btn-outline btn-sm btn-full" id="wcConfirmZeroBtn">Salva a 0 kg (scarico / corpo libero)</button>
      `;
      modal.classList.add('open');
      document.getElementById('wcConfirmPrevBtn').addEventListener('click', () => finalizeSetCompletion(ctx, prevParsed));
      document.getElementById('wcConfirmZeroBtn').addEventListener('click', () => finalizeSetCompletion(ctx, 0));
      document.getElementById('wcEnterOtherBtn').addEventListener('click', () => {
        closeWeightConfirmModal();
        const inp = document.querySelector(ctx.inputSelector);
        if (inp) { inp.focus(); inp.select(); }
      });
      return;
    }

    // Case 3: explicit 0 OR empty box with no positive previous weight -> explicitly guard against accidental 0 kg
    const title = isExplicitZero
      ? 'Carico a 0 kg su ' + ctx.setLabel
      : 'Nessun peso inserito su ' + ctx.setLabel;
    const desc = isExplicitZero
      ? 'Il carico è impostato a <strong>0 kg</strong> (macchina scarica o corpo libero). Vuoi confermare 0 kg oppure inserire i kg?'
      : 'Non hai ancora scritto i kg per questa serie. Vuoi inserirli adesso oppure segnarla a <strong>0 kg</strong> (macchina scarica / corpo libero)?';

    box.innerHTML = `
      <div style="font-size:2rem;margin-bottom:4px;">⚖️</div>
      <h3 class="modal-title">${esc(title)}</h3>
      <p class="modal-text">
        <strong>${esc(ctx.exerciseName)}</strong><br/>
        ${desc}
      </p>
      <button type="button" class="btn btn-primary btn-full" id="wcEnterOtherBtn" style="margin-bottom:8px;">✏️ Inserisci i kg</button>
      <button type="button" class="btn btn-outline btn-full" id="wcConfirmZeroBtn">✓ Conferma 0 kg (scarico / corpo libero)</button>
    `;
    modal.classList.add('open');
    document.getElementById('wcConfirmZeroBtn').addEventListener('click', () => finalizeSetCompletion(ctx, 0));
    document.getElementById('wcEnterOtherBtn').addEventListener('click', () => {
      closeWeightConfirmModal();
      const inp = document.querySelector(ctx.inputSelector);
      if (inp) { inp.focus(); inp.select(); }
    });
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => t.classList.remove('show'), 2600);
  }

  // =========================================================
  // INIT
  // =========================================================
  function init() {
    applyAccessibilitySettings();

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('restMinusBtn').addEventListener('click', () => adjustRestTimer(-15));
    document.getElementById('restPlusBtn').addEventListener('click', () => adjustRestTimer(15));
    document.getElementById('restCloseBtn').addEventListener('click', () => stopRestTimer(false));

    document.getElementById('photoModalClose').addEventListener('click', closePhotoModal);
    document.getElementById('photoModal').addEventListener('click', (e) => {
      if (e.target.id === 'photoModal') closePhotoModal();
    });

    document.getElementById('machineNoteCancel').addEventListener('click', closeMachineNoteModal);
    document.getElementById('machineNoteSave').addEventListener('click', saveMachineNote);
    document.getElementById('machineNoteModal').addEventListener('click', (e) => {
      if (e.target.id === 'machineNoteModal') closeMachineNoteModal();
    });
    document.querySelectorAll('#machineNoteChips .quick-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const inp = document.getElementById('machineNoteInput');
        const cur = inp.value.trim();
        inp.value = (cur ? cur + ' · ' : '') + chip.dataset.chip;
        inp.focus();
      });
    });

    document.getElementById('historyEditorModal').addEventListener('click', (e) => {
      if (e.target.id === 'historyEditorModal') closeHistoryEditor();
    });

    document.getElementById('summaryModal').addEventListener('click', (e) => {
      if (e.target.id === 'summaryModal') document.getElementById('summaryModal').classList.remove('open');
    });

    document.getElementById('weightConfirmModal').addEventListener('click', (e) => {
      if (e.target.id === 'weightConfirmModal') closeWeightConfirmModal();
    });

    document.getElementById('importFileInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || !Array.isArray(parsed.history)) throw new Error('Formato non valido');
          if (!window.confirm('Importare ' + parsed.history.length + ' allenamenti dal backup? I dati attuali verranno sostituiti.')) return;
          state.history = parsed.history;
          sortHistoryDesc();
          if (parsed.settings) state.settings = Object.assign({}, DEFAULT_SETTINGS, parsed.settings);
          state.settings.lastBackupAt = new Date().toISOString();
          state.settings.backupSnoozeUntil = null;
          if (parsed.machineNotes && typeof parsed.machineNotes === 'object') state.machineNotes = parsed.machineNotes;
          saveJSON(STORAGE_KEYS.HISTORY, state.history);
          saveJSON(STORAGE_KEYS.SETTINGS, state.settings);
          saveJSON(STORAGE_KEYS.MACHINE_NOTES, state.machineNotes);
          applyAccessibilitySettings();
          updateHeader();
          renderMain(false);
          showToast('Backup importato con successo!');
        } catch (_) {
          showToast('File di backup non valido.');
        } finally {
          e.target.value = '';
        }
      };
      reader.readAsText(file);
    });

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        if (state.restTimer.active && !state.restTimer.finished) {
          const rem = Math.ceil((state.restTimer.endAt - Date.now()) / 1000);
          if (rem <= 0) {
            state.restTimer.remainingSec = 0;
            state.restTimer.finished = true;
            playChime(false);
            persistTimers();
          } else {
            state.restTimer.remainingSec = rem;
          }
          updateRestBarUI();
        }
        if (state.tmTimer.running) {
          catchUpTreadmillTimer();
        }
        if (state.draft && state.tab === 'workout') {
          const clockEl = document.getElementById('liveWorkoutClock');
          if (clockEl) clockEl.textContent = formatMMSS(Math.floor((Date.now() - state.draft.startedAt) / 1000));
        }
      }
      syncWakeLock();
    });

    restoreTimers();
    updateHeader();
    renderMain(false);
    syncWakeLock();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
