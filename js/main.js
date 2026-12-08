/* =====================================================
   MAIN.JS - loading, gerbang, background, navigasi slide
   (Biasanya tidak perlu diubah. Pengaturan ada di config.js)
   ===================================================== */
(function () {
  const C = CONFIG;
  document.documentElement.style.setProperty("--dur", C.slideDuration + "ms");

  /* isi teks dari config -> elemen data-cfg="nama" */
  document.querySelectorAll("[data-cfg]").forEach(el => { el.textContent = C[el.dataset.cfg] ?? ""; });

  /* ---------- FOTO, DOKUMENTASI, SOSIAL: dibuat dari config.js ---------- */
  const PLACE = "assets/placeholder.svg";
  const mkImg = (src, alt, fb) => {
    const im = new Image(); im.alt = alt || ""; im.decoding = "async";
    im.onerror = () => { im.onerror = null; im.src = fb || PLACE; };
    im.src = src; return im;
  };
  const mkLink = (el, url) => { if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener"; } };   // selalu tab baru
  document.querySelectorAll("[data-people]").forEach(box => {
    const items = (C.people || {})[box.dataset.people] || [];
    if (!items.length) { box.remove(); return; }
    box.style.setProperty("--cols", Math.min(items.length, 3));
    box.classList.toggle("two", items.length === 2);
    box.classList.toggle("one", items.length === 1);
    items.forEach(it => {
      const el = document.createElement(it.url ? "a" : "figure");
      el.className = "pcard rv" + (it.url ? " pcard-link" : "");
      mkLink(el, it.url);
      const ph = document.createElement("div"); ph.className = "pphoto";
      const im = mkImg(it.img, it.name);
      if (it.fit) im.style.objectFit = it.fit;                 // "cover" (default, mengisi penuh) | "contain" (tampil utuh)
      if (it.pos) im.style.objectPosition = it.pos;            // mis. "50% 20%" untuk menggeser bagian yang terlihat
      ph.appendChild(im);
      const veil = document.createElement("span"); veil.className = "veil"; ph.appendChild(veil);
      const cap = document.createElement("div"); cap.className = "pcap";
      const nm = document.createElement("span"); nm.className = "name glitch"; nm.textContent = nm.dataset.text = it.name || "";
      cap.appendChild(nm);
      if (it.role) { const r = document.createElement("span"); r.className = "role glitch"; r.textContent = r.dataset.text = it.role; cap.appendChild(r); }
      el.append(ph, cap); box.appendChild(el);
    });
  });
  const docsGrid = document.getElementById("docsGrid");
  (C.docs || []).forEach(d => {
    const a = document.createElement("a"); a.className = "doc"; mkLink(a, d.url);
    a.appendChild(mkImg(d.img, "", "assets/logo.png")); docsGrid.appendChild(a);
  });
  const ICONS = {
    instagram: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r=".9" fill="#fff"/></svg>',
    about: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.4"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
  };
  const socialBox = document.getElementById("social");
  (C.social || []).forEach(x => {
    const a = document.createElement("a"); mkLink(a, x.url);
    a.innerHTML = (ICONS[x.icon] || ICONS.link) + "<span><span class='s-label'></span><span class='s-sub'></span></span>";
    a.querySelector(".s-label").textContent = x.label || ""; a.querySelector(".s-sub").textContent = x.sub || "";
    socialBox.appendChild(a);
  });

  /* gambar maskot (fallback ke placeholder bila file belum ada) */
  (function () {                                    // foto BESAR setelah maskot bergeser (boleh beda dari maskot awal)
    const ab = document.getElementById("aetherImg");
    const chain = [C.aetherImage, C.mascotImage, "assets/mascot-placeholder.svg"].filter(Boolean); let k = 0;
    ab.onerror = () => { k++; if (k < chain.length) ab.src = chain[k]; else ab.onerror = null; };
    ab.src = chain[0];
  })();
  document.querySelectorAll(".mascot-img").forEach(img => {
    img.onerror = () => { img.onerror = null; img.src = "assets/mascot-placeholder.svg"; };
    img.src = C.mascotImage;
  });

  /* ---------- LANDASAN / VISI / MISI ---------- */
  const titlesEl = document.getElementById("panelTitles");
  const shapeEl = document.getElementById("panelShape");
  const numEl = document.getElementById("panelNumber");
  C.panels.forEach(p => {
    const t = document.createElement("span"); t.textContent = p.title; titlesEl.appendChild(t);
    const d = document.createElement("div"); d.className = "panel";
    d.innerHTML = '<div class="pbg"></div>';
    d.firstChild.style.background = p.bg || "#fff";
    if (p.image) { const im = document.createElement("img"); im.className = "panel-img"; im.src = p.image; im.alt = p.title; d.appendChild(im); }
    const ln = document.createElement("div"); ln.className = "panel-lines";
    p.text.forEach(s => { const e = document.createElement("p"); e.textContent = s; ln.appendChild(e); });
    d.appendChild(ln); shapeEl.appendChild(d);
  });
  function setPanel(i) {
    [...titlesEl.children].forEach((e, n) => { e.classList.toggle("on", n === i); e.style.setProperty("--o", n - i); });   // judul aktif selalu di tengah
    [...shapeEl.children].forEach((e, n) => e.classList.toggle("on", n === i));
    numEl.textContent = C.panels[i].number;
  }
  setPanel(0);

  /* ---------- LOGO PHILOSOPHY ---------- */
  const phil = document.getElementById("phil");
  const pImg = document.getElementById("philImg"), pTitle = document.getElementById("philTitle");
  const pText = document.getElementById("philText"), pCount = document.getElementById("philCount");
  const prev = document.getElementById("philPrev"), next = document.getElementById("philNext");
  document.getElementById("philIntroImg").src = C.philosophyIntroImg;
  const total = C.philosophy.length;
  let pi = 0, swapTimer;

  function renderPhil(i) {                       // angka & isi selalu dibuat dari satu sumber (i)
    const d = C.philosophy[i];
    pImg.src = d.img; pTitle.textContent = d.title; pText.textContent = d.text;
    pCount.textContent = String(C.philosophyStart + i).padStart(2, "0") + " / " + (C.philosophyStart + total - 1);
    next.disabled = i === total - 1;
  }
  function showPhil(i, instant) {
    i = Math.max(0, Math.min(total - 1, i));
    pi = i;
    clearTimeout(swapTimer);
    if (instant) { phil.classList.remove("swap"); return renderPhil(i); }
    phil.classList.add("swap");
    swapTimer = setTimeout(() => { renderPhil(pi); phil.classList.remove("swap"); }, 360);
  }
  const philSlide = document.getElementById("philosophy");
  const philStep = () => +philSlide.dataset.step || 0;
  function philNext() { if (philStep() === 0) step(1); else if (pi < total - 1) showPhil(pi + 1); }
  function philPrev() { if (philStep() === 1) { if (pi > 0) showPhil(pi - 1); else step(-1); } }
  next.onclick = philNext; prev.onclick = philPrev;
  renderPhil(0);
  addEventListener("keydown", e => {
    if (!philSlide.classList.contains("is-active")) return;
    if (e.key === "ArrowRight") philNext();
    if (e.key === "ArrowLeft") philPrev();
  });

  /* ---------- LOADING: logo retak -> retakan terisi -> meledak jadi gerbang ---------- */
  const loader = document.getElementById("loader");
  const wrap = document.getElementById("logoWrap");
  const shardBox = document.getElementById("shardBox");
  const flash = document.getElementById("hitFlash");
  const layer = document.getElementById("starLayer");
  const pct = document.getElementById("percent");
  wrap.style.setProperty("--sh", C.shakePower + "px");

  const SHARDS = [];                      // pecahan logo
  (function buildShards() {
    const n = 5, pts = [];
    for (let j = 0; j <= n; j++) { pts[j] = []; for (let i = 0; i <= n; i++) {
      let x = i / n * 100, y = j / n * 100;
      if (i > 0 && i < n && j > 0 && j < n) { x += (Math.random() - .5) * 100 / n * .75; y += (Math.random() - .5) * 100 / n * .75; }
      pts[j][i] = [x, y];
    } }
    const tris = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const a = pts[j][i], b = pts[j][i + 1], c = pts[j + 1][i + 1], d = pts[j + 1][i];
      if (Math.random() < .5) { tris.push([a, b, c], [a, c, d]); } else { tris.push([a, b, d], [b, c, d]); }
    }
    let paths = "";
    tris.forEach(t => {
      const el = document.createElement("div"); el.className = "shard";
      el.style.clipPath = "polygon(" + t.map(p => p[0].toFixed(2) + "% " + p[1].toFixed(2) + "%").join(",") + ")";
      shardBox.appendChild(el);
      SHARDS.push({ el, cx: (t[0][0] + t[1][0] + t[2][0]) / 3, cy: (t[0][1] + t[1][1] + t[2][1]) / 3 });
      paths += "M" + t.map(p => p[0].toFixed(2) + " " + p[1].toFixed(2)).join("L") + "Z";
    });
    document.getElementById("cracks").innerHTML =
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><mask id="logoMask" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100" style="mask-type:alpha">' +
      '<image href="assets/logo.png" x="0" y="0" width="100" height="100" preserveAspectRatio="none"/></mask></defs>' +
      '<g mask="url(#logoMask)"><path d="' + paths + '"/></g></svg>';
  })();
  const order = SHARDS.map((_, i) => i).sort(() => Math.random() - .5);
  let filled = 0;

  function shootStar() {
    const r = wrap.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const ang = Math.random() * Math.PI * 2;
    const dist = Math.max(innerWidth, innerHeight) * 0.7;
    const sx = cx + Math.cos(ang) * dist, sy = cy + Math.sin(ang) * dist;
    const deg = Math.atan2(cy - sy, cx - sx) * 180 / Math.PI;
    const s = document.createElement("div");
    s.className = "star"; s.style.left = "0"; s.style.top = "0";
    layer.appendChild(s);
    const base = `translate(${sx - 90}px,${sy}px) rotate(${deg}deg)`;
    const end = `translate(${cx - 90}px,${cy}px) rotate(${deg}deg)`;
    const anim = s.animate(
      [{ transform: base, opacity: 0 }, { transform: base, opacity: 1, offset: .1 }, { transform: end, opacity: 1 }],
      { duration: 520, easing: "cubic-bezier(.5,0,.9,.6)" });
    anim.onfinish = () => {
      s.remove();
      wrap.classList.remove("hit"); flash.classList.remove("on");
      void wrap.offsetWidth;
      wrap.classList.add("hit"); flash.classList.add("on");
    };
  }
  const SKIP = C.skipLoading || /[?&#]skip/.test(location.href);     // mode cepat: lewati loading
  const starTimer = setInterval(shootStar, C.starEvery);
  const t0 = performance.now();

  function tick(now) {
    const p = Math.min((now - t0) / C.loadingDuration, 1);
    pct.textContent = Math.round(p * 100);
    const target = Math.floor(p * SHARDS.length);          // retakan terisi sesuai persen
    while (filled < target) { SHARDS[order[filled]].el.classList.add("on"); filled++; }
    if (p < 1) return requestAnimationFrame(tick);
    while (filled < SHARDS.length) { SHARDS[order[filled]].el.classList.add("on"); filled++; }
    clearInterval(starTimer);
    boom();
  }
  if (SKIP) { clearInterval(starTimer); loader.style.display = "none"; setTimeout(() => go(0), 80); }
  else requestAnimationFrame(tick);

  function boom() {
    wrap.classList.add("charged");                          // logo utuh menyala sebentar
    setTimeout(() => {
      document.getElementById("pctBox").classList.add("gone");
      loader.classList.add("boom");                         // layar terbuka -> gerbang besar terlihat
      document.getElementById("shock").classList.add("go");
      document.getElementById("boomFlash").classList.add("go");
      wrap.querySelector(".ghost").style.opacity = 0;
      const far = Math.max(innerWidth, innerHeight);
      SHARDS.forEach(s => {
        const ang = Math.atan2(s.cy - 50, s.cx - 50) + (Math.random() - .5) * .7;
        const d = far * (.5 + Math.random() * .7);
        s.el.animate([
          { transform: "translate(0,0) rotate(0) scale(1)", opacity: 1 },
          { transform: `translate(${Math.cos(ang) * d}px,${Math.sin(ang) * d}px) rotate(${(Math.random() - .5) * 600}deg) scale(${.5 + Math.random() * .9})`, opacity: 0 }
        ], { duration: 900 + Math.random() * 400, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" });
      });
      setTimeout(() => go(0), 250);                         // gerbang mengecil dari besar
      setTimeout(() => loader.classList.add("done"), 1500);
    }, 550);
  }

  /* ---------- SLIDE ENGINE (slide + step) ---------- */
  const slides = [...document.querySelectorAll(".slide")];
  const flat = [];                       // daftar posisi [slide, step]
  slides.forEach((s, i) => { const n = +(s.dataset.steps || 1); for (let k = 0; k < n; k++) flat.push([i, k]); });
  const flowEl = document.getElementById("flow");
  const rvs = [...flowEl.querySelectorAll(".rv")];
  const aeEl = document.getElementById("aether"), docsEl = document.getElementById("docs");
  let pos = -1, locked = true, bgTimer, leaveTimer, firstOpen = true;
  const list = (s, key, st) => { const a = (s.dataset[key] || "").split(","); return (a[st] ?? a[0]).trim(); };
  const inFlow = () => pos >= 0 && slides[flat[pos][0]] === flowEl;
  const atTop = () => flowEl.scrollTop <= 2;
  const posOf = (id, st = 0) => flat.findIndex(([si, k]) => slides[si].id === id && k === st);

  /* animasi tiap bagian scroll biasa: muncul saat terlihat */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }),
    { root: flowEl, threshold: 0.22 });
  const watch = () => [aeEl, ...rvs];
  const armFlow = () => { clearTimeout(leaveTimer); watch().forEach(e => { e.classList.remove("in"); io.unobserve(e); io.observe(e); }); };
  const disarmFlow = () => { leaveTimer = setTimeout(() => watch().forEach(e => { e.classList.remove("in"); io.unobserve(e); }), 1300); };

  /* bintang berkelip (sama persis di langit tertinggi & Documentation) */
  function makeStars(box, n, maxTop) {
    for (let i = 0; i < n; i++) {
      const e = document.createElement("span"); e.className = "nstar";
      const z = Math.random() * 2.2 + .8;
      e.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * maxTop}%;width:${z}px;height:${z}px;animation-delay:${(Math.random() * 4).toFixed(2)}s;animation-duration:${(2.4 + Math.random() * 3).toFixed(2)}s`;
      box.appendChild(e);
    }
  }
  makeStars(document.getElementById("nightStars"), 90, 100);
  makeStars(aeEl.querySelector(".aether-sky"), 60, 42);
  (function () {                                    // bintang berkelip memenuhi langit Leader -> Members
    const box = document.querySelector(".descent");
    const layer = document.createElement("div"); layer.className = "night-stars"; box.prepend(layer);
    const n = Math.min(260, Math.round((box.offsetWidth * Math.max(box.offsetHeight, 3 * innerHeight)) / 26000));
    makeStars(layer, n, 100);
  })();

  /* ---------- MENU SAMPING KANAN ---------- */
  const topbar = document.getElementById("topbar");
  const navBtns = [...document.querySelectorAll("#tbLinks button")];
  const burger = document.getElementById("burger");
  burger.addEventListener("click", () => { const o = topbar.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  const docsActive = () => inFlow() && docsEl.offsetTop - flowEl.scrollTop < innerHeight * 0.55;
  function currentKey() {
    if (pos < 0) return "home";
    const s = slides[flat[pos][0]];
    if (s.id === "philosophy") return "philosophy";
    if (s.id === "mascot") return "mascot";
    if (s === flowEl) return docsActive() ? "documentation" : "zenithius";
    return "home";
  }
  function updateNav() {
    const k = currentKey();
    navBtns.forEach(b => b.classList.toggle("on", b.dataset.go === k));
    aeEl.classList.toggle("scrolled", flowEl.scrollTop > 60);
    document.body.classList.toggle("night-ui", k === "philosophy" || inFlow());
    flowFx();
  }
  const clamp01 = v => Math.max(0, Math.min(1, v));
  /* sayap membuka bertahap mengikuti scroll + latar bergeser pelan (parallax) */
  function flowFx() {
    const body = document.body;
    if (!inFlow()) { body.classList.remove("flow-wings", "wings-over"); body.style.removeProperty("--wo"); return; }
    const y = flowEl.scrollTop, h = innerHeight, aeEnd = aeEl.offsetHeight;
    const open = clamp01((y - aeEnd * 0.25) / (aeEnd * 0.6));              // membuka saat meninggalkan langit
    const close = clamp01((y - (docsEl.offsetTop - h * 1.05)) / (h * 0.7)); // menutup lagi menuju Documentation
    const wo = open * (1 - close);
    body.classList.add("flow-wings");
    body.style.setProperty("--wo", wo.toFixed(3));
    body.style.setProperty("--par", Math.min(y * 0.1, 175).toFixed(1));
    body.classList.toggle("wings-over", wo < 0.6);
  }
  let navTick = false;
  flowEl.addEventListener("scroll", () => { if (navTick) return; navTick = true; requestAnimationFrame(() => { updateNav(); navTick = false; }); }, { passive: true });
  const flowTo = el => flowEl.scrollTo({ top: el.offsetTop, behavior: "smooth" });

  [...document.querySelectorAll("#topbar [data-go]")].forEach(b => b.addEventListener("click", () => {
    const k = b.dataset.go;
    topbar.classList.remove("open");
    if (inFlow() && (k === "zenithius" || k === "documentation")) return flowTo(k === "zenithius" ? aeEl : docsEl);
    if (locked) return;
    if (k === "home") go(0);
    if (k === "philosophy") go(posOf("philosophy", 0));
    if (k === "mascot") go(posOf("mascot", 0));
    if (k === "zenithius") go(posOf("flow"));
    if (k === "documentation") { go(posOf("flow")); setTimeout(() => flowTo(docsEl), C.slideDuration + 350); }
  }));
  flowEl.querySelectorAll("[data-scroll]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault(); flowTo(document.getElementById(a.dataset.scroll));
  }));

  function go(i) {
    if (i < 0 || i >= flat.length || i === pos) return;
    locked = true;
    const from = pos, [si, st] = flat[i], s = slides[si];
    const leavingFlow = inFlow() && s !== flowEl;
    slides.forEach((e, n) => e.classList.toggle("is-active", n === si));
    s.dataset.step = st;
    if (s.id === "panels") setPanel(st);
    if (s.id === "philosophy" && st === 1 && from < i) showPhil(0, true);   // dari intro -> bagian 1
    document.body.dataset.slide = si;
    document.body.classList.add("ready");
    if (firstOpen) {                       // gerbang awal: besar -> kecil, pelan & utuh
      firstOpen = false;
      document.body.classList.add("gate-intro");
      setTimeout(() => document.body.classList.remove("gate-intro"), 2800);
    }
    document.body.dataset.gate = list(s, "gates", st);
    const bg = list(s, "bgs", st), delay = +(s.dataset.bgDelay || 0);
    clearTimeout(bgTimer);
    if (delay && i > from && bg !== document.body.dataset.bg) bgTimer = setTimeout(() => (document.body.dataset.bg = bg), delay);
    else document.body.dataset.bg = bg;
    if (s === flowEl) {
      armFlow(); flowEl.scrollTop = 0;
      flowEl.style.overflowY = "hidden";                                     // cegah scroll terlalu cepat saat masuk
      setTimeout(() => { flowEl.style.overflowY = ""; flowEl.focus({ preventScroll: true }); }, C.slideDuration + 300);
    }
    if (leavingFlow) disarmFlow();
    pos = i;
    updateNav();
    setTimeout(() => (locked = false), C.slideDuration + 100);
  }
  const step = d => { if (!locked) go(pos + d); };

  addEventListener("wheel", e => {
    if (inFlow()) { if (e.deltaY < -8 && atTop()) step(-1); return; }   // scroll biasa; di paling atas -> kembali ke maskot
    if (Math.abs(e.deltaY) > 8) step(e.deltaY > 0 ? 1 : -1);
  }, { passive: true });

  addEventListener("keydown", e => {
    if (inFlow()) { if (["ArrowUp", "PageUp", "Home"].includes(e.key) && atTop()) step(-1); return; }
    if (["ArrowDown", "PageDown", " "].includes(e.key)) step(1);
    if (["ArrowUp", "PageUp"].includes(e.key)) step(-1);
  });

  let tx = 0, ty = null, topAtStart = false;
  addEventListener("touchstart", e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; topAtStart = atTop(); }, { passive: true });
  addEventListener("touchend", e => {
    if (ty === null) return;
    const dy = ty - e.changedTouches[0].clientY, dx = tx - e.changedTouches[0].clientX;
    ty = null;
    if (inFlow()) { if (dy < -70 && topAtStart) step(-1); return; }
    if (philSlide.classList.contains("is-active") && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      return dx > 0 ? philNext() : philPrev();             // geser kiri/kanan = ganti bagian logo
    }
    if (Math.abs(dy) > 50 && Math.abs(dy) > Math.abs(dx)) step(dy > 0 ? 1 : -1);
  }, { passive: true });
})();
