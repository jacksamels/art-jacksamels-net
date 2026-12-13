(function () {
  const S = window.SITE, C = window.COLLECTIONS;
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const src = (c, im, thumb) => `img/${c.slug}/${im.f}${thumb ? "-t" : ""}.jpg`;
  const n = C.length;

  /* ---------- Hero ---------- */
  $("#hero-img").src = S.heroImage;
  $("#hero-name").textContent = S.name;
  $("#hero-sub").textContent = S.subtitle;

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
      worksList(c) +
      `<span class="count"><span>Works</span><span>${c.images.length} pieces</span></span></div>`;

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
      const w = work(c, im);
      t.innerHTML = `<div class="num caps">${k + 1}.${i + 1}${w ? ` <span class="t">${esc(w.title)}</span>` : ""}</div><a class="box" data-img="${c.slug}-${im.f}"><img loading="lazy" decoding="async" src="${src(c, im, true)}" alt="${c.title}, ${i + 1}"></a>`;
      grid.appendChild(t);
    });
  });

  /* ---------- About ---------- */
  const A = S.about || {};
  $("#about-bio").textContent = A.bio || "";
  $("#about-vert").textContent = S.name;
  $("#about-contact").innerHTML = (A.contact || []).map(x => x.href ? `<a href="${x.href}"${x.href.startsWith("mailto:") ? "" : " target=\"_blank\" rel=\"noopener\""}>${x.label}</a>` : `<div>${x.label}</div>`).join("") + (A.lines || []).map(l => `<div>${l}</div>`).join("");
  $("#about-list").innerHTML = `<div>Collections:</div>` + C.map(c => `<div>${c.title}</div>`).join("");
  (A.images || []).slice(0, 2).forEach((p, i) => {
    $(`#about-fig${i + 1}`).innerHTML = `<img src="${p}" alt="" loading="lazy">`;
  });

  /* ---------- Navigation ---------- */
  function setView(v) {
    document.body.classList.toggle("view-index", v === "index");
    $("#nav-index").classList.toggle("on", v === "index");
    $("#nav-overview").classList.toggle("on", v !== "index");
    if (location.hash !== (v === "index" ? "#index" : "")) history.replaceState(null, "", v === "index" ? "#index" : location.pathname);
    updateStack();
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

  window.addEventListener("hashchange", () => setView(location.hash === "#index" ? "index" : "overview"));
  setView(location.hash === "#index" ? "index" : "overview");
})();
