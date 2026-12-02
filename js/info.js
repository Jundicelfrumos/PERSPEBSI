(function () {
  "use strict";

  /* ====== DATA DUMMY: ganti dengan data resmi ====== */
  var CITIES = [
    { kota: "Banda Aceh", prov: "Aceh", wil: "Sumatera", lat: 5.5483, lng: 95.3238, n: 6, rs: [["RSUD Zainoel Abidin", "dr. Contoh A, Sp.BS"], ["RS Contoh Banda Aceh", "dr. Contoh B, Sp.BS"]] },
    { kota: "Medan", prov: "Sumatera Utara", wil: "Sumatera", lat: 3.5952, lng: 98.6722, n: 18, rs: [["RSUP Adam Malik", "dr. Contoh C, Sp.BS(K)"], ["RS Contoh Medan", "dr. Contoh D, Sp.BS"]] },
    { kota: "Padang", prov: "Sumatera Barat", wil: "Sumatera", lat: -0.9471, lng: 100.4172, n: 8, rs: [["RSUP M. Djamil", "dr. Contoh E, Sp.BS"]] },
    { kota: "Palembang", prov: "Sumatera Selatan", wil: "Sumatera", lat: -2.9761, lng: 104.7754, n: 9, rs: [["RSUP Moh. Hoesin", "dr. Contoh F, Sp.BS"]] },
    { kota: "Jakarta", prov: "DKI Jakarta", wil: "Jawa", lat: -6.2088, lng: 106.8456, n: 62, rs: [["RSUPN Cipto Mangunkusumo", "dr. Contoh G, Sp.BS(K)"], ["RS Contoh Jakarta 1", "dr. Contoh H, Sp.BS"], ["RS Contoh Jakarta 2", "dr. Contoh I, Sp.BS"]] },
    { kota: "Bandung", prov: "Jawa Barat", wil: "Jawa", lat: -6.9175, lng: 107.6191, n: 24, rs: [["RSUP Hasan Sadikin", "dr. Contoh J, Sp.BS(K)"], ["RS Contoh Bandung", "dr. Contoh K, Sp.BS"]] },
    { kota: "Semarang", prov: "Jawa Tengah", wil: "Jawa", lat: -6.9667, lng: 110.4167, n: 20, rs: [["RSUP Dr. Kariadi", "dr. Contoh L, Sp.BS(K)"]] },
    { kota: "Yogyakarta", prov: "DI Yogyakarta", wil: "Jawa", lat: -7.7956, lng: 110.3695, n: 14, rs: [["RSUP Dr. Sardjito", "dr. Contoh M, Sp.BS(K)"]] },
    { kota: "Surabaya", prov: "Jawa Timur", wil: "Jawa", lat: -7.2575, lng: 112.7521, n: 41, rs: [["RSUD Dr. Soetomo", "dr. Contoh N, Sp.BS(K)"], ["RS Contoh Surabaya", "dr. Contoh O, Sp.BS"]] },
    { kota: "Denpasar", prov: "Bali", wil: "Bali & Nusa Tenggara", lat: -8.6705, lng: 115.2126, n: 12, rs: [["RSUP Prof. Ngoerah", "dr. Contoh P, Sp.BS(K)"]] },
    { kota: "Pontianak", prov: "Kalimantan Barat", wil: "Kalimantan", lat: -0.0263, lng: 109.3425, n: 5, rs: [["RSUD Dr. Soedarso", "dr. Contoh Q, Sp.BS"]] },
    { kota: "Banjarmasin", prov: "Kalimantan Selatan", wil: "Kalimantan", lat: -3.3186, lng: 114.5944, n: 7, rs: [["RSUD Ulin", "dr. Contoh R, Sp.BS"]] },
    { kota: "Balikpapan", prov: "Kalimantan Timur", wil: "Kalimantan", lat: -1.2379, lng: 116.8529, n: 6, rs: [["RS Contoh Balikpapan", "dr. Contoh S, Sp.BS"]] },
    { kota: "Makassar", prov: "Sulawesi Selatan", wil: "Sulawesi", lat: -5.1477, lng: 119.4327, n: 22, rs: [["RSUP Dr. Wahidin", "dr. Contoh T, Sp.BS(K)"], ["RS Contoh Makassar", "dr. Contoh U, Sp.BS"]] },
    { kota: "Manado", prov: "Sulawesi Utara", wil: "Sulawesi", lat: 1.4748, lng: 124.8421, n: 8, rs: [["RSUP Prof. Kandou", "dr. Contoh V, Sp.BS"]] },
    { kota: "Jayapura", prov: "Papua", wil: "Maluku & Papua", lat: -2.5337, lng: 140.7181, n: 4, rs: [["RSUD Jayapura", "dr. Contoh W, Sp.BS"]] }
  ];
  /* ====== AKHIR DATA DUMMY ====== */

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canAnimate = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined" && !reduceMotion;
  var COLORS = ["#0284c7", "#0f294a", "#38bdf8", "#d97706", "#16a34a", "#7c3aed"];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function sum(arr, fn) {
    return arr.reduce(function (a, c) { return a + fn(c); }, 0);
  }
  function group(key) {
    var m = {};
    CITIES.forEach(function (c) { m[c[key]] = (m[c[key]] || 0) + c.n; });
    return Object.keys(m).map(function (k) { return { label: k, value: m[k] }; })
      .sort(function (a, b) { return b.value - a.value; });
  }

  /* ---------- Peta Sebaran SpBS ---------- */
  var mapEl = document.getElementById("infoMap");
  var rows = document.getElementById("mapRows");
  if (mapEl && window.L) {
    var map = L.map(mapEl, {
      scrollWheelZoom: false,
      zoomControl: true
    }).setView([-2.5, 118], 5);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    var activeMarker = null;
    var markers = [];

    function showCity(c, marker) {
      if (!rows) return;
      rows.textContent = "";
      c.rs.forEach(function (r) {
        var tr = el("tr");
        tr.appendChild(el("td", "", r[0]));
        tr.appendChild(el("td", "", r[1]));
        rows.appendChild(tr);
      });
      if (activeMarker && activeMarker !== marker) {
        activeMarker.setZIndexOffset(0);
      }
      activeMarker = marker;
      if (marker) marker.setZIndexOffset(1000);
    }

    CITIES.forEach(function (c) {
      var markerIcon = L.divIcon({
        className: "info-map-pin-wrap",
        html: '<span class="info-map-pin"><span></span></span>',
        iconSize: [26, 34],
        iconAnchor: [13, 32],
        popupAnchor: [0, -30]
      });

      var marker = L.marker([c.lat, c.lng], {
        icon: markerIcon,
        title: c.kota + " - " + c.n + " SpBS"
      }).addTo(map);

      marker.bindPopup(
        '<div class="info-map-popup"><strong>' + c.kota + '</strong>' +
        '<span>' + c.prov + '</span>' +
        '<b>' + c.n + ' SpBS <small>(data dummy)</small></b>' +
        '<em>Klik penanda untuk melihat daftar rumah sakit</em></div>'
      );

      marker.on("click", function () {
        showCity(c, marker);
      });
      markers.push(marker);
    });

    if (CITIES.length) showCity(CITIES[0], markers[0]);

    map.on("popupopen", function () {
      mapEl.classList.add("has-active-marker");
    });
    map.on("popupclose", function () {
      mapEl.classList.remove("has-active-marker");
    });

    window.addEventListener("resize", function () {
      map.invalidateSize();
    });
    setTimeout(function () { map.invalidateSize(); }, 250);
  } else if (mapEl) {
    mapEl.textContent = "Peta tidak dapat dimuat. Periksa koneksi internet.";
  }

  /* ---------- Ringkasan ---------- */
  var stats = document.getElementById("infoStats");
  if (stats) {
    var total = sum(CITIES, function (c) { return c.n; });
    var provs = group("prov");
    [
      [total, "Total SpBS (contoh)"],
      [CITIES.length, "Kota tercatat"],
      [provs.length, "Provinsi tercatat"],
      [CITIES.slice().sort(function (a, b) { return b.n - a.n; })[0].kota, "Kota terbanyak"]
    ].forEach(function (s) {
      var box = el("div", "info__stat");
      var strong = el("strong", "", String(s[0]));
      if (typeof s[0] === "number") {
        strong.textContent = "0";
        strong.setAttribute("data-count", String(s[0]));
      }
      box.appendChild(strong);
      box.appendChild(el("span", "", s[1]));
      stats.appendChild(box);
    });
  }

  /* ---------- Grafik batang ---------- */
  function bars(id, data) {
    var wrap = document.getElementById(id);
    if (!wrap) return;
    var max = Math.max.apply(null, data.map(function (d) { return d.value; }));
    data.forEach(function (d) {
      var row = el("div", "bars__row");
      row.appendChild(el("span", "bars__label", d.label));
      var track = el("div", "bars__track");
      var fill = el("div", "bars__fill");
      fill.style.width = (d.value / max * 100) + "%";
      track.appendChild(fill);
      row.appendChild(track);
      var val = el("span", "bars__val", canAnimate ? "0" : String(d.value));
      if (canAnimate) val.setAttribute("data-count", String(d.value));
      row.appendChild(val);
      wrap.appendChild(row);
    });
    if (canAnimate) {
      gsap.from(wrap.querySelectorAll(".bars__fill"), {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: { trigger: wrap, start: "top 85%", once: true }
      });
      gsap.utils.toArray(".bars__val", wrap).forEach(function (valEl, i) {
        var target = parseFloat(valEl.getAttribute("data-count")) || 0;
        var obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1,
          delay: i * 0.05,
          ease: "power3.out",
          onUpdate: function () { valEl.textContent = String(Math.round(obj.v)); },
          scrollTrigger: { trigger: wrap, start: "top 85%", once: true }
        });
      });
    }
  }
  bars("chartProvinsi", group("prov"));
  bars("chartKota", CITIES.map(function (c) { return { label: c.kota, value: c.n }; })
    .sort(function (a, b) { return b.value - a.value; }));

  /* ---------- Donat ---------- */
  var donut = document.getElementById("donut");
  var legend = document.getElementById("donutLegend");
  if (donut && legend) {
    var wil = group("wil");
    var tot = sum(wil, function (w) { return w.value; });
    var acc = 0;
    var stops = wil.map(function (w, i) {
      var start = acc / tot * 100;
      acc += w.value;
      return COLORS[i % COLORS.length] + " " + start + "% " + (acc / tot * 100) + "%";
    });
    donut.style.background = "conic-gradient(" + stops.join(",") + ")";
    wil.forEach(function (w, i) {
      var li = el("li");
      var sw = el("span", "legend__sw");
      sw.style.background = COLORS[i % COLORS.length];
      li.appendChild(sw);
      li.appendChild(el("span", "", w.label + ": " + w.value + " (" + Math.round(w.value / tot * 100) + "%)"));
      legend.appendChild(li);
    });
    if (canAnimate) {
      gsap.from(donut, {
        rotate: -90, scale: 0.8, opacity: 0, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: donut, start: "top 85%", once: true }
      });
      gsap.from(legend.querySelectorAll("li"), {
        x: 16, opacity: 0, duration: 0.5, ease: "power2.out", stagger: 0.08,
        scrollTrigger: { trigger: legend, start: "top 85%", once: true }
      });
    }
  }

  /* ---------- Tabel Cabang (DataTables) ---------- */
  var tb = document.querySelector("#cabangTable tbody");
  if (tb) {
    /* Data contoh; ganti dengan data resmi (514 entri) */
    var ketuaAceh = "DR.Dr. Imam Hidayat M. Kes., SpBS. NTB(K), FINSS, FINPS";
    var CABANG = [
      [7, "Sumatera Bagian Utara", "Banda Aceh", "Kabupaten Aceh Barat", ketuaAceh],
      [12, "Sumatera Bagian Utara", "Banda Aceh", "Kabupaten Aceh Barat Daya", ketuaAceh],
      [8, "Sumatera Bagian Utara", "Banda Aceh", "Kabupaten Aceh Besar", ketuaAceh],
      [16, "Sumatera Bagian Utara", "Banda Aceh", "Kabupaten Aceh Jaya", ketuaAceh],
      [3, "Sumatera Bagian Utara", "Banda Aceh", "Kabupaten Aceh Selatan", ketuaAceh],
      [2, "Sumatera Bagian Utara", "Banda Aceh", "Kabupaten Aceh Singkil", ketuaAceh],
      [14, "Sumatera Bagian Utara", "Banda Aceh", "Kabupaten Aceh Tamiang", ketuaAceh],
      [6, "Sumatera Bagian Utara", "Banda Aceh", "Kabupaten Aceh Tengah", ketuaAceh],
      [4, "Sumatera Bagian Utara", "Banda Aceh", "Kabupaten Aceh Tenggara", ketuaAceh],
      [5, "Sumatera Bagian Utara", "Banda Aceh", "Kabupaten Aceh Timur", ketuaAceh]
    ];
    CABANG.forEach(function (r) {
      var tr = el("tr", "org__row");
      tr.appendChild(el("td", "org__no", String(r[0])));
      tr.appendChild(el("td", "org__name", r[1]));
      tr.appendChild(el("td", "org__role", r[2]));
      tr.appendChild(el("td", "org__name", r[3]));
      tr.appendChild(el("td", "org__name", r[4]));
      tb.appendChild(tr);
    });

    if (window.jQuery && jQuery.fn && jQuery.fn.DataTable) {
      jQuery(function ($) {
        $("#cabangTable").DataTable({
          pageLength: 10,
          lengthChange: false,
          order: [],
          layout: {
            topStart: null,
            topEnd: "search",
            bottomStart: "info",
            bottomEnd: "paging"
          },
          columnDefs: [{ targets: 0, className: "org__no" }],
          language: {
            search: "",
            searchPlaceholder: "Search...",
            info: "Showing _START_ to _END_ of _TOTAL_ entries",
            infoEmpty: "Showing 0 to 0 of 0 entries",
            infoFiltered: "(filtered from _MAX_ total entries)",
            paginate: { previous: "Previous", next: "Next" }
          }
        });
      });
    }
  }

  /* ---------- Animasi angka statistik ---------- */
  if (canAnimate && stats) {
    gsap.utils.toArray("#infoStats [data-count]").forEach(function (numEl) {
      var target = parseFloat(numEl.getAttribute("data-count")) || 0;
      var obj = { v: 0 };
      gsap.to(obj, {
        v: target,
        duration: 1.4,
        ease: "power2.out",
        onUpdate: function () {
          numEl.textContent = String(Math.round(obj.v));
        },
        scrollTrigger: { trigger: numEl, start: "top 90%", once: true }
      });
    });
  } else if (stats) {
    Array.prototype.forEach.call(
      stats.querySelectorAll("[data-count]"),
      function (numEl) { numEl.textContent = numEl.getAttribute("data-count"); }
    );
  }

  /* ---------- Animasi bagian ---------- */
  if (canAnimate) {
    gsap.utils.toArray(".info__title, .info__map, .info__panel, .info__stat, .chart").forEach(function (n) {
      gsap.from(n, {
        y: 30, opacity: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: n, start: "top 90%", once: true }
      });
    });


    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }
})();
