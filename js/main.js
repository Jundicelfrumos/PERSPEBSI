(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasLibs = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";

  /* ---------- Tahun footer ---------- */
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Menu mobile (Escape menutup, fokus kembali ke tombol) ---------- */
  var header = document.getElementById("navbar");
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  var lenis = null;

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    if (lenis) open ? lenis.stop() : lenis.start();
  }

  toggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("is-open"));
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  /* ---------- Garis bawah header saat scroll ---------- */
  function onScrollHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Manifesto: pecah per kata ---------- */
  var manifesto = document.getElementById("manifesto");
  var words = [];
  if (manifesto) {
    var text = manifesto.textContent.trim();
    manifesto.setAttribute("aria-label", text);
    manifesto.textContent = "";
    text.split(/\s+/).forEach(function (word, i, arr) {
      var span = document.createElement("span");
      span.className = "w";
      span.setAttribute("aria-hidden", "true");
      span.textContent = word;
      manifesto.appendChild(span);
      if (i < arr.length - 1) manifesto.appendChild(document.createTextNode(" "));
      words.push(span);
    });
  }

  /* ---------- Tanpa GSAP atau reduced motion: tampilkan statis ---------- */
  if (!hasLibs || reduceMotion) {
    words.forEach(function (w) { w.style.opacity = 1; });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Lenis + GSAP ---------- */
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -72 } });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);

  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });

  /* ---------- Hero: judul naik per baris ---------- */
  gsap.from(".hero__title .line__in", {
    yPercent: 110,
    duration: 1.1,
    ease: "power4.out",
    stagger: 0.11,
    delay: 0.1
  });
  gsap.from(".hero__foot", { opacity: 0, y: 20, duration: 0.9, ease: "power3.out", delay: 0.8 });

  /* ---------- Motif: garis saraf tergambar saat dimuat, lalu mengikuti scroll ---------- */
  var path = document.getElementById("nervePath");
  var node = document.getElementById("nerveNode");
  if (path) {
    var len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set(node, { opacity: 0, transformOrigin: "50% 50%", scale: 0 });

    gsap.to(path, { strokeDashoffset: len * 0.15, duration: 2.2, ease: "power2.inOut", delay: 0.3 });
    gsap.to(node, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(2)", delay: 2.2 });

    gsap.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  }

  /* ---------- Manifesto: kata menyala mengikuti scroll ---------- */
  if (words.length) {
    gsap.to(words, {
      opacity: 1,
      ease: "none",
      stagger: 0.5,
      scrollTrigger: {
        trigger: ".manifesto",
        start: "top 70%",
        end: "bottom 55%",
        scrub: true
      }
    });
  }

  /* ---------- Bidang keahlian: baris masuk berurutan ---------- */
  gsap.from(".index__row", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.1,
    scrollTrigger: { trigger: ".index", start: "top 80%", once: true }
  });

  /* ---------- Dinding logo: bergeser berbeda arah saat scroll (parallax) ---------- */
  gsap.utils.toArray(".logos li").forEach(function (li, i) {
    gsap.fromTo(
      li,
      { yPercent: i % 2 ? 18 : -6 },
      {
        yPercent: i % 2 ? -6 : 18,
        ease: "none",
        scrollTrigger: { trigger: ".logos", start: "top bottom", end: "bottom top", scrub: true }
      }
    );
  });

  /* ---------- Agenda: baris masuk ---------- */
  gsap.from(".rows li", {
    opacity: 0,
    y: 24,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.1,
    scrollTrigger: { trigger: ".rows", start: "top 85%", once: true }
  });

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
