/**
 * EKSPEDISI PUASA SUNAH – Petualangan di Pulau Hikmah
 * Viewport Scaling Engine (Adaptive Fullscreen)
 *
 * Landscape: memenuhi seluruh viewport dengan skala X/Y independen.
 * Portrait: mempertahankan kanvas landscape 16:9 agar konten tidak terpotong,
 *           serta menampilkan petunjuk rotasi pada perangkat kecil.
 */

(function () {
  "use strict";

  // Dimensi Kanvas Desain Dasar Resmi (Rasio 16:9)
  const DESIGN_WIDTH = 1280;
  const DESIGN_HEIGHT = 720;

  function updateScale() {
    const stage = document.getElementById("app-stage");
    if (!stage) return;

    // Ambil dimensi viewport perangkat yang aktif
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);

    if (vw === 0 || vh === 0) return;

    const isPortrait = vh > vw;
    let scaleX;
    let scaleY;

    if (isPortrait) {
      // Jangan memaksa layout landscape menjadi tinggi/sempit pada mode portrait.
      // Pertahankan rasio desain dan tampilkan petunjuk rotasi.
      const fitScale = Math.min(vw / DESIGN_WIDTH, vh / DESIGN_HEIGHT);
      scaleX = fitScale;
      scaleY = fitScale;
    } else {
      // Mode landscape: isi seluruh area browser/perangkat.
      // Skala terpisah menghindari letterbox kiri-kanan/atas-bawah.
      scaleX = vw / DESIGN_WIDTH;
      scaleY = vh / DESIGN_HEIGHT;
    }

    stage.style.setProperty("--stage-scale-x", scaleX);
    stage.style.setProperty("--stage-scale-y", scaleY);
    stage.style.transform = `translate(-50%, -50%) scale(${scaleX}, ${scaleY})`;

    // Simpan status skala pada objek global untuk referensi pengujian / modul lain
    window.MPI_VIEWPORT = {
      designWidth: DESIGN_WIDTH,
      designHeight: DESIGN_HEIGHT,
      viewportWidth: vw,
      viewportHeight: vh,
      scaleX: scaleX,
      scaleY: scaleY,
      scaledWidth: DESIGN_WIDTH * scaleX,
      scaledHeight: DESIGN_HEIGHT * scaleY,
      isPortrait: isPortrait,
      fillsViewport: !isPortrait
    };

    // Kendalikan petunjuk rotasi perangkat untuk layar HP berorientasi tegak (portrait)
    const rotateHint = document.getElementById("orientation-rotate-hint");
    if (rotateHint) {
      if (isPortrait && vw <= 900) {
        rotateHint.classList.add("visible");
      } else {
        rotateHint.classList.remove("visible");
      }
    }
  }

  // Jalankan seawal mungkin
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateScale);
  } else {
    updateScale();
  }

  // Pasang listener pada perubahan ukuran & orientasi layar
  window.addEventListener("resize", updateScale, { passive: true });
  window.addEventListener("orientationchange", () => {
    setTimeout(updateScale, 60);
    setTimeout(updateScale, 250);
  });

  if (window.screen && window.screen.orientation) {
    try {
      window.screen.orientation.addEventListener("change", () => {
        setTimeout(updateScale, 60);
        setTimeout(updateScale, 250);
      });
    } catch (e) {
      // Abaikan jika tidak didukung
    }
  }

  // Dukungan transisi Fullscreen di seluruh peramban
  const fsEvents = [
    "fullscreenchange",
    "webkitfullscreenchange",
    "mozfullscreenchange",
    "MSFullscreenChange"
  ];
  fsEvents.forEach((evt) => {
    document.addEventListener(evt, () => {
      setTimeout(updateScale, 50);
      setTimeout(updateScale, 200);
    });
  });

  // Ekspor API pengontrol skala
  window.MPI_SCALE = {
    update: updateScale,
    DESIGN_WIDTH: DESIGN_WIDTH,
    DESIGN_HEIGHT: DESIGN_HEIGHT
  };
})();
