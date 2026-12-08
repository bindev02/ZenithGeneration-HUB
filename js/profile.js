/* PROFILE.JS - halaman profil: membuat kotak dari js/members.js, bintang berkelip, sayap membuka, latar bergeser */
(function () {
  var body = document.body;
  body.classList.add("ready", "night-ui");

  /* ---- kotak anggota dari MEMBERS ---- */
  var grid = document.querySelector("[data-list]");
  if (grid && typeof MEMBERS !== "undefined" && MEMBERS[grid.dataset.list]) {
    var list = MEMBERS[grid.dataset.list];
    grid.style.setProperty("--cols-lg", list.cols || 4);
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    list.items.forEach(function (it, i) {
      var src = it.img || (list.photo || "").replace("{nn}", pad(i + 1)).replace("{n}", i + 1);
      var card = document.createElement("article"); card.className = "pcard profile rv";
      var ph = document.createElement("div"); ph.className = "pphoto";
      var im = new Image(); im.alt = it.name || ""; im.loading = "lazy"; im.decoding = "async";
      im.onerror = function () { im.onerror = null; im.src = "assets/placeholder.svg"; };
      im.src = src; ph.appendChild(im);
      var veil = document.createElement("span"); veil.className = "veil"; ph.appendChild(veil);
      var cap = document.createElement("div"); cap.className = "pcap";
      var nm = document.createElement("h2"); nm.className = "name"; nm.textContent = it.name || ""; cap.appendChild(nm);
      if (it.kelas) { var k = document.createElement("p"); k.className = "p-class"; k.textContent = "KELAS " + it.kelas; cap.appendChild(k); }
      if (it.bagian) { var b = document.createElement("p"); b.className = "p-part"; b.textContent = it.bagian; cap.appendChild(b); }
      if (it.quote) { var q = document.createElement("p"); q.className = "p-quote"; q.textContent = "\u201C" + it.quote + "\u201D"; cap.appendChild(q); }
      card.append(ph, cap); grid.appendChild(card);
    });
    var cnt = document.getElementById("listCount");
    if (cnt) cnt.textContent = "TOTAL " + list.items.length + " ANGGOTA";
  }

  /* ---- muncul bertahap saat di-scroll ---- */
  var cards = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    cards.forEach(function (c) { io.observe(c); });
  } else cards.forEach(function (c) { c.classList.add("in"); });

  /* ---- bintang berkelip memenuhi seluruh halaman ---- */
  var layer = document.createElement("div"); layer.className = "night-stars"; body.prepend(layer);
  var n = Math.min(320, Math.round((innerWidth * Math.max(document.documentElement.scrollHeight, 2 * innerHeight)) / 26000));
  for (var i = 0; i < n; i++) {
    var e = document.createElement("span"); e.className = "nstar";
    var z = Math.random() * 2.2 + .8;
    e.style.cssText = "left:" + Math.random() * 100 + "%;top:" + Math.random() * 100 + "%;width:" + z + "px;height:" + z + "px;animation-delay:" + (Math.random() * 4).toFixed(2) + "s;animation-duration:" + (2.4 + Math.random() * 3).toFixed(2) + "s";
    layer.appendChild(e);
  }

  /* ---- sudut biru membuka seperti pintu ---- */
  setTimeout(function () { body.dataset.gate = "off"; }, 500);
  /* ---- latar bergeser pelan saat scroll ---- */
  addEventListener("scroll", function () { body.style.setProperty("--par", Math.min(scrollY * 0.1, 175).toFixed(1)); }, { passive: true });
})();
