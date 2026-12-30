/**
 * EKSPEDISI PUASA SUNAH – Petualangan di Pulau Hikmah
 * Modul Pengontrol Logika Pembelajaran & Konten 5 Misi
 */

window.MPI_MISSIONS = {
  PASSING_SCORE: 60,
  pendingScores: {},

  setPendingScore(missionId, score) {
    const id = Number(missionId);
    const value = Number(score);
    if (!Number.isInteger(id) || id < 1 || id > 5 || !Number.isFinite(value)) return;
    const normalized = Math.max(0, Math.min(100, Math.round(value)));
    this.pendingScores[id] = Math.max(this.pendingScores[id] ?? 0, normalized);
  },

  getPendingScore(missionId) {
    const id = Number(missionId);
    const saved = window.MPI_STORAGE.load().scores?.[`misi${id}`] || 0;
    return Math.max(saved, this.pendingScores[id] ?? 0);
  },

  // 1. INISIALISASI MISI 1 (PANTAI PENGETAHUAN)
  initMisi1() {
    const claimBtn = document.getElementById("m1-claim-btn");
    if (claimBtn) {
      const state = window.MPI_STORAGE.load();
      const isCompleted = state.completedMissions.includes(1);
      claimBtn.disabled = !isCompleted;
      if (isCompleted) claimBtn.classList.add("pulse-ready");
    }

    // Render Pilihan Aktivitas Misi 1 (Default: Pilihan Ganda)
    this.switchMisi1Activity("pg");
  },

  switchMisi1Activity(type) {
    const actContainer = "m1-activity-area";
    const claimBtn = document.getElementById("m1-claim-btn");

    if (type === "pg") {
      window.MPI_QUIZ.renderPG(actContainer, window.MPI_DATA.activities.misi1.pg, (score) => {
        this.setPendingScore(1, score);
        if (score >= this.PASSING_SCORE && claimBtn) {
          claimBtn.disabled = false;
          claimBtn.classList.add("pulse-ready");
        }
      });
    } else if (type === "tf") {
      window.MPI_QUIZ.renderTrueFalse(actContainer, window.MPI_DATA.activities.misi1.trueFalse, (score) => {
        this.setPendingScore(1, score);
        if (score >= this.PASSING_SCORE && claimBtn) {
          claimBtn.disabled = false;
          claimBtn.classList.add("pulse-ready");
        }
      });
    } else if (type === "match") {
      window.MPI_QUIZ.renderMatching(actContainer, window.MPI_DATA.activities.misi1.matching, (score) => {
        this.setPendingScore(1, score);
        if (claimBtn) {
          claimBtn.disabled = false;
          claimBtn.classList.add("pulse-ready");
        }
      });
    }
  },

  // 2. INISIALISASI MISI 2 (HUTAN KALENDER)
  initMisi2() {
    const claimBtn = document.getElementById("m2-claim-btn");
    if (claimBtn) {
      const state = window.MPI_STORAGE.load();
      const isCompleted = state.completedMissions.includes(2);
      claimBtn.disabled = !isCompleted;
      if (isCompleted) claimBtn.classList.add("pulse-ready");
    }

    this.switchMisi2Activity("group");
  },

  switchMisi2Activity(type) {
    const actContainer = "m2-activity-area";
    const claimBtn = document.getElementById("m2-claim-btn");

    if (type === "group") {
      window.MPI_QUIZ.renderGrouping(actContainer, window.MPI_DATA.activities.misi2.grouping, (score) => {
        this.setPendingScore(2, score);
        if (claimBtn) {
          claimBtn.disabled = false;
          claimBtn.classList.add("pulse-ready");
        }
      });
    } else if (type === "match") {
      window.MPI_QUIZ.renderMatching(actContainer, window.MPI_DATA.activities.misi2.calendarMatching, (score) => {
        this.setPendingScore(2, score);
        if (claimBtn) {
          claimBtn.disabled = false;
          claimBtn.classList.add("pulse-ready");
        }
      });
    }
  },

  // 3. INISIALISASI MISI 3 (GUA HADIS)
  initMisi3() {
    const claimBtn = document.getElementById("m3-claim-btn");
    if (claimBtn) {
      const state = window.MPI_STORAGE.load();
      const isCompleted = state.completedMissions.includes(3);
      claimBtn.disabled = !isCompleted;
      if (isCompleted) claimBtn.classList.add("pulse-ready");
    }

    this.switchMisi3Activity("pg");
  },

  switchMisi3Activity(type) {
    const actContainer = "m3-activity-area";
    const claimBtn = document.getElementById("m3-claim-btn");

    if (type === "pg") {
      window.MPI_QUIZ.renderPG(actContainer, window.MPI_DATA.activities.misi3.pg, (score) => {
        this.setPendingScore(3, score);
        if (score >= this.PASSING_SCORE && claimBtn) {
          claimBtn.disabled = false;
          claimBtn.classList.add("pulse-ready");
        }
      });
    } else if (type === "match") {
      window.MPI_QUIZ.renderMatching(actContainer, window.MPI_DATA.activities.misi3.matching, (score) => {
        this.setPendingScore(3, score);
        if (claimBtn) {
          claimBtn.disabled = false;
          claimBtn.classList.add("pulse-ready");
        }
      });
    }
  },

  // 4. INISIALISASI MISI 4 (DESA INSPIRASI)
  initMisi4() {
    const actContainer = "m4-activity-area";
    const claimBtn = document.getElementById("m4-claim-btn");

    if (claimBtn) {
      const state = window.MPI_STORAGE.load();
      const isCompleted = state.completedMissions.includes(4);
      claimBtn.disabled = !isCompleted;
      if (isCompleted) claimBtn.classList.add("pulse-ready");
    }

    window.MPI_QUIZ.renderScenarios(actContainer, window.MPI_DATA.activities.misi4.scenarios, (pct) => {
      this.setPendingScore(4, pct);
      if (pct >= this.PASSING_SCORE && claimBtn) {
        claimBtn.disabled = false;
        claimBtn.classList.add("pulse-ready");
      }
    });
  },

  // 5. INISIALISASI MISI 5 (PUNCAK KEBIASAAN / EVALUASI AKHIR)
  initMisi5() {
    const container = "m5-quiz-container";
    const questions = window.MPI_DATA.activities.misi5.quiz;

    window.MPI_QUIZ.renderFinalQuiz(container, questions, (pct, correct, total) => {
      // Skor disimpan setelah siswa benar-benar mengklaim lencana puncak.
      this.setPendingScore(5, pct);

      const finishArea = document.getElementById(container);
      if (finishArea) {
        const passed = pct >= this.PASSING_SCORE;
        const pred = window.MPI_SCORING.getPredicate(pct);
        finishArea.innerHTML = `
          <div class="final-evaluation-finish">
            <div class="finish-badge-icon">👑</div>
            <h2>Selamat, Evaluasi Akhir Selesai!</h2>
            <div class="finish-score-circle">
              <span class="score-num">${pct}</span>
              <span class="score-denom">/ 100</span>
            </div>
            <p class="finish-stats">Jawaban Benar: <strong>${correct} dari ${total} soal</strong></p>
            <div class="predicate-box" style="border-left-color: ${pred.color}">
              <h4>${pred.title} (Predikat: ${pred.grade})</h4>
              <p>${pred.message}</p>
            </div>
            <div class="finish-actions">
              ${passed
                ? `<button class="nav-btn primary-btn pulse-ready" id="m5-claim-crown-btn">🏆 Klaim Lencana Puncak & Buka Rapor</button>`
                : `<p class="finish-msg">Nilai minimal kelulusan adalah ${this.PASSING_SCORE}. Silakan ulangi evaluasi akhir untuk membuka lencana puncak.</p><button class="nav-btn primary-btn" id="m5-retry-btn">Ulangi Evaluasi Akhir</button>`}
            </div>
          </div>
        `;

        const retryBtn = document.getElementById("m5-retry-btn");
        if (retryBtn) retryBtn.onclick = () => this.initMisi5();

        const crownBtn = document.getElementById("m5-claim-crown-btn");
        if (crownBtn) {
          crownBtn.onclick = () => {
            const finalScore = this.getPendingScore(5);
            if (finalScore < this.PASSING_SCORE) {
              crownBtn.disabled = true;
              return;
            }
            const saved = window.MPI_STORAGE.completeMission(5, finalScore);
            if (!saved.completedMissions.includes(5) || !saved.badgesEarned.includes(5)) return;
            window.MPI_FEEDBACK.showBadgeCelebration(5, () => {
              window.MPI_NAV.goTo("SCR-010"); // Hasil Ekspedisi
            });
          };
        }
      }
    });
  }
};
