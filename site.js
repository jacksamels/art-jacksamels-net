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
  const COL = S.colors || {};
  const root0 = document.documentElement;
  function tint(c) {
    const v = c && COL[c.slug];
    if (v) root0.style.setProperty("--accent", v); else root0.style.removeProperty("--accent");
  }
  function showIntro(n) {
    step = (n + pool.length) % pool.length;
    const p = pool[step], side = matchMedia("(max-width: 760px)").matches ? 0 : step % 2, sp = spots[step % spots.length];
    const img = `<img src="${src(p.c, p.im)}" alt="${p.w ? esc(p.w.title) : p.c.title}" style="width:${sp[0]}%;top:${sp[1]}%;left:${sp[2]}%">`;
    $(`#slot-${side}`).innerHTML = img;
    $(`#slot-${1 - side}`).innerHTML = "";
    $("#intro-ctr").textContent = `${String(step + 1).padStart(2, "0")} / ${pool.length}`;
    $("#intro-ttl").innerHTML = p.w ? `${esc(p.w.title)}<br>${p.w.year ? esc(p.w.year) : p.c.title}` : `${p.c.title}<br>&nbsp;`;
    tint(p.c);
    const nxt = pool[(step + 1) % pool.length]; new Image().src = src(nxt.c, nxt.im);
  }
  $("#intro-name").textContent = S.name;
  $("#foot-left").textContent = `${S.name} © ${new Date().getFullYear()} All Rights Reserved`;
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
      // Phones: a caption under each piece instead of the long title list.
      const w = work(c, im);
      if (w) b.appendChild(el("div", "m-cap caps", `<span>${esc(w.title)}</span>${w.year ? `<span>(${esc(w.year)})</span>` : ""}${w.size ? `<span class="sz">${esc(w.size)}</span>` : ""}`));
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
    titles.forEach((t, k) => t.classList.toggle("cur", k === Math.max(cur, 0)));
    tint(C[Math.max(cur, 0)]);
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
    if (COL[c.slug]) head.style.setProperty("--tile-accent", COL[c.slug]);
    head.innerHTML =
      `<div class="num caps">${k + 1}.0</div>` +
      `<a class="box caps" data-jump="${k}"><div><p>${c.title}</p>${d.year ? `<p>(${d.year})</p>` : ""}<p>${c.images.length} pieces</p></div><div>${S.medium || ""}</div></a>`;
    grid.appendChild(head);
    c.images.forEach((im, i) => {
      const t = el("div", "tile");
      t.innerHTML = `<div class="num caps">${k + 1}.${i + 1}</div><a class="box" data-img="${c.slug}-${im.f}"><img loading="lazy" decoding="async" src="${src(c, im, true)}" alt="${c.title}, ${i + 1}"></a>`;
      grid.appendChild(t);
    });
  });

  // Index: tint with the collection whose header has scrolled past the top third.
  const heads = [...grid.querySelectorAll(".tile.text")];
  function indexTint() {
    if (!document.body.classList.contains("view-index")) return;
    let k = 0;
    heads.forEach((h, i) => { if (h.getBoundingClientRect().top < window.innerHeight * 0.4) k = i; });
    tint(C[k]);
  }
  window.addEventListener("scroll", indexTint, { passive: true });

  /* ---------- About ---------- */
  const A = S.about || {};
  $("#about-bio").textContent = A.bio || "";
  $("#about-contact").innerHTML = (A.contact || []).map(x => x.href ? `<a href="${x.href}"${x.href.startsWith("mailto:") ? "" : " target=\"_blank\" rel=\"noopener\""}>${x.label}</a>` : `<div>${x.label}</div>`).join("");
  $("#about-lines").innerHTML = (A.lines || []).map(l => `<div>${l}</div>`).join("");
  $("#about-statement").innerHTML = (A.statement || "").split(/\n\n+/).map((t) => `<p>${esc(t).replace(/\n/g, "<br>")}</p>`).join("");
  const link = (x) => x ? `<a href="${x.href}">${esc(x.label)}</a>` : "";
  $("#about-inquire").innerHTML = link(A.inquire);
  // CV rows: year on the left; *Title* becomes italics; optional link.
  const cv = (rows) => (rows || []).map(([y, t, u]) => {
    const txt = esc(t).replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return `<div class="cv"><span>${esc(y)}</span><span>${u ? `<a href="${u}" target="_blank" rel="noopener">${txt}</a>` : txt}</span></div>`;
  }).join("");
  $("#about-exhibitions").innerHTML = cv(A.exhibitions);
  $("#about-press").innerHTML = cv(A.press);
  [["#foot-inquire", A.inquire]].forEach(([id, x]) => { const a = $(id); if (x) { a.href = x.href; a.textContent = x.label; } else a.remove(); });
  $("#about-copy").textContent = `© ${new Date().getFullYear()} ${S.name}`;
  // The panel drops in from the top and pushes the whole page down by its height.
  const aboutEl = $("#about");
  function sizeAbout() { root0.style.setProperty("--about-h", aboutEl.offsetHeight + "px"); }
  window.addEventListener("resize", sizeAbout);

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
    document.addEventListener("mousemove", (e) => {
      cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cur.classList.remove("hide");
    });
    document.addEventListener("mouseleave", () => cur.classList.add("hide"));
  }

  /* ---------- Navigation ---------- */
  function setView(v) {
    document.body.classList.toggle("view-intro", v === "intro");
    document.documentElement.classList.toggle("snap", v === "overview");
    document.body.classList.toggle("view-index", v === "index");
    $("#nav-index").classList.toggle("on", v === "index");
    $("#nav-overview").classList.toggle("on", v === "overview");
    const h = v === "index" ? "#index" : v === "overview" ? "#work" : "";
    if (location.hash !== h) history.replaceState(null, "", h || location.pathname);
    updateStack();
    if (v === "index") indexTint();
    if (v === "intro" && pool.length) tint(pool[step].c);
  }
  function setAbout(open) {
    sizeAbout();
    document.body.classList.toggle("about-open", open);
    const a = $("#nav-about"); a.classList.toggle("on", open); a.textContent = open ? "Close" : "About";
  }
  function closeAbout() { setAbout(false); }
  function scrollToEl(node) {
    const y = node.getBoundingClientRect().top + window.scrollY - 34;
    window.scrollTo({ top: y });
  }

  // While About is open, any click that isn't on a link in the panel closes it.
  document.addEventListener("click", (e) => {
    if (document.body.classList.contains("about-open") && !e.target.closest("#about a, [data-go='about']")) {
      e.preventDefault(); e.stopPropagation(); closeAbout();
    }
  }, true);
  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) {
      const v = go.dataset.go;
      if (v === "about") { setAbout(!document.body.classList.contains("about-open")); return; }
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
