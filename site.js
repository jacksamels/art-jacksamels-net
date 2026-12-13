(function () {
  const S = window.SITE, C = window.COLLECTIONS;
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const src = (c, im, thumb) => `img/${c.slug}/${im.f}${thumb ? "-t" : ""}.jpg`;
  const n = C.length;

  /* ---------- Hero ---------- */


  const W = S.works || {};
  const work = (c, im) => W[`${c.slug}/${im.f}`];
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // Titled pieces in a collection, listed like a catalogue: NAME (YEAR), then
  // the size of whichever piece is in view.
  function worksList(c) {
    const items = c.images.filter((im) => work(c, im));
    if (!items.length) return "";
    return `<div class="works">` + items.map((im) => {
      const w = work(c, im);
      return `<a class="work caps" data-img="${c.slug}-${im.f}" data-work="${c.slug}-${im.f}"><span>${esc(w.title)}</span>${w.year ? `<span>(${esc(w.year)})</span>` : ""}</a>`;
    }).join("") + `</div><div class="dims"><div>Dimensions</div><div class="dims-val"></div></div>`;
  }

  /* ---------- Intro: click through pieces, one side at a time ---------- */
  const pool = [];
  (S.intro && S.intro.length ? S.intro : null || C.flatMap((c) => c.images.slice(0, 3).map((im) => `${c.slug}/${im.f}`)))
    .forEach((key) => {
      const [slug, f] = key.split("/");
      const c = C.find((x) => x.slug === slug); const im = c && c.images.find((x) => x.f === f);
      if (im) pool.push({ c, im, w: W[key] });
    });
  // Fixed layouts so each step lands in a considered spot (width %, top %, left %).
  const spots = [[78, 14, 11], [56, 30, 22], [70, 20, 4], [48, 36, 34], [64, 12, 18], [52, 26, 40], [74, 22, 13]];
  let step = 0;
  function showIntro(n) {
    step = (n + pool.length) % pool.length;
    const p = pool[step], side = matchMedia("(max-width: 760px)").matches ? 0 : step % 2, sp = spots[step % spots.length];
    const img = `<img src="${src(p.c, p.im)}" alt="${p.w ? esc(p.w.title) : p.c.title}" style="width:${sp[0]}%;top:${sp[1]}%;left:${sp[2]}%">`;
    $(`#slot-${side}`).innerHTML = img;
    $(`#slot-${1 - side}`).innerHTML = "";
    $("#intro-ctr").textContent = `${String(step + 1).padStart(2, "0")} / ${pool.length}`;
    $("#intro-ttl").innerHTML = p.w ? `${esc(p.w.title)}<br>${p.w.year ? esc(p.w.year) : p.c.title}` : `${p.c.title}<br>&nbsp;`;
    const nxt = pool[(step + 1) % pool.length]; new Image().src = src(nxt.c, nxt.im);
  }
  $("#intro-name").textContent = S.name;
  $("#foot-left").textContent = `${S.name} © ${new Date().getFullYear()} All Rights Reserved`;
  $("#intro-mark").textContent = S.subtitle || "";
  $("#intro-next").addEventListener("click", () => showIntro(step + 1));
  if (pool.length) showIntro(0);

  /* ---------- Overview ---------- */
  const ov = $("#overview");
  const titles = [], blocks = [];
  C.forEach((c, k) => {
    const d = (S.details && S.details[c.title]) || {};
    const top = `calc(var(--top) + ${k} * var(--line))`;

    const t = el("div", "o-title caps");
    t.style.gridRow = `${k + 1} / ${n + 1}`;
    t.style.top = top;
    t.innerHTML =
      `<a class="name" data-jump="${k}"><span>${c.title}</span>${d.year ? `<span>(${d.year})</span>` : ""}</a>` +
      `<div class="desc">${d.text ? `<div>${d.text}</div>` : ""}` +
      worksList(c) + `</div>`;

    const m = el("div", "o-medium caps");
    m.style.gridRow = `${k + 1} / ${n + 1}`;
    m.style.top = top;
    m.textContent = S.medium || "";

    const b = el("div", "o-images");
    b.style.gridRow = `${k + 1}`;
    b.id = c.slug;
    c.images.forEach((im, i) => {
      const img = el("img");
      img.loading = k === 0 && i < 2 ? "eager" : "lazy";
      img.decoding = "async";
      img.width = im.w; img.height = im.h;
      img.src = src(c, im);
      img.alt = work(c, im) ? `${work(c, im).title}, ${c.title}` : `${c.title}, ${i + 1}`;
      img.id = `${c.slug}-${im.f}`;
      b.appendChild(img);
    });

    ov.append(t, b, m);
    titles.push(t); blocks.push(b);
  });

  // Mark passed collections so only the current one shows its details.
  function updateStack() {
    if (document.body.classList.contains("view-index")) return;
    const mid = window.innerHeight * 0.45;
    let cur = -1;
    blocks.forEach((b, k) => { if (b.getBoundingClientRect().top < mid) cur = k; });
    titles.forEach((t, k) => t.classList.toggle("past", k < cur));
    // Highlight the titled piece nearest the middle of the screen.
    if (cur < 0) return;
    const c = C[cur], t = titles[cur];
    let best = null, bd = Infinity;
    blocks[cur].querySelectorAll("img").forEach((img) => {
      const r = img.getBoundingClientRect(), dd = Math.abs((r.top + r.bottom) / 2 - mid);
      if (dd < bd) { bd = dd; best = img; }
    });
    const id = best && best.id;
    const w = id && W[id.replace(`${c.slug}-`, `${c.slug}/`)];
    t.querySelectorAll(".work").forEach((a) => a.classList.toggle("on", a.dataset.work === id));
    const dims = t.querySelector(".dims");
    if (dims) {
      const show = !!(w && w.size);
      dims.classList.toggle("on", show);
      dims.querySelector(".dims-val").textContent = show ? w.size : "";
    }
  }
  window.addEventListener("scroll", updateStack, { passive: true });
  window.addEventListener("resize", updateStack);

  /* ---------- Index ---------- */
  const grid = $("#grid");
  C.forEach((c, k) => {
    const d = (S.details && S.details[c.title]) || {};
    const head = el("div", "tile text");
    head.innerHTML =
      `<div class="num caps">${k + 1}.0</div>` +
      `<a class="box caps" data-jump="${k}"><div><p>${c.title}</p>${d.year ? `<p>(${d.year})</p>` : ""}<p>${c.images.length} pieces</p></div><div>${S.medium || ""}</div></a>`;
    grid.appendChild(head);
    c.images.forEach((im, i) => {
      const t = el("div", "tile");
      t.innerHTML = `<div class="num caps">${k + 1}.${i + 1}</div><a class="box" data-img="${c.slug}-${im.f}" draggable="false"><img draggable="false" loading="eager" decoding="async" src="${src(c, im, true)}" alt="${c.title}, ${i + 1}"></a>`;
      grid.appendChild(t);
    });
  });

  /* ---------- TEST: scattered Index, like scraps on a table ---------- */
  const scraps = [...grid.querySelectorAll(".tile:not(.text)")];
  let scattered = true, z = 1;
  function deal() {
    scraps.forEach((t) => {
      t._fx = Math.random(); t._fy = Math.random();
      t._r = (Math.random() - 0.5) * 24; t._s = 0.6 + Math.random() * 0.3;
      t._dx = 0; t._dy = 0;
      t.style.zIndex = Math.floor(Math.random() * scraps.length);
    });
    z = scraps.length + 1;
  }
  function tableH() { return Math.round(window.innerHeight * (matchMedia("(max-width: 760px)").matches ? 1.3 : 1.5)); }
  function layoutScraps() {
    if (!scattered) { grid.style.height = ""; scraps.forEach((t) => { t.style.transform = ""; }); return; }
    grid.style.height = "";
    const gw = grid.clientWidth, th = tableH();
    const base = scraps.map((t) => [t.offsetLeft, t.offsetTop, t.offsetWidth, t.offsetHeight]);
    grid.style.height = th + "px";
    scraps.forEach((t, i) => {
      const [bx, by, w, h] = base[i];
      const x = t._fx * (gw - w * t._s) - w * (1 - t._s) / 2 + t._dx;
      const y = t._fy * (th - h * t._s) - h * (1 - t._s) / 2 + t._dy;
      t.style.transform = `translate(${x - bx}px, ${y - by}px) rotate(${t._r}deg) scale(${t._s})`;
    });
  }
  function setScatter(on, reshuffle) {
    scattered = on;
    if (on && reshuffle) deal();
    grid.classList.toggle("scatter", on);
    $("#idx-scatter").classList.toggle("on", on);
    $("#idx-sort").classList.toggle("on", !on);
    layoutScraps();
  }
  deal();
  $("#idx-scatter").addEventListener("click", () => setScatter(true, scattered));
  $("#idx-sort").addEventListener("click", () => setScatter(false));
  window.addEventListener("resize", () => { if (document.body.classList.contains("view-index")) layoutScraps(); });
  // Re-lay once styles, fonts and images have settled, so the table is measured right.
  window.addEventListener("load", layoutScraps);
  if (document.fonts) document.fonts.ready.then(layoutScraps);

  // Drag a scrap; a short press still opens the piece.
  let drag = null;
  grid.addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".tile:not(.text)");
    if (!scattered || !t || e.button !== 0) return;
    drag = { t, x: e.clientX, y: e.clientY, dx: t._dx, dy: t._dy, moved: false };
    t.style.zIndex = ++z;
    t.classList.add("dragging");
    e.preventDefault();
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const mx = e.clientX - drag.x, my = e.clientY - drag.y;
    if (Math.abs(mx) + Math.abs(my) > 4) drag.moved = true;
    drag.t._dx = drag.dx + mx; drag.t._dy = drag.dy + my;
    if (drag.moved) layoutScraps();
  });
  window.addEventListener("pointerup", () => {
    if (!drag) return;
    drag.t.classList.remove("dragging");
    const moved = drag.moved; drag = null;
    if (moved) grid.addEventListener("click", (ev) => { ev.stopPropagation(); ev.preventDefault(); }, { capture: true, once: true });
  });

  /* ---------- About ---------- */
  const A = S.about || {};
  $("#about-bio").textContent = A.bio || "";
  $("#about-vert").textContent = S.name;
  $("#about-contact").innerHTML = (A.contact || []).map(x => x.href ? `<a href="${x.href}"${x.href.startsWith("mailto:") ? "" : " target=\"_blank\" rel=\"noopener\""}>${x.label}</a>` : `<div>${x.label}</div>`).join("") + (A.lines || []).map(l => `<div>${l}</div>`).join("");
  (A.images || []).slice(0, 2).forEach((p, i) => {
    $(`#about-fig${i + 1}`).innerHTML = `<img src="${p}" alt="" loading="lazy">`;
  });

  /* ---------- Light / dark ---------- */
  const root = document.documentElement;
  function paintToggles() {
    document.querySelectorAll(".theme-toggle").forEach((t) => {
      t.setAttribute("aria-checked", root.classList.contains("dark") ? "true" : "false");
      t.setAttribute("aria-label", "Dark mode");
    });
  }
  function toggleTheme() {
    const dark = root.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
    paintToggles();
  }
  document.querySelectorAll(".theme-toggle").forEach((t) => {
    t.addEventListener("click", toggleTheme);
  });
  paintToggles();

  /* ---------- Cursor: a dot that inverts whatever is under it ---------- */
  const cur = $("#cursor");
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    root.classList.add("has-cursor");
    let x = -100, y = -100, cx = -100, cy = -100;
    document.addEventListener("mousemove", (e) => {
      x = e.clientX; y = e.clientY; cur.classList.remove("hide");
    });
    document.addEventListener("mouseleave", () => cur.classList.add("hide"));
    (function loop() {
      cx += (x - cx) * 0.35; cy += (y - cy) * 0.35;
      cur.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Navigation ---------- */
  function setView(v) {
    document.body.classList.toggle("view-intro", v === "intro");
    document.documentElement.classList.toggle("snap", v === "overview");
    document.body.classList.toggle("view-index", v === "index");
    $("#nav-index").classList.toggle("on", v === "index");
    $("#nav-overview").classList.toggle("on", v !== "index");
    const h = v === "index" ? "#index" : v === "overview" ? "#work" : "";
    if (location.hash !== h) history.replaceState(null, "", h || location.pathname);
    updateStack();
    if (v === "index") requestAnimationFrame(layoutScraps);
  }
  function closeAbout() { document.body.classList.remove("about-open"); $("#nav-about").classList.remove("on"); }
  function scrollToEl(node) {
    const y = node.getBoundingClientRect().top + window.scrollY - 34;
    window.scrollTo({ top: y });
  }

  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) {
      const v = go.dataset.go;
      if (v === "about") {
        const open = !document.body.classList.contains("about-open");
        document.body.classList.toggle("about-open", open);
        go.classList.toggle("on", open);
        return;
      }
      closeAbout();
      setView(v);
      window.scrollTo({ top: 0 });
      return;
    }
    const jump = e.target.closest("[data-jump]");
    if (jump) { closeAbout(); setView("overview"); scrollToEl(blocks[+jump.dataset.jump]); return; }
    const img = e.target.closest("[data-img]");
    if (img) { closeAbout(); setView("overview"); const node = document.getElementById(img.dataset.img); if (node) scrollToEl(node); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAbout(); });

  const fromHash = () => location.hash === "#index" ? "index" : location.hash === "#work" ? "overview" : "intro";
  window.addEventListener("hashchange", () => setView(fromHash()));
  setView(fromHash());
  document.addEventListener("keydown", (e) => {
    if (!document.body.classList.contains("view-intro") || document.body.classList.contains("about-open")) return;
    if (e.key === "ArrowRight") showIntro(step + 1);
    if (e.key === "ArrowLeft") showIntro(step - 1);
  });
})();
