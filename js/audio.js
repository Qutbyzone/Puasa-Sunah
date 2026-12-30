/**
 * EKSPEDISI PUASA SUNAH – Petualangan di Pulau Hikmah
 * Modul Tata Suara & Voice Over WAV (audio.js)
 * Voice-over rekaman WAV; tanpa TTS sintetis
 */

window.MPI_AUDIO = {
  ctx: null,
  bgmAudio: null,
  voiceAudio: null,
  isMuted: false,
  volume: 0.6,
  isBgmPlaying: false,
  bgmEnabled: true,
  _bgmPreferenceLoaded: false,
  pendingAutoplayKey: null,
  pendingAutoplayEnd: null,

  // DAFTAR FILE VOICE OVER WAV
  // Lokasi folder: assets/audio/narration/
  voMap: {
    // 01. Cover & Judul (SCR-001)
    "SCR-001": [
      "assets/audio/narration/vo-01-cover.wav",
    ],
    "cover-judul": [
      "assets/audio/narration/vo-01-cover.wav",
    ],
    "vo-01-cover": [
      "assets/audio/narration/vo-01-cover.wav",
    ],

    // 02. Identitas / Pendaftaran Murid (SCR-002)
    "SCR-002": [
      "assets/audio/narration/vo-02-pendaftaran.wav",
      "assets/audio/narration/vo-salam-pembuka.wav",
    ],
    "salam-pembuka": [
      "assets/audio/narration/vo-02-pendaftaran.wav",
      "assets/audio/narration/vo-salam-pembuka.wav",
    ],

    // 03. Kisah Awal Slide 1, 2, 3 (SCR-003)
    "cerita-1": [
      "assets/audio/narration/vo-03-kisah-1.wav",
    ],
    "cerita-2": [
      "assets/audio/narration/vo-03-kisah-2.wav",
    ],
    "cerita-3": [
      "assets/audio/narration/vo-03-kisah-3.wav",
    ],
    "SCR-003-slide-1": [
      "assets/audio/narration/vo-03-kisah-1.wav",
    ],
    "SCR-003-slide-2": [
      "assets/audio/narration/vo-03-kisah-2.wav",
    ],
    "SCR-003-slide-3": [
      "assets/audio/narration/vo-03-kisah-3.wav",
    ],

    // 04. Peta Jelajah Pulau Hikmah (SCR-004)
    "SCR-004": [
      "assets/audio/narration/vo-04-peta.wav",
    ],

    // 05. Misi 1: Pantai Pengetahuan (SCR-005)
    "SCR-005": [
      "assets/audio/narration/vo-05-misi1.wav",
      "assets/audio/narration/vo-misi1-panduan.wav",
    ],
    "misi1-panduan": [
      "assets/audio/narration/vo-05-misi1.wav",
      "assets/audio/narration/vo-misi1-panduan.wav",
    ],

    // 06. Misi 2: Hutan Kalender (SCR-006)
    "SCR-006": [
      "assets/audio/narration/vo-06-misi2.wav",
    ],

    // 07. Misi 3: Gua Hadis (SCR-007)
    "SCR-007": [
      "assets/audio/narration/vo-07-misi3.wav",
    ],

    // 08. Misi 4: Desa Inspirasi (SCR-008)
    "SCR-008": [
      "assets/audio/narration/vo-08-misi4.wav",
    ],

    // 09. Misi 5: Puncak Kebiasaan (SCR-009)
    "SCR-009": [
      "assets/audio/narration/vo-09-misi5.wav",
    ],

    // 10. Rapor Capaian Ekspedisi (SCR-010)
    "SCR-010": [
      "assets/audio/narration/vo-10-rapor.wav",
    ],

    // 11. Ruang Koleksi Lencana (SCR-011)
    "SCR-011": [
      "assets/audio/narration/vo-11-lencana.wav",
    ],

    // 12. Refleksi & Doa (SCR-012)
    "SCR-012": [
      "assets/audio/narration/vo-12-refleksi.wav",
    ],

    // 13. Ruang Materi Pembelajaran (SCR-013)
    "SCR-013": [
      "assets/audio/narration/vo-13-materi.wav",
    ],

    // Efek Feedback
    "jawaban-benar": [
      "assets/audio/narration/vo-jawaban-benar.wav",
    ],
    "klaim-lencana": [
      "assets/audio/narration/vo-klaim-lencana.wav",
    ]
  },

  init() {
    if (!this._bgmPreferenceLoaded) {
      try {
        const saved = window.MPI_STORAGE && window.MPI_STORAGE.load();
        if (saved && saved.audioSettings) {
          if (typeof saved.audioSettings.bgmEnabled === "boolean") this.bgmEnabled = saved.audioSettings.bgmEnabled;
          if (typeof saved.audioSettings.sfxEnabled === "boolean") this.isMuted = !saved.audioSettings.sfxEnabled;
        }
      } catch (e) {
        console.warn("Preferensi musik latar tidak dapat dibaca; menggunakan pengaturan bawaan.", e);
      }
      this._bgmPreferenceLoaded = true;
    }

    if (!this.bgmAudio) {
      this.bgmAudio = new Audio();
      this.bgmAudio.loop = true;
      this.bgmAudio.volume = this.volume * 0.45;

      const bgmFiles = [
        "assets/audio/music/bgm-petualangan.wav",
      ];
      let bgmIdx = 0;
      const tryBgm = () => {
        if (bgmIdx < bgmFiles.length) {
          this.bgmAudio.src = bgmFiles[bgmIdx++];
        }
      };
      this.bgmAudio.onerror = tryBgm;
      tryBgm();
    }

    if (!this.voiceAudio) {
      this.voiceAudio = document.getElementById("cover-voice-player") || new Audio();
      this.voiceAudio.volume = 1.0;
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext && !this.ctx) {
      this.ctx = new AudioContext();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      const resumeResult = this.ctx.resume();
      if (resumeResult && typeof resumeResult.catch === "function") resumeResult.catch(() => {});
    }
  },

  // 1. Voice-over hanya menggunakan rekaman WAV yang tersedia.
  _playRecordedVoice(voKey, onEnd, options = {}) {
    this.init();
    if (this.isMuted) return;

    const done = typeof onEnd === "function" ? onEnd : null;
    const stopAnimation = () => {
      if (window.KAKA_ANIM) window.KAKA_ANIM.stopSpeaking();
    };
    const finish = () => {
      this.pendingAutoplayKey = null;
      this.pendingAutoplayEnd = null;
      stopAnimation();
      if (done) done();
    };

    if (options.animate !== false && voKey !== "SCR-001" && voKey !== "cover-judul" && window.KAKA_ANIM) {
      window.KAKA_ANIM.startSpeaking();
    }

    let sources = this.voMap[voKey] || [];
    if (!Array.isArray(sources)) sources = [sources];
    sources = sources.filter(src => typeof src === "string" && /\.wav(?:$|\?)/i.test(src));

    if (!this.voiceAudio || sources.length === 0) {
      console.error(`Rekaman WAV untuk voice-over "${voKey}" tidak tersedia.`);
      finish();
      return;
    }

    let index = 0;
    let finished = false;
    const complete = () => {
      if (finished) return;
      finished = true;
      this.voiceAudio.onended = null;
      this.voiceAudio.onerror = null;
      finish();
    };

    const tryNext = () => {
      if (finished) return;
      if (index >= sources.length) {
        console.error(`Semua rekaman WAV untuk "${voKey}" gagal dimuat atau diputar.`);
        complete();
        return;
      }

      const src = sources[index++];
      this.voiceAudio.pause();
      this.voiceAudio.onended = complete;
      this.voiceAudio.onerror = () => {
        console.warn(`Gagal memuat rekaman voice-over: ${src}`);
        tryNext();
      };

      try {
        this.voiceAudio.src = new URL(src, document.baseURI).href;
        this.voiceAudio.currentTime = 0;
        const playPromise = this.voiceAudio.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise.catch(error => {
            if (finished) return;
            if (error && error.name === "NotAllowedError") {
              this.pendingAutoplayKey = voKey;
              this.pendingAutoplayEnd = done;
              stopAnimation();
              return;
            }
            console.warn(`Pemutaran rekaman "${src}" gagal:`, error);
            tryNext();
          });
        }
      } catch (error) {
        console.warn(`Audio "${src}" tidak dapat diputar:`, error);
        tryNext();
      }
    };

    tryNext();
  },

  playVoiceOver(voKey, onEnd) {
    this._playRecordedVoice(voKey, onEnd);
  },

  // Narasi cerita juga wajib berasal dari rekaman WAV; tidak ada fallback suara sintetis.
  playStoryNarration(voKey, storyText, onEnd) {
    this._playRecordedVoice(voKey, onEnd);
  },

  // API kompatibilitas untuk pemanggil lama: teks tidak disintesis.
  speak(text, onEnd) {
    console.warn("Pemutaran teks sintetis dinonaktifkan. Gunakan voice-over WAV yang tersedia.");
    if (window.KAKA_ANIM) window.KAKA_ANIM.stopSpeaking();
    if (typeof onEnd === "function") onEnd();
  },

  resumePendingVoice() {
    if (!this.pendingAutoplayKey || !this.voiceAudio || !this.voiceAudio.paused) return Promise.resolve(false);
    const pendingKey = this.pendingAutoplayKey;
    const playPromise = this.voiceAudio.play();
    if (!playPromise || typeof playPromise.then !== "function") {
      this.pendingAutoplayKey = null;
      this.pendingAutoplayEnd = null;
      return Promise.resolve(true);
    }
    return playPromise.then(() => {
      if (this.pendingAutoplayKey === pendingKey) {
        this.pendingAutoplayKey = null;
        this.pendingAutoplayEnd = null;
      }
      return true;
    }).catch(() => false);
  },

  stopSpeak() {
    this.pendingAutoplayKey = null;
    this.pendingAutoplayEnd = null;
    if (this.voiceAudio) this.voiceAudio.pause();
    if (window.KAKA_ANIM) window.KAKA_ANIM.stopSpeaking();
  },

  // 3. Musik Latar Belakang (BGM)
  toggleBGM() {
    this.init();
    this.bgmEnabled = !this.bgmEnabled;
    this.saveBGMPreference();
    if (this.bgmEnabled) {
      this.startBGM();
    } else {
      this.stopBGM();
    }
    this.updateBGMButton();
    return this.bgmEnabled;
  },

  saveBGMPreference() {
    try {
      if (window.MPI_STORAGE) {
        const state = window.MPI_STORAGE.load();
        state.audioSettings = state.audioSettings || {};
        state.audioSettings.bgmEnabled = this.bgmEnabled;
        window.MPI_STORAGE.save(state);
      }
    } catch (e) {
      console.warn("Preferensi musik latar tidak dapat disimpan.", e);
    }
  },

  updateBGMButton() {
    const btn = document.getElementById("global-bgm-btn");
    if (!btn) return;
    const onIcon = btn.querySelector(".bgm-icon-on");
    const offIcon = btn.querySelector(".bgm-icon-off");
    if (onIcon) onIcon.style.display = this.bgmEnabled ? "inline" : "none";
    if (offIcon) offIcon.style.display = this.bgmEnabled ? "none" : "inline";
    btn.classList.toggle("is-off", !this.bgmEnabled);
    btn.title = this.bgmEnabled ? "Matikan musik latar" : "Nyalakan musik latar";
    btn.setAttribute("aria-label", btn.title);
    btn.setAttribute("aria-pressed", String(this.bgmEnabled));
  },

  startBGM() {
    this.init();
    if (this.isMuted || !this.bgmEnabled || !this.bgmAudio) {
      this.isBgmPlaying = false;
      this.updateBGMButton();
      return;
    }
    const playPromise = this.bgmAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.then(() => {
        this.isBgmPlaying = true;
        this.updateBGMButton();
      }).catch(e => {
        this.isBgmPlaying = false;
        console.log("BGM menunggu interaksi pengguna:", e);
      });
    } else {
      this.isBgmPlaying = true;
    }
    this.updateBGMButton();
  },

  stopBGM() {
    this.isBgmPlaying = false;
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      // Jangan reset currentTime: saat dinyalakan kembali musik melanjutkan dari posisi terakhir.
    }
  },

  toggleMute() {
    this.isMuted = !this.isMuted;
    try {
      const state = window.MPI_STORAGE.load();
      state.audioSettings = state.audioSettings || {};
      state.audioSettings.sfxEnabled = !this.isMuted;
      window.MPI_STORAGE.save(state);
    } catch (e) {
      console.warn("Preferensi suara tidak dapat disimpan.", e);
    }
    if (this.isMuted) {
      this.stopBGM();
      this.stopSpeak();
    } else if (this.bgmEnabled) {
      this.startBGM();
    }
    return this.isMuted;
  },

  // 4. Efek Suara (SFX) Synthesizer
  playClick() {
    this.init();
    if (this.isMuted || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(850, this.ctx.currentTime + 0.05);
      g.gain.setValueAtTime(0.2, this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.06);
    } catch(e) {}
  },

  playCorrect() {
    this.init();
    if (this.isMuted || !this.ctx) return;
    if (window.KAKA_ANIM) window.KAKA_ANIM.setExpression("semangat");
    try {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const t = this.ctx.currentTime + idx * 0.08;
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.25, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.26);
      });
    } catch(e) {}
  },

  playWrong() {
    this.init();
    if (this.isMuted || !this.ctx) return;
    if (window.KAKA_ANIM) window.KAKA_ANIM.setExpression("berpikir");
    try {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.frequency.setValueAtTime(329.63, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(261.63, this.ctx.currentTime + 0.25);
      g.gain.setValueAtTime(0.2, this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.26);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.27);
    } catch(e) {}
  },

  playBadge() {
    this.init();
    if (this.isMuted || !this.ctx) return;
    if (window.KAKA_ANIM) window.KAKA_ANIM.setExpression("semangat");
    try {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const t = this.ctx.currentTime + idx * 0.12;
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.3, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.55);
      });
    } catch(e) {}
  }
};
