(function () {
  "use strict";

  var el = document.getElementById("statsVanta");
  if (!el) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return; /* biarkan latar navy statis */

  if (typeof window.VANTA === "undefined" || typeof window.VANTA.NET !== "function") {
    return;
  }

  function init() {
    window.VANTA.NET({
      el: el,
      THREE: window.THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200,
      minWidth: 200,
      scale: 1,
      scaleMobile: 1,
      color: 0x38bdf8,
      backgroundColor: 0x0f294a,
      points: 12,
      maxDistance: 22,
      spacing: 16,
      showDots: true
    });
  }

  /* Pastikan three.js & Vanta sudah siap */
  if (window.THREE) {
    init();
  } else {
    window.addEventListener("load", init);
  }
})();
