(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasLibs = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  /* ---------- Dropdown About: buka/tutup lewat klik, Escape, dan klik di luar ---------- */
  (function initDropdowns() {
    ["aboutMenu", "eventMenu"].forEach(function (menuId) {
      var menu = document.getElementById(menuId);
      if (!menu) return;
      var btn = menu.querySelector(".nav__drop-btn");
      var links = Array.prototype.slice.call(menu.querySelectorAll(".dropdown__link"));
      if (!btn) return;

      function setOpen(open) {
        menu.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", String(open));
      }

      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        setOpen(!menu.classList.contains("is-open"));
      });

      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setOpen(true);
          if (links[0]) links[0].focus();
        }
      });

      links.forEach(function (a, i) {
        a.addEventListener("click", function () {
          setOpen(false);
        });
        a.addEventListener("keydown", function (e) {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            (links[i + 1] || links[0]).focus();
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            (links[i - 1] || links[links.length - 1]).focus();
          }
        });
      });

      document.addEventListener("click", function (e) {
        if (!menu.contains(e.target)) setOpen(false);
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.classList.contains("is-open")) {
          setOpen(false);
          btn.focus();
        }
      });
    });
  })();

  /* ---------- Galeri foto hero: ganti foto dengan animasi wipe + zoom ---------- */
  (function initSlider() {
    var slider = document.getElementById("heroSlider");
    if (!slider) return;

    var slides = Array.prototype.slice.call(slider.querySelectorAll(".slide"));
    var dots = Array.prototype.slice.call(slider.querySelectorAll(".slider__dot"));
    var count = slider.querySelector(".slider__count");
    var canAnimate = hasLibs && !reduceMotion;
    var INTERVAL = 5000;
    var current = 0;
    var busy = false;
    var timer = null;

    function pad(n) {
      return (n < 10 ? "0" : "") + n;
    }

    function updateUI(i) {
      dots.forEach(function (d, k) {
        d.classList.toggle("is-active", k === i);
        if (k === i) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
      if (count) {
        count.textContent = pad(i + 1) + " / " + pad(slides.length);
      }
    }

    function goTo(next) {
      if (next === current || busy) return;
      var out = slides[current];
      var inn = slides[next];
      current = next;
      updateUI(next);

      if (!canAnimate) {
        out.classList.remove("is-active");
        inn.classList.add("is-active");
        return;
      }

      busy = true;
      var innImg = inn.querySelector("img");
      var outImg = out.querySelector("img");

      gsap.set(out, { zIndex: 1 });
      gsap.set(inn, { zIndex: 2, clipPath: "inset(0 0 0 100%)" });
      inn.classList.add("is-active");

      var tl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: function () {
          out.classList.remove("is-active");
          gsap.set([out, inn], { clearProps: "zIndex,clipPath,xPercent,opacity" });
          if (innImg) gsap.set(innImg, { clearProps: "transform" });
          if (outImg) gsap.set(outImg, { clearProps: "transform" });
          busy = false;
        }
      });

      tl.to(inn, { clipPath: "inset(0 0 0 0%)", duration: 1.1 }, 0)
        .fromTo(innImg || inn, { scale: 1.25 }, { scale: 1, duration: 1.4, ease: "power2.out" }, 0)
        .to(out, { xPercent: -14, opacity: 0.4, duration: 1.1 }, 0);
    }

    function next() {
      goTo((current + 1) % slides.length);
    }

    function stop() {
      clearTimeout(timer);
      timer = null;
    }
    function schedule() {
      stop();
      if (!canAnimate) return;
      timer = setTimeout(function () {
        next();
        schedule();
      }, INTERVAL);
    }

    dots.forEach(function (d, k) {
      d.addEventListener("click", function () {
        goTo(k);
        schedule();
      });
    });

    /* Pergantian foto berjalan terus otomatis; hanya berhenti saat tab tidak aktif */
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else schedule();
    });

    updateUI(0);

    if (canAnimate) {
      gsap.from(slider.querySelector(".slider__stage"), {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.5
      });
      gsap.from(slider.querySelector(".slider__bar"), {
        y: 16,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.9
      });
      schedule();
    }
  })();

  /* ---------- Penghitung angka: tampilkan nilai akhir bila animasi tidak berjalan ---------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll(".counter"));
  function fmt(n) {
    return Math.round(n).toLocaleString("id-ID");
  }
  function showFinalCounters() {
    counters.forEach(function (el) {
      el.textContent = fmt(parseFloat(el.getAttribute("data-count")) || 0);
    });
  }

  if (!hasLibs || reduceMotion) {
    showFinalCounters();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- 0. Latar hero: zoom-out saat dimuat, bergeser pelan saat scroll ---------- */
  var heroBg = document.getElementById("heroBg");
  if (heroBg) {
    gsap.from(heroBg, { scale: 1.12, opacity: 0, duration: 1.8, ease: "power2.out" });
    gsap.to(heroBg, {
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }

  /* ---------- Halaman Visi & Misi ---------- */
  if (document.querySelector(".page-hero")) {
    /* Judul halaman */
    gsap
      .timeline({ defaults: { ease: "power3.out" }, delay: 0.2 })
      .from(".page-hero .eyebrow", { y: 16, opacity: 0, duration: 0.7 })
      .from(".page-hero h1", { y: 40, opacity: 0, duration: 1 }, "-=0.4")
      .from(".page-hero p", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6");

    /* Kartu Vision: gambar terbuka dengan wipe + zoom, teks menyusul */
    var vmGrid = document.querySelector(".vm__grid");
    var vmMedia = document.querySelector(".vm__media");
    var vmImg = document.getElementById("vmImg");
    if (vmGrid && vmMedia && vmImg) {
      var vtl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: vmGrid, start: "top 82%", once: true }
      });
      vtl
        .from(".vm__card--vision", { y: 50, opacity: 0, duration: 0.9 })
        .from(
          vmMedia,
          { clipPath: "inset(100% 0 0 0)", duration: 1.2, ease: "power3.inOut" },
          "-=0.5"
        )
        .from(vmImg, { scale: 1.3, duration: 1.6, ease: "power2.out" }, "<")
        .from(
          ".vm__card--vision h2, .vm__card--vision p",
          { y: 24, opacity: 0, duration: 0.8, stagger: 0.12 },
          "-=0.8"
        );

      /* Parallax gambar mengikuti scroll */
      gsap.fromTo(
        vmImg,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: { trigger: vmMedia, start: "top bottom", end: "bottom top", scrub: true }
        }
      );
    }

    /* Kartu Mission: kartu masuk, lalu poin muncul satu per satu */
    var missionCard = document.querySelector(".vm__card:not(.vm__card--vision)");
    if (missionCard) {
      var mtl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: missionCard, start: "top 82%", once: true }
      });
      mtl
        .from(missionCard, { y: 50, opacity: 0, duration: 0.9 })
        .from(missionCard.querySelector("h2"), { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
        .from(
          missionCard.querySelectorAll(".vm__list li"),
          { x: -28, opacity: 0, duration: 0.7, stagger: 0.14 },
          "-=0.3"
        );
    }

    /* Sejarah: judul, paragraf, dan kutipan muncul saat masuk layar */
    var histTitle = document.querySelector(".history h2");
    if (histTitle) {
      gsap.from(histTitle, {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: histTitle, start: "top 88%", once: true }
      });
    }
    gsap.utils.toArray(".history__inner > p, .history__quote").forEach(function (el) {
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });
  }

  /* ---------- Hero: kata berganti (Presisi / Keselamatan / Masa Depan) ---------- */
  (function initRotator() {
    var rot = document.getElementById("heroRotator");
    if (!rot) return;
    var words = Array.prototype.slice.call(rot.querySelectorAll(".rotator__word"));
    if (words.length < 2) return;
    var idx = 0;

    function swap() {
      if (document.hidden) return;
      var out = words[idx];
      idx = (idx + 1) % words.length;
      var inn = words[idx];
      inn.classList.add("is-active");
      gsap
        .timeline({
          onComplete: function () {
            out.classList.remove("is-active");
            gsap.set([out, inn], { clearProps: "transform,opacity" });
          }
        })
        .to(out, { yPercent: -110, opacity: 0, duration: 0.6, ease: "power3.in" }, 0)
        .fromTo(
          inn,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          0.25
        );
    }

    function loop() {
      swap();
      gsap.delayedCall(2.6, loop);
    }
    gsap.delayedCall(3, loop);
  })();

  /* ---------- Halaman Struktur: judul tabel dan baris muncul berurutan ---------- */
  if (document.querySelector(".org")) {
    gsap.from(".org__title span", {
      y: 24,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: { trigger: ".org__title", start: "top 88%", once: true }
    });
    gsap.from(".org__wrap", {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: ".org__wrap", start: "top 88%", once: true }
    });
    ScrollTrigger.batch(".org__row", {
      start: "top 92%",
      once: true,
      onEnter: function (batch) {
        gsap.from(batch, {
          x: -24,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.06,
          overwrite: true
        });
      }
    });
  }

  /* ---------- 1. Navbar: turun halus saat halaman dimuat ---------- */
  gsap.from(".navbar__inner > *", {
    y: -20,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.12
  });

  /* ---------- 2. Hero: judul per baris, lalu teks dan tombol ---------- */
  var hero = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.2 });
  hero
    .from(".hero .eyebrow", { y: 16, opacity: 0, duration: 0.7 })
    .from(
      ".hero__title .line__inner",
      { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.12 },
      "-=0.4"
    )
    .from(".hero__sub", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
    .from(
      ".hero__actions .btn",
      { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 },
      "-=0.5"
    );

  /* ---------- 3. Visual hero: lingkaran muncul, jaringan saraf tergambar ---------- */
  var visual = document.getElementById("heroVisual");
  if (visual) {
    var vt = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.4 });
    vt.from(visual, { scale: 0.85, opacity: 0, duration: 1.1 })
      .from(".visual__ring", { scale: 0.8, opacity: 0, duration: 1, stagger: 0.15 }, "-=0.7");

    var lines = visual.querySelectorAll(".visual__net g[stroke] path");
    lines.forEach(function (p) {
      var len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    vt.to(lines, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", stagger: 0.1 }, "-=0.4");

    var nodes = visual.querySelectorAll(".visual__net g[fill] circle");
    vt.from(
      nodes,
      {
        scale: 0,
        transformOrigin: "50% 50%",
        svgOrigin: undefined,
        duration: 0.5,
        ease: "back.out(2.2)",
        stagger: 0.07
      },
      "-=1.2"
    );

    vt.from(
      ".visual__card",
      { y: 24, opacity: 0, duration: 0.8, stagger: 0.2 },
      "-=0.4"
    );

    /* Parallax ringan mengikuti scroll, memakai atribut data-speed yang sudah ada */
    gsap.utils.toArray("[data-speed]").forEach(function (el) {
      var speed = parseFloat(el.getAttribute("data-speed")) || 0;
      gsap.to(el, {
        y: -speed * 300,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    });
  }

  /* ---------- 4. Judul bagian: eyebrow, h2, paragraf masuk berurutan ---------- */
  gsap.utils.toArray(".section-head").forEach(function (head) {
    gsap.from(head.children, {
      y: 28,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: { trigger: head, start: "top 85%", once: true }
    });
  });

  /* ---------- 5. Statistik: kartu masuk, angka menghitung naik ---------- */
  gsap.from(".stat", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.12,
    scrollTrigger: { trigger: ".stats__grid", start: "top 85%", once: true }
  });

  counters.forEach(function (el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var state = { v: 0 };
    el.textContent = "0";
    gsap.to(state, {
      v: target,
      duration: 2,
      ease: "power2.out",
      onUpdate: function () {
        el.textContent = fmt(state.v);
      },
      onComplete: function () {
        el.textContent = fmt(target);
      },
      scrollTrigger: { trigger: el, start: "top 90%", once: true }
    });
  });

  /* ---------- 6. Kartu layanan (bento): muncul berurutan ---------- */
  gsap.from(".bento .card", {
    y: 50,
    opacity: 0,
    scale: 0.97,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.12,
    scrollTrigger: { trigger: ".bento", start: "top 82%", once: true }
  });

  /* ---------- 7. Agenda & berita: tiap kolom masuk berurutan ---------- */
  gsap.utils.toArray(".agenda .col").forEach(function (col, i) {
    var tl = gsap.timeline({
      scrollTrigger: { trigger: col, start: "top 85%", once: true },
      delay: i * 0.05
    });
    tl.from(col.querySelector(".bar"), {
      scaleY: 0,
      transformOrigin: "top",
      duration: 0.5,
      ease: "power2.out"
    }).from(
      col.querySelectorAll(".news"),
      { x: -24, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.12 },
      "-=0.2"
    );
  });

  /* ---------- 7a. Sponsor: logo masuk berurutan, tautan menyusul ---------- */
  gsap.from(".sponsor__item", {
    y: 40,
    opacity: 0,
    scale: 0.94,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.15,
    scrollTrigger: { trigger: ".sponsor__grid", start: "top 85%", once: true }
  });
  gsap.from(".sponsor__more", {
    y: 16,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out",
    scrollTrigger: { trigger: ".sponsor__more", start: "top 95%", once: true }
  });

  /* ---------- 7b. Berita: kartu masuk berurutan, tombol menyusul ---------- */
  gsap.from(".berita__card", {
    y: 50,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.14,
    clearProps: "transform,opacity",
    scrollTrigger: { trigger: ".berita__grid", start: "top 85%", once: true }
  });

  /* ---------- 7c. Journal: baris masuk berurutan ---------- */
  gsap.from(".journal__list li", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.14,
    clearProps: "transform,opacity",
    scrollTrigger: { trigger: ".journal__list", start: "top 85%", once: true }
  });
  gsap.from(".berita__all", {
    x: 24,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: { trigger: ".berita__head", start: "top 85%", once: true }
  });

  /* ---------- 8. CTA portal: kartu membesar, isi menyusul ---------- */
  var cta = document.querySelector(".cta__inner");
  if (cta) {
    var ctl = gsap.timeline({
      scrollTrigger: { trigger: cta, start: "top 85%", once: true }
    });
    ctl
      .from(cta, { y: 40, opacity: 0, scale: 0.96, duration: 0.9, ease: "power3.out" })
      .from(
        cta.children,
        { y: 16, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.12 },
        "-=0.4"
      );
  }

  /* ---------- 8b. Follow Social Media: teks & tombol ---------- */
  (function initSocial() {
    var socialSection = document.querySelector(".social");
    if (!socialSection) return;
    var tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: {
        trigger: socialSection,
        start: "top 95%",
        once: true
      }
    });
    tl.from(".social__title", { y: 40, opacity: 0, duration: 0.9, immediateRender: false })
      .from(
        ".social__desc",
        { y: 24, opacity: 0, duration: 0.7, immediateRender: false },
        "-=0.5"
      )
      .from(
        ".social__btn",
        {
          y: 24,
          opacity: 0,
          scale: 0.7,
          duration: 0.5,
          ease: "back.out(1.7)",
          stagger: 0.08,
          immediateRender: false
        },
        "-=0.4"
      );
  })();

  /* ---------- 9. Footer: kolom muncul berurutan ---------- */
  gsap.from(".footer__grid > *", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.15,
    scrollTrigger: { trigger: ".footer", start: "top 90%", once: true }
  });

  /* ---------- 10. Efek magnet halus pada tombol utama (hanya perangkat dengan kursor) ---------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    gsap.utils.toArray(".btn--primary").forEach(function (btn) {
      var xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
      var yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.2);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
      });
      btn.addEventListener("mouseleave", function () {
        xTo(0);
        yTo(0);
      });
    });
  }

  window.addEventListener("load", function () {
    ScrollTrigger.refresh();
  });
})();
