/**
 * EKSPEDISI PUASA SUNAH – Petualangan di Pulau Hikmah
 * Master Controller Aplikasi (app.js)
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Inisialisasi Penyimpanan Murid
  const savedState = window.MPI_STORAGE.load();
  if (savedState.userName) {
    const displays = document.querySelectorAll(".display-username");
    displays.forEach(d => d.innerText = savedState.userName);
  }

  window.MPI_AUDIO.init();
  window.MPI_AUDIO.updateBGMButton();

  const globalBgmBtn = document.getElementById("global-bgm-btn");
  if (globalBgmBtn) {
    globalBgmBtn.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      window.MPI_AUDIO.toggleBGM();
    });
  }

  // 2. Navigasi Awal ke Cover
  window.MPI_NAV.init();

  // Voice over cover dipanggil satu kali oleh MPI_NAV.onScreenEnter().
  // Jika autoplay diblokir browser, lanjutkan setelah interaksi pengguna yang aman.
  const resumeCoverVoiceAfterGesture = (event) => {
    if (window.MPI_NAV.currentScreen !== "SCR-001") return;
    const startButton = event.target && event.target.closest
      ? event.target.closest("#cover-start-btn")
      : null;
    if (startButton) return; // Jangan memulai suara sesaat sebelum pindah layar.
    window.MPI_AUDIO.resumePendingVoice();
  };
  ["pointerdown", "keydown", "touchstart"].forEach((eventName) => {
    document.addEventListener(eventName, resumeCoverVoiceAfterGesture, { capture: true, passive: eventName === "touchstart" });
  });

  // 3. EVENT LISTENERS: COVER (MULAI PERMAINAN)
  const startBtn = document.getElementById("cover-start-btn");
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      const coverEl = document.getElementById("cover-voice-player");
      if (coverEl) {
        coverEl.pause();
        coverEl.currentTime = 0;
      }
      window.MPI_AUDIO.stopSpeak();
      window.MPI_AUDIO.startBGM(); // Musik latar mulai aktif saat petualangan dimulai
      window.MPI_AUDIO.playClick();
      window.MPI_NAV.goTo("SCR-002"); // Ke Halaman Identitas
    });
  }

  // 4. EVENT LISTENERS: IDENTITAS MURID
  const identitasForm = document.getElementById("identitas-form");
  const nameInput = document.getElementById("student-name-input");

  if (identitasForm) {
    identitasForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (nameInput.value || "").trim();
      if (!val) {
        nameInput.focus();
        nameInput.classList.add("shake-wrong");
        setTimeout(() => nameInput.classList.remove("shake-wrong"), 500);
        return;
      }

      window.MPI_STORAGE.setUserName(val);
      window.MPI_AUDIO.playClick();
      window.MPI_NAV.goTo("SCR-003"); // Ke Cerita Pembuka
    });
  }

  // 5. EVENT LISTENERS: CERITA PEMBUKA
  const storyNextBtn = document.getElementById("story-next-btn");
  const storySkipBtn = document.getElementById("story-skip-btn");

  if (storyNextBtn) {
    storyNextBtn.addEventListener("click", () => {
      window.MPI_NAV.nextStorySlide();
    });
  }

  if (storySkipBtn) {
    storySkipBtn.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      window.MPI_NAV.goTo("SCR-004"); // Langsung ke Peta
    });
  }

  // Modal zona terkunci (modal HTML internal, bukan alert browser agar Full Screen tetap aktif)
  const lockedZoneModal = document.getElementById("locked-zone-modal");
  const lockedZoneMessage = document.getElementById("locked-zone-message");
  const lockedZoneClose = document.getElementById("locked-zone-close");

  const showLockedZoneModal = (missionId) => {
    if (!lockedZoneModal || !lockedZoneMessage) return;
    lockedZoneMessage.textContent = `Misi ${missionId} masih terkunci. Selesaikan misi sebelumnya terlebih dahulu!`;
    lockedZoneModal.hidden = false;
    if (lockedZoneClose) lockedZoneClose.focus();
  };

  const hideLockedZoneModal = () => {
    if (lockedZoneModal) lockedZoneModal.hidden = true;
  };

  if (lockedZoneClose) lockedZoneClose.addEventListener("click", () => {
    window.MPI_AUDIO.playClick();
    hideLockedZoneModal();
  });

  if (lockedZoneModal) lockedZoneModal.addEventListener("click", (event) => {
    if (event.target.classList.contains("locked-zone-backdrop")) hideLockedZoneModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lockedZoneModal && !lockedZoneModal.hidden) {
      hideLockedZoneModal();
    }
  });

  // 6. EVENT LISTENERS: PETA INTERAKTIF (5 PIN MISI + PIN MATERI)
  const mapPins = document.querySelectorAll(".map-pin[data-mission]");
  mapPins.forEach(pin => {
    pin.addEventListener("click", () => {
      const mid = parseInt(pin.getAttribute("data-mission"), 10);
      if (isNaN(mid)) return;

      const isUnlocked = window.MPI_STORAGE.isMissionUnlocked(mid);
      if (!isUnlocked) {
        window.MPI_AUDIO.playWrong();
        showLockedZoneModal(mid);
        return;
      }

      window.MPI_AUDIO.playClick();
      const screenTarget = `SCR-00${4 + mid}`; // SCR-005 s.d. SCR-009
      window.MPI_NAV.goTo(screenTarget);
    });
  });

  // Tombol Pin Materi pada Peta (Menuju SCR-013)
  const materiPin = document.getElementById("map-materi-btn");
  if (materiPin) {
    materiPin.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      window.MPI_NAV.goTo("SCR-013");
    });
  }

  // Tombol Khusus Header SCR-004
  const mapLencanaBtn = document.getElementById("map-btn-lencana");
  if (mapLencanaBtn) {
    mapLencanaBtn.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      window.MPI_NAV.goTo("SCR-011");
    });
  }

  const mapRaporBtn = document.getElementById("map-btn-rapor");
  if (mapRaporBtn) {
    mapRaporBtn.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      window.MPI_NAV.goTo("SCR-010");
    });
  }

  const mapInfoBtn = document.getElementById("map-btn-info");
  if (mapInfoBtn) {
    mapInfoBtn.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      const helpModal = document.getElementById("help-modal");
      if (helpModal) helpModal.classList.add("active");
    });
  }

  // 7. EVENT LISTENERS: TOMBOL KEMBALI KE PETA
  const toMapBtns = document.querySelectorAll(".btn-back-to-map");
  toMapBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      window.MPI_AUDIO.stopSpeak(); // Hentikan suara yang sedang berbunyi
      window.MPI_NAV.hasVisitedMap = true; // Pastikan voice over tidak diputar saat kembali ke peta
      window.MPI_NAV.goTo("SCR-004");
    });
  });

  // 8. EVENT LISTENERS: KLAIM LENCANA MISI 1 - 4
  for (let m = 1; m <= 4; m++) {
    const claimBtn = document.getElementById(`m${m}-claim-btn`);
    if (claimBtn) {
      claimBtn.addEventListener("click", () => {
        const score = window.MPI_MISSIONS.getPendingScore(m);
        if (score < window.MPI_MISSIONS.PASSING_SCORE) {
          claimBtn.disabled = true;
          claimBtn.classList.remove("pulse-ready");
          return;
        }
        window.MPI_STORAGE.completeMission(m, score);
        window.MPI_FEEDBACK.showBadgeCelebration(m, () => {
          window.MPI_NAV.goTo("SCR-004"); // Kembali ke peta
        });
      });
    }
  }

  // 9. EVENT LISTENERS: AKTIVITAS SWITCHER PER MISI
  // Misi 1 Switcher
  const m1ActBtns = document.querySelectorAll(".m1-act-switch-btn");
  m1ActBtns.forEach(b => {
    b.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      m1ActBtns.forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      const act = b.getAttribute("data-act");
      window.MPI_MISSIONS.switchMisi1Activity(act);
    });
  });

  // Misi 2 Switcher
  const m2ActBtns = document.querySelectorAll(".m2-act-switch-btn");
  m2ActBtns.forEach(b => {
    b.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      m2ActBtns.forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      const act = b.getAttribute("data-act");
      window.MPI_MISSIONS.switchMisi2Activity(act);
    });
  });

  // Misi 3 Switcher
  const m3ActBtns = document.querySelectorAll(".m3-act-switch-btn");
  m3ActBtns.forEach(b => {
    b.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      m3ActBtns.forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      const act = b.getAttribute("data-act");
      window.MPI_MISSIONS.switchMisi3Activity(act);
    });
  });

  // 10. EVENT LISTENERS: TOMBOL AUDIO & BANTUAN DI HEADER
  const audioToggleBtns = document.querySelectorAll(".header-music-toggle");
  audioToggleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const isMuted = window.MPI_AUDIO.toggleMute();
      btn.classList.toggle("muted", isMuted);
      btn.title = isMuted ? "Suara Mati (Klik untuk Nyalakan)" : "Suara Aktif (Klik untuk Matikan)";
    });
  });

  const helpBtns = document.querySelectorAll(".header-help-btn");
  const helpModal = document.getElementById("help-modal");
  const helpCloseBtn = document.getElementById("help-modal-close");

  helpBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      if (helpModal) helpModal.classList.add("active");
    });
  });

  const hideHelpModal = () => {
    if (helpModal) helpModal.classList.remove("active");
  };

  if (helpCloseBtn) {
    helpCloseBtn.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      hideHelpModal();
    });
  }

  if (helpModal) {
    helpModal.addEventListener("click", (event) => {
      if (event.target === helpModal) hideHelpModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && helpModal && helpModal.classList.contains("active")) {
      hideHelpModal();
    }
  });

  // 11. EVENT LISTENERS: KOLEKSI LENCANA & RAPOR
  const toBadgesBtns = document.querySelectorAll(".btn-open-badges");
  toBadgesBtns.forEach(b => {
    b.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      window.MPI_NAV.goTo("SCR-011");
    });
  });

  const toReflectionBtn = document.getElementById("to-reflection-btn");
  if (toReflectionBtn) {
    toReflectionBtn.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      window.MPI_NAV.goTo("SCR-012");
    });
  }

  // 12. EVENT LISTENERS: REFLEKSI & MULAI ULANG
  const restartBtn = document.getElementById("restart-expedition-btn");
  const restartConfirmModal = document.getElementById("restart-confirm-modal");
  const restartConfirmCancel = document.getElementById("restart-confirm-cancel");
  const restartConfirmAccept = document.getElementById("restart-confirm-accept");

  const hideRestartConfirm = () => {
    if (restartConfirmModal) restartConfirmModal.hidden = true;
  };

  if (restartBtn && restartConfirmModal) {
    restartBtn.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      restartConfirmModal.hidden = false;
      if (restartConfirmCancel) restartConfirmCancel.focus();
    });
  }

  if (restartConfirmCancel) {
    restartConfirmCancel.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      hideRestartConfirm();
    });
  }

  if (restartConfirmAccept) {
    restartConfirmAccept.addEventListener("click", () => {
      window.MPI_AUDIO.playClick();
      hideRestartConfirm();
      window.MPI_STORAGE.resetProgress();
      window.MPI_NAV.hasVisitedMap = false;
      window.MPI_NAV.goTo("SCR-001");
    });
  }

  if (restartConfirmModal) {
    restartConfirmModal.addEventListener("click", (event) => {
      if (event.target.classList.contains("locked-zone-backdrop")) hideRestartConfirm();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && restartConfirmModal && !restartConfirmModal.hidden) {
      hideRestartConfirm();
    }
  });

  const printReportBtn = document.getElementById("print-report-btn");
  if (printReportBtn) {
    printReportBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // 13. INISIALISASI PENGONTROL LAYAR PENUH (FULLSCREEN UNIVERSAL)
  if (window.MPI_FULLSCREEN) {
    window.MPI_FULLSCREEN.init();
  }
});
