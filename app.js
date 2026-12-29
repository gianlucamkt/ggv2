import { PROJECTS, CLIENTS } from "./data/projects.js?v=20261229j";
import { COPY } from "./data/i18n.js?v=20261229j";
import { createHeroReel } from "./hero-reel.js?v=20261229j";

function trackEvent(name, params = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

const state = {
  lang: "es",
  filter: "all",
  clientsFilter: "all",
  archiveExpanded: false,
  unfiltered: false,
  focalIndex: 0,
  activeProjectId: null
};

let heroReel = null;

const FOCAL_PROJECTS = PROJECTS.filter((p) => p.featured);
const projectById = new Map(PROJECTS.map((p) => [p.id, p]));

function getProjectCover(p) {
  if (p && p.id === "parley" && /iso-animado\.svg$/i.test(p.cover || "")) {
    return "./assets/parley/mockup-01.jpg";
  }
  return p ? p.cover : "";
}

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function getNested(obj, path) {
  return path.split(".").reduce((acc, part) => acc && acc[part], obj);
}

function getAllMedia(project) {
  if (project.chapters && project.chapters.length) {
    return project.chapters.flatMap((c) => c.media);
  }
  return project.media || [];
}

function getMediaSummary(project) {
  if (project.livingCaseBadge && project.livingCaseBadge[state.lang]) {
    return project.livingCaseBadge[state.lang];
  }
  const all = getAllMedia(project);
  const vids = all.filter((m) => m.type === "video").length;
  const imgs = all.filter((m) => m.type === "image").length;
  const parts = [];
  if (project.chapters && project.chapters.length) {
    parts.push(`${project.chapters.length} ${state.lang === "es" ? "CAPÍTULOS" : "CHAPTERS"}`);
  }
  if (vids > 0) parts.push(`${vids} ${vids === 1 ? "VIDEO" : "VIDEOS"}`);
  if (imgs > 0) parts.push(`${imgs} ${state.lang === "es" ? "PIEZAS" : "PLATES"}`);
  return parts.join(" · ");
}

function getDict() {
  return COPY[state.lang][state.unfiltered ? "unfiltered" : "normal"];
}

// ==================== I18N ====================
function applyLanguage(lang, { skipLivingSync = false } = {}) {
  const prevLang = state.lang;
  state.lang = lang;
  if (prevLang !== lang) {
    trackEvent("change_language", { language: lang });
  }
  document.documentElement.lang = lang;
  const dict = getDict();

  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = getNested(dict, key);
    if (typeof val === "string") el.textContent = val;
  });

  $$("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const val = getNested(dict, key);
    if (typeof val === "string") el.setAttribute("placeholder", val);
  });

  $$(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });

  const nonFeaturedCount = PROJECTS.filter((p) => !p.featured).length;
  const archiveLabel = $("#archiveCountLabel");
  if (archiveLabel) {
    archiveLabel.textContent = `${dict.work.archiveKicker} · ${nonFeaturedCount} ${lang === "es" ? "CASOS" : "CASES"}`;
  }

  const portrait = $("#aboutPortrait");
  if (portrait) {
    const nextSrc = state.unfiltered
      ? portrait.dataset.unfilteredSrc
      : portrait.dataset.normalSrc;
    if (nextSrc && portrait.getAttribute("src") !== nextSrc) {
      portrait.src = nextSrc;
    }
  }

  updateUnfilteredLabel();
  if (heroReel) heroReel.setLanguage(lang);
  renderFeaturedProjects();
  renderArchive();
  renderServices();
  renderClients();
  updateFocalSlide(state.focalIndex, false);
  if (state.activeProjectId) {
    const activeProject = projectById.get(state.activeProjectId);
    if (!(skipLivingSync && activeProject && activeProject.livingCaseUrl)) {
      renderModalContent(state.activeProjectId, { preserveScroll: true });
    }
  }
}

function updateUnfilteredLabel() {
  const dict = getDict();
  const text = state.unfiltered ? dict.nav.unfilteredOn : dict.nav.unfiltered;
  const headerToggle = $("#unfilteredToggle");
  if (headerToggle) {
    headerToggle.setAttribute("aria-pressed", String(state.unfiltered));
    const label = $(".toggle-text", headerToggle);
    if (label) label.textContent = text;
  }
  const modalToggle = $("#caseUnfilteredToggle");
  if (modalToggle) {
    modalToggle.setAttribute("aria-pressed", String(state.unfiltered));
    modalToggle.classList.toggle("is-active", state.unfiltered);
    const label = $(".toggle-text", modalToggle);
    if (label) label.textContent = text;
  }
}

function setUnfiltered(nextState, { withBurn = false, fromChild = false } = {}) {
  if (isBurning) return;
  const target = Boolean(nextState);
  const applyState = () => {
    state.unfiltered = target;
    trackEvent("toggle_unfiltered", { mode: state.unfiltered ? "unfiltered" : "editorial" });
    document.body.classList.toggle("is-unfiltered", state.unfiltered);
    const tooltip = $("#unfilteredTooltip");
    if (tooltip) tooltip.classList.remove("is-visible");
    if (heroReel) heroReel.setMode(state.unfiltered ? "unfiltered" : "normal", true);
    if (fromChild) {
      const frame = $("#livingCaseFrame");
      if (frame) frame.dataset.mode = state.unfiltered ? "unfiltered" : "normal";
    }
    applyLanguage(state.lang, { skipLivingSync: fromChild });
  };

  if (withBurn) {
    runBurnTransition(target, applyState);
  } else {
    applyState();
  }
}

// ==================== HERO FOCAL FRAME ====================
let focalTimer = null;

function getProjectTagline(p) {
  if (state.unfiltered && p.unfilteredTagline && p.unfilteredTagline[state.lang]) {
    return p.unfilteredTagline[state.lang];
  }
  return p.tagline[state.lang];
}

function getProjectDescription(p) {
  if (state.unfiltered && p.unfilteredDescription && p.unfilteredDescription[state.lang]) {
    return p.unfilteredDescription[state.lang];
  }
  return p.description[state.lang];
}

function updateFocalSlide(idx, restartProgress = true) {
  const project = FOCAL_PROJECTS[idx];
  if (!project) return;

  const img = $("#focalImage");
  const title = $("#focalTitle");
  const role = $("#focalRole");
  const counter = $("#focalCounter");
  const bar = $("#focalProgressBar");
  const coverSrc = getProjectCover(project);

  const applyMeta = () => {
    title.textContent = project.title;
    role.textContent = `${project.role[state.lang]} · ${project.discipline[state.lang]}`;
    counter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(FOCAL_PROJECTS.length).padStart(2, "0")}`;
  };

  if (!img.getAttribute("src") || img.dataset.projectId === project.id) {
    if (img.dataset.projectId !== project.id) {
      img.src = coverSrc;
      img.dataset.projectId = project.id;
    }
    img.alt = project.title;
    img.style.opacity = "1";
    applyMeta();
  } else {
    img.style.opacity = "0.2";
    setTimeout(() => {
      img.src = coverSrc;
      img.dataset.projectId = project.id;
      img.alt = project.title;
      img.style.opacity = "1";
      applyMeta();
    }, 150);
  }

  if (restartProgress && bar) {
    bar.style.transition = "none";
    bar.style.width = "0%";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.transition = "width 4.8s linear";
        bar.style.width = "100%";
      });
    });
  }

  $$(".focal-dot-btn").forEach((b, i) => {
    b.classList.toggle("is-active", i === idx);
  });
}

function renderFocalDots() {
  const wrap = $("#focalDots");
  if (!wrap || !FOCAL_PROJECTS.length) return;
  wrap.innerHTML = FOCAL_PROJECTS.map(
    (p, i) => `<button type="button" class="focal-dot-btn ${i === 0 ? "is-active" : ""}" data-focal-idx="${i}" aria-label="${p.title}">${String(i + 1).padStart(2, "0")}</button>`
  ).join("");
  $$(".focal-dot-btn", wrap).forEach((btn) => {
    btn.addEventListener("mouseenter", () => cursorEl.classList.remove("is-expanded"));
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.focalIndex = Number(btn.dataset.focalIdx);
      startFocalRotation();
    });
  });
}

function startFocalRotation() {
  if (!FOCAL_PROJECTS.length) return;
  updateFocalSlide(state.focalIndex, true);
  clearInterval(focalTimer);
  focalTimer = setInterval(() => {
    state.focalIndex = (state.focalIndex + 1) % FOCAL_PROJECTS.length;
    updateFocalSlide(state.focalIndex, true);
  }, 4800);
}

// ==================== FEATURED PROJECTS ====================
function renderFeaturedProjects() {
  const container = $("#featuredProjects");
  if (!container) return;

  const featured = PROJECTS.filter((p) => p.featured);
  const dict = getDict();
  container.innerHTML = featured
    .map(
      (p) => `
      <article class="editorial-card layout-${p.layout}${p.livingCaseUrl ? " is-living-card" : ""} reveal is-in" data-project-id="${p.id}" data-cursor="${p.livingCaseUrl ? (dict.work.viewLivingCase || dict.work.viewCase) : dict.work.viewCase}">
        <div class="editorial-media">
          <img src="${getProjectCover(p)}" alt="${p.title}" loading="lazy" />
          <span class="role-badge">${p.role[state.lang]}</span>
          <span class="media-count-badge">${p.livingCaseUrl ? '<span class="living-dot" aria-hidden="true"></span>' : ""}${getMediaSummary(p)}</span>
        </div>
        <div class="editorial-info">
          <div>
            <div class="editorial-meta-line meta-label">
              <span class="accent-violet-text">${p.index}</span>
              <span>${p.client}</span>
              <span>·</span>
              <span>${p.year}</span>
            </div>
            <h3 class="editorial-title">${p.title}</h3>
          </div>
          <div>
            <p class="editorial-tagline">${getProjectTagline(p)}</p>
            <div class="meta-label muted" style="margin-top: 10px;">${p.discipline[state.lang]}</div>
            ${p.directorsNote ? `<div class="editorial-note">${p.directorsNote[state.lang]}</div>` : ""}
          </div>
        </div>
      </article>
    `
    )
    .join("");

  $$(".editorial-card", container).forEach((card) => {
    card.addEventListener("click", () => openCaseModal(card.dataset.projectId));
  });
  bindCursorTargets();
}

// ==================== COMPLETE ARCHIVE (NON-FEATURED, TOP 5 + EXPANDABLE) ====================
function renderArchive() {
  const list = $("#archiveList");
  const moreWrap = $("#archiveMoreWrap");
  const moreBtn = $("#archiveMoreBtn");
  if (!list) return;

  const base = PROJECTS.filter((p) => !p.featured);
  const filtered =
    state.filter === "all"
      ? base
      : base.filter((p) => p.category === state.filter);

  const LIMIT = 5;
  const visible = state.archiveExpanded ? filtered : filtered.slice(0, LIMIT);
  const remaining = filtered.length - LIMIT;

  list.innerHTML = visible
    .map((p, idx) => {
      const all = getAllMedia(p);
      const hasVideo = all.some((m) => m.type === "video");
      const hasChapters = p.chapters && p.chapters.length > 1;
      const num = String(idx + 1).padStart(2, "0");
      return `
      <div class="archive-row" data-project-id="${p.id}" data-cover="${p.cover}" data-cursor="${getDict().work.viewCase}">
        <span class="meta-label accent-violet-text">${num}</span>
        <span class="archive-row-title">
          ${p.title}
          ${hasVideo ? '<span class="meta-label accent-violet-text" style="margin-left:8px;">● FILM</span>' : ""}
          ${hasChapters ? `<span class="meta-label muted" style="margin-left:8px;">[${p.chapters.length} ${state.lang === "es" ? "CAP." : "CH."}]</span>` : ""}
        </span>
        <span class="muted">${p.client}</span>
        <span class="archive-row-role">${p.role[state.lang]}</span>
        <span class="muted hide-sm">${p.discipline[state.lang]}</span>
        <span class="meta-label muted align-right">${p.year}</span>
      </div>
    `;
    })
    .join("");

  if (moreWrap && moreBtn) {
    if (remaining > 0) {
      moreWrap.hidden = false;
      if (state.archiveExpanded) {
        moreBtn.textContent =
          state.lang === "es" ? "Mostrar menos ↑" : "Show less ↑";
      } else {
        moreBtn.textContent =
          state.lang === "es"
            ? state.unfiltered
              ? `Ver los otros ${remaining} laburos ↓`
              : `Ver los ${remaining} casos restantes ↓`
            : `Show ${remaining} more cases ↓`;
      }
    } else {
      moreWrap.hidden = true;
    }
  }

  const preview = $("#archiveHoverPreview");
  const previewImg = $("#archiveHoverImg");

  $$(".archive-row", list).forEach((row) => {
    row.addEventListener("click", () => openCaseModal(row.dataset.projectId));
    row.addEventListener("mouseenter", () => {
      if (window.matchMedia("(hover: none)").matches) return;
      previewImg.src = row.dataset.cover;
      preview.classList.add("is-visible");
    });
    row.addEventListener("mouseleave", () => {
      preview.classList.remove("is-visible");
    });
    row.addEventListener("mousemove", (e) => {
      preview.style.left = `${Math.min(e.clientX + 185, window.innerWidth - 180)}px`;
      preview.style.top = `${e.clientY - 20}px`;
    });
  });

  bindCursorTargets();
}

// ==================== SERVICES ====================
function renderServices() {
  const list = $("#servicesList");
  if (!list) return;

  const items = getDict().services.items;
  list.innerHTML = items
    .map(
      (s) => `
      <div class="service-row reveal is-in">
        <span class="meta-label accent-violet-text">${s.num}</span>
        <h3 class="service-name">${s.name}</h3>
        <p class="service-desc">${s.desc}</p>
      </div>
    `
    )
    .join("");
}

// ==================== SWISS EDITORIAL CLIENT GRID ====================
function getClientFilterDefs() {
  const dict = getDict();
  const cl = dict.clients || {};
  const wk = dict.work || {};
  const isEs = state.lang === "es";
  return [
    { id: "all", label: cl.filterAll || wk.filterAll || (isEs ? "Todos" : "All") },
    { id: "branding", label: cl.filterBranding || wk.filterBranding || "Branding" },
    { id: "campaigns", label: cl.filterCampaigns || wk.filterCampaigns || (isEs ? "Campañas" : "Campaigns") },
    { id: "audiovisual", label: cl.filterAudiovisual || wk.filterAudiovisual || "Audiovisual" },
    { id: "universo-vigil", label: cl.filterVigil || cl.filterUniversoVigil || "Universo Vigil" }
  ];
}

function getClientCategory(c) {
  if (c.category) return c.category;
  const proj = projectById.get(c.projectId);
  return proj ? proj.category : null;
}

function isUniversoVigil(c) {
  if (c.group === "universo-vigil") return true;
  if (typeof c.universe === "string" && c.universe.toLowerCase().includes("vigil")) return true;
  return false;
}

function matchesClientFilter(c, filterId) {
  if (filterId === "all") return true;
  if (filterId === "universo-vigil") return isUniversoVigil(c);
  return getClientCategory(c) === filterId;
}

function getClientNote(c) {
  if (!c.note) return "";
  if (typeof c.note === "string") return c.note;
  return c.note[state.lang] || c.note.es || c.note.en || "";
}

function renderClients() {
  const grid = $("#clientsGrid");
  if (!grid) return;

  const isEs = state.lang === "es";
  const filters = getClientFilterDefs();
  if (!filters.some((f) => f.id === state.clientsFilter)) {
    state.clientsFilter = "all";
  }

  let filterBar = $("#clientsFilterBar");
  if (!filterBar) {
    filterBar = document.createElement("div");
    filterBar.id = "clientsFilterBar";
    filterBar.className = "clients-filter-bar reveal is-in";
    filterBar.setAttribute("role", "tablist");
    grid.parentNode.insertBefore(filterBar, grid);
  }
  filterBar.setAttribute("aria-label", isEs ? "Filtrar clientes y universos" : "Filter clients and universes");

  const filtered = CLIENTS.filter((c) => matchesClientFilter(c, state.clientsFilter));
  const totalCount = CLIENTS.length;
  const visibleCount = filtered.length;
  const countText =
    state.clientsFilter === "all"
      ? `${String(totalCount).padStart(2, "0")}`
      : `${String(visibleCount).padStart(2, "0")} / ${String(totalCount).padStart(2, "0")}`;

  filterBar.innerHTML = `
    <div class="clients-filter-pills">
      ${filters
        .map((f) => {
          const count = CLIENTS.filter((c) => matchesClientFilter(c, f.id)).length;
          const active = f.id === state.clientsFilter;
          const countBadge = count > 0 ? `<span class="clients-pill-count">${String(count).padStart(2, "0")}</span>` : "";
          return `<button type="button" class="clients-filter-pill${active ? " is-active" : ""}" data-clients-filter="${f.id}" role="tab" aria-selected="${active}">${f.label}${countBadge}</button>`;
        })
        .join("")}
    </div>
    <span class="clients-filter-count meta-label muted">${countText}</span>
  `;

  $$(".clients-filter-pill", filterBar).forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextFilter = btn.dataset.clientsFilter;
      if (state.clientsFilter === nextFilter) return;
      state.clientsFilter = nextFilter;
      renderClients();
    });
  });

  const vigilLabel = (getDict().clients && (getDict().clients.filterVigil || getDict().clients.filterUniversoVigil)) || "Universo Vigil";

  if (!filtered.length) {
    grid.innerHTML = `<div class="clients-empty meta-label muted">${isEs ? "Sin marcas en esta categoría." : "No brands in this category yet."}</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((c) => {
      const isVigil = isUniversoVigil(c);
      const note = getClientNote(c);
      const sectorText =
        isVigil && typeof c.sector === "string"
          ? c.sector.replace(/^Universo Vigil\s*·\s*/i, "")
          : c.sector;
      return `
      <button type="button" class="client-cell" data-project-id="${c.projectId}">
        <div class="client-cell-top">
          <span class="client-cell-name">${c.name}</span>
          <span class="client-cell-right">
            ${c.isLivingCase ? `<span class="client-live-pill">${isEs ? "CASO VIVO" : "LIVE"}</span>` : ""}
            <span class="client-cell-arrow" aria-hidden="true">↗</span>
          </span>
        </div>
        ${isVigil ? `<span class="client-universe-tag">${vigilLabel}</span>` : ""}
        ${note ? `<p class="client-cell-note">${note}</p>` : ""}
        <div class="client-cell-meta">
          <span>${sectorText}</span>
          <span>${c.origin}</span>
        </div>
      </button>
    `;
    })
    .join("");

  $$(".client-cell", grid).forEach((cell) => {
    cell.addEventListener("click", () => openCaseModal(cell.dataset.projectId));
  });
}

// ==================== CASE STUDY MODAL (CHAPTERS + EDITORIAL MIXED GRID + VIDEOS) ====================
function escapeAttr(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function renderVideoCard(item, projectTitle, { isVertical = false, videoIdx = 0 } = {}) {
  const title = item.caption || projectTitle;
  const aspect = isVertical ? "9/16" : (item.aspect || "16/9");
  const expandLabel = state.lang === "es" ? "⤢ AMPLIAR" : "⤢ EXPAND";
  const ratioLabel = isVertical ? "9:16" : "16:9";
  const inner = item.poster
    ? `
      <button
        type="button"
        class="video-poster-btn"
        data-video-open="${videoIdx}"
        data-video-src="${escapeAttr(item.src)}"
        data-video-title="${escapeAttr(title)}"
        data-video-aspect="${aspect}"
        data-video-poster="${escapeAttr(item.poster || "")}"
        aria-label="${escapeAttr(title)} — ${state.lang === "es" ? "Reproducir en pantalla completa" : "Play fullscreen"}"
      >
        <img src="${escapeAttr(item.poster)}" alt="${escapeAttr(title)}" loading="lazy" />
        <span class="video-poster-scrim" aria-hidden="true"></span>
        <span class="video-play-circle" aria-hidden="true"></span>
        <span class="video-poster-badges">
          <span class="video-pill">${ratioLabel}</span>
          ${item.duration ? `<span class="video-pill">${escapeAttr(item.duration)}</span>` : ""}
        </span>
      </button>
    `
    : `
      <iframe
        src="${escapeAttr(item.src)}"
        title="${escapeAttr(title)}"
        allow="autoplay; fullscreen; picture-in-picture"
        allowfullscreen
        loading="lazy"
      ></iframe>
    `;

  return `
    <div class="case-video-block${isVertical ? "" : " media-span-2"}">
      <div class="case-video-head">
        ${item.caption ? `<div class="meta-label accent-violet-text">${escapeAttr(item.caption)}</div>` : "<span></span>"}
        <button
          type="button"
          class="case-video-expand meta-label"
          data-video-open="${videoIdx}"
          data-video-src="${escapeAttr(item.src)}"
          data-video-title="${escapeAttr(title)}"
          data-video-aspect="${aspect}"
        >${expandLabel}</button>
      </div>
      <div class="case-video-wrap${isVertical ? " is-vertical" : ""}">
        ${inner}
      </div>
    </div>
  `;
}

function renderDefaultMediaGrid(mediaItems, projectTitle) {
  const blocks = [];
  let i = 0;
  let imgCounter = 0;
  let videoCounter = 0;

  while (i < mediaItems.length) {
    const item = mediaItems[i];
    if (item.type === "video" && item.aspect === "9/16") {
      // Group consecutive 9:16 vertical videos into a balanced reel row (zero black sidebars)
      const group = [];
      while (i < mediaItems.length && mediaItems[i].type === "video" && mediaItems[i].aspect === "9/16") {
        group.push({ item: mediaItems[i], videoIdx: videoCounter++ });
        i++;
      }
      const colsClass = `cols-${Math.min(group.length, 3)}`;
      blocks.push(`
        <div class="video-reel-row ${colsClass} media-span-2">
          ${group.map((g) => renderVideoCard(g.item, projectTitle, { isVertical: true, videoIdx: g.videoIdx })).join("")}
        </div>
      `);
      continue;
    }

    if (item.type === "video") {
      blocks.push(renderVideoCard(item, projectTitle, { isVertical: false, videoIdx: videoCounter++ }));
      i++;
      continue;
    }

    // Editorial rhythm: first image and every 3rd image spans full width; pairs sit side-by-side
    const isWide = imgCounter === 0 || imgCounter % 3 === 0 || mediaItems.length === 1;
    blocks.push(`<img class="${isWide ? "media-span-2" : ""}" src="${item.src}" alt="${item.caption || `${projectTitle} — ${imgCounter + 1}`}" loading="${imgCounter < 2 ? "eager" : "lazy"}" />`);
    imgCounter++;
    i++;
  }

  return `<div class="editorial-media-grid">${blocks.join("")}</div>`;
}

function renderMediaGrid(mediaItems, projectTitle, layout) {
  if (layout === "bottles-3") {
    const bottles = mediaItems.filter((item) => item.slot === "bottle");
    const wides = mediaItems.filter((item) => item.slot === "wide");
    const details = mediaItems.filter((item) => item.slot === "detail");
    const others = mediaItems.filter((item) => !["bottle", "wide", "detail"].includes(item.slot));
    const parts = [];

    if (bottles.length) {
      parts.push(`
        <div class="bottle-showcase-grid">
          ${bottles
            .map(
              (item, i) => `
              <figure class="bottle-card">
                <div class="bottle-media">
                  <img class="bottle-img" src="${item.src}" alt="${item.caption || `${projectTitle} — ${i + 1}`}" loading="${i < 3 ? "eager" : "lazy"}" />
                </div>
                ${item.caption ? `<figcaption class="bottle-caption meta-label">${item.caption}</figcaption>` : ""}
              </figure>
            `
            )
            .join("")}
        </div>
      `);
    }

    if (wides.length) {
      wides.forEach((item, i) => {
        parts.push(`
          <figure class="editorial-wide-frame">
            <img src="${item.src}" alt="${item.caption || `${projectTitle} — wide ${i + 1}`}" loading="lazy" />
            ${item.caption ? `<figcaption class="editorial-frame-caption meta-label">${item.caption}</figcaption>` : ""}
          </figure>
        `);
      });
    }

    if (details.length) {
      parts.push(`
        <div class="editorial-detail-pair">
          ${details
            .map(
              (item, i) => `
              <figure class="editorial-detail-card">
                <div class="editorial-detail-media">
                  <img src="${item.src}" alt="${item.caption || `${projectTitle} — detail ${i + 1}`}" loading="lazy" />
                </div>
                ${item.caption ? `<figcaption class="editorial-frame-caption meta-label">${item.caption}</figcaption>` : ""}
              </figure>
            `
            )
            .join("")}
        </div>
      `);
    }

    if (others.length) {
      parts.push(renderDefaultMediaGrid(others, projectTitle));
    }

    return `<div class="bottles-showcase">${parts.join("")}</div>`;
  }

  return renderDefaultMediaGrid(mediaItems, projectTitle);
}

function openCaseModal(projectId) {
  state.activeProjectId = projectId;
  const proj = PROJECTS.find((p) => p.id === projectId);
  if (proj) {
    trackEvent("open_case", {
      project_id: proj.id,
      project_title: proj.title,
      is_living_case: Boolean(proj.livingCaseUrl),
      category: proj.category || "",
      language: state.lang,
      mode: state.unfiltered ? "unfiltered" : "editorial"
    });
  }
  renderModalContent(projectId);
  const modal = $("#caseModal");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  $("#caseBody").scrollTop = 0;
}

function closeCaseModal() {
  if (theaterState.open) closeVideoTheater();
  state.activeProjectId = null;
  const modal = $("#caseModal");
  modal.classList.remove("is-open", "is-living-case");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  const caseBody = $("#caseBody");
  caseBody.innerHTML = "";
  delete caseBody.dataset.projectId;
  delete caseBody.dataset.lang;
}

function ensureCaseUnfilteredToggle() {
  const closeBtn = $("#caseClose");
  if (!closeBtn || $("#caseUnfilteredToggle")) {
    updateUnfilteredLabel();
    return;
  }
  const topbar = closeBtn.parentNode;
  if (!topbar) return;
  let actions = $(".case-topbar-actions", topbar);
  if (!actions) {
    actions = document.createElement("div");
    actions.className = "case-topbar-actions";
    topbar.insertBefore(actions, closeBtn);
    actions.appendChild(closeBtn);
  }
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "caseUnfilteredToggle";
  btn.className = "case-unfiltered-toggle meta-label";
  btn.setAttribute("aria-pressed", String(state.unfiltered));
  btn.innerHTML = `<span class="toggle-dot" aria-hidden="true"></span><span class="toggle-text"></span>`;
  btn.addEventListener("click", () => setUnfiltered(!state.unfiltered));
  actions.insertBefore(btn, closeBtn);
  updateUnfilteredLabel();
}

function buildLivingCaseUrl(p, next) {
  const mode = state.unfiltered ? "unfiltered" : "normal";
  return `${p.livingCaseUrl}?lang=${state.lang}&mode=${mode}&next=${encodeURIComponent(next.title)}&v=20261229e`;
}

function syncLivingCase(p, next) {
  const mode = state.unfiltered ? "unfiltered" : "normal";
  const frame = $("#livingCaseFrame");
  if (frame && frame.dataset.projectId === p.id) {
    if (frame.dataset.lang !== state.lang) {
      if (frame.contentWindow) {
        frame.contentWindow.postMessage(
          { type: "gg-case:sync", unfiltered: state.unfiltered, lang: state.lang },
          "*"
        );
      }
      frame.dataset.lang = state.lang;
      frame.dataset.mode = mode;
      frame.src = buildLivingCaseUrl(p, next);
      return;
    }
    frame.dataset.mode = mode;
    if (frame.contentWindow) {
      frame.contentWindow.postMessage(
        { type: "gg-case:sync", unfiltered: state.unfiltered, lang: state.lang },
        "*"
      );
    }
    return;
  }

  const caseBody = $("#caseBody");
  delete caseBody.dataset.projectId;
  delete caseBody.dataset.lang;
  const url = buildLivingCaseUrl(p, next);
  caseBody.innerHTML = `<iframe class="living-case-frame" id="livingCaseFrame" src="${url}" title="${p.title}" data-project-id="${p.id}" data-lang="${state.lang}" data-mode="${mode}" allow="fullscreen"></iframe>`;
}

function renderModalContent(projectId, { preserveScroll = false } = {}) {
  const idx = PROJECTS.findIndex((p) => p.id === projectId);
  const p = PROJECTS[idx];
  if (!p) return;

  ensureCaseUnfilteredToggle();

  const modal = $("#caseModal");
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const m = getDict().modal;

  if (p.livingCaseUrl) {
    modal.classList.add("is-living-case");
    syncLivingCase(p, next);
    return;
  }

  modal.classList.remove("is-living-case");
  $("#modalIndex").textContent = `${p.index} / ${p.client} · ${getMediaSummary(p)}`;

  const deliverablesLabel =
    m.deliverables || (state.lang === "es" ? "ENTREGABLES" : "DELIVERABLES");

  const caseBody = $("#caseBody");
  if (
    preserveScroll &&
    caseBody.dataset.projectId === p.id &&
    caseBody.dataset.lang === state.lang &&
    $(".case-tagline", caseBody)
  ) {
    const taglineEl = $(".case-tagline", caseBody);
    if (taglineEl) taglineEl.textContent = getProjectTagline(p);
    const descEl = $(".case-desc", caseBody);
    if (descEl) descEl.textContent = getProjectDescription(p);
    const metaLabels = $$(".case-meta-item .meta-label", caseBody);
    const expectedLabels = [m.role, m.client, m.location, m.year];
    metaLabels.forEach((el, i) => {
      if (expectedLabels[i]) el.textContent = expectedLabels[i];
    });
    const creditsLabel = $(".case-credits-label", caseBody);
    if (creditsLabel) creditsLabel.textContent = m.credits;
    const delivLabelEl = $(".case-deliverables-label", caseBody);
    if (delivLabelEl) delivLabelEl.textContent = deliverablesLabel;
    const nextSpan = $("#nextProjectBtn span", caseBody);
    if (nextSpan) nextSpan.textContent = `${m.nextProject} ${next.title}`;
    return;
  }

  const prevScrollTop = preserveScroll ? caseBody.scrollTop : 0;

  let deliverablesHtml = "";
  if (p.deliverables && p.deliverables.length) {
    deliverablesHtml = `
      <section class="case-deliverables" aria-label="${deliverablesLabel}">
        <div class="case-deliverables-head">
          <span class="meta-label muted case-deliverables-label">${deliverablesLabel}</span>
          <span class="meta-label accent-violet-text">${String(p.deliverables.length).padStart(2, "0")}</span>
        </div>
        <ol class="deliverables-grid">
          ${p.deliverables
            .map((d, i) => {
              const text = typeof d === "string" ? d : d[state.lang] || d.es || d.en || "";
              return `
                <li class="deliverable-item">
                  <span class="deliverable-num">${String(i + 1).padStart(2, "0")}</span>
                  <span class="deliverable-text">${text}</span>
                </li>
              `;
            })
            .join("")}
        </ol>
      </section>
    `;
  }

  let gallerySectionHtml = "";
  if (p.chapters && p.chapters.length) {
    const chapterNav = `
      <div class="case-chapter-nav">
        ${p.chapters
          .map(
            (ch, cIdx) =>
              `<button type="button" class="chapter-pill ${cIdx === 0 ? "is-active" : ""}" data-chapter-target="ch-${ch.id}">${ch.num} · ${ch.title[state.lang]}</button>`
          )
          .join("")}
      </div>
    `;
    const chaptersHtml = p.chapters
      .map(
        (ch) => `
        <section class="case-chapter" id="ch-${ch.id}">
          <div class="chapter-header">
            <div>
              <span class="meta-label accent-violet-text">${state.lang === "es" ? "CAPÍTULO" : "CHAPTER"} ${ch.num}</span>
              <h3 class="chapter-title">${ch.title[state.lang]}</h3>
            </div>
            <p class="chapter-desc">${ch.desc[state.lang]}</p>
          </div>
          ${renderMediaGrid(ch.media, `${p.title} — ${ch.title[state.lang]}`, ch.layout)}
        </section>
      `
      )
      .join("");
    gallerySectionHtml = chapterNav + chaptersHtml;
  } else {
    gallerySectionHtml = renderMediaGrid(p.media || [], p.title, p.galleryLayout);
  }

  caseBody.innerHTML = `
    <h2 class="case-hero-title">${p.title}</h2>
    <p class="case-tagline">${getProjectTagline(p)}</p>

    <div class="case-meta-grid">
      <div class="case-meta-item">
        <span class="meta-label muted">${m.role}</span>
        <span class="case-meta-val accent-violet-text">${p.role[state.lang]}</span>
      </div>
      <div class="case-meta-item">
        <span class="meta-label muted">${m.client}</span>
        <span class="case-meta-val">${p.client}</span>
      </div>
      <div class="case-meta-item">
        <span class="meta-label muted">${m.location}</span>
        <span class="case-meta-val">${p.location}</span>
      </div>
      <div class="case-meta-item">
        <span class="meta-label muted">${m.year}</span>
        <span class="case-meta-val">${p.year}</span>
      </div>
    </div>

    <div class="case-desc-credits">
      <div>
        <p class="case-desc">${getProjectDescription(p)}</p>
        ${p.directorsNote ? `<div class="director-note">${p.directorsNote[state.lang]}</div>` : ""}
      </div>
      <div>
        <div class="meta-label muted case-credits-label" style="margin-bottom: 14px;">${m.credits}</div>
        <div class="credits-list">
          ${p.credits
            .map(
              (c) => `
              <div class="credit-line">
                <span class="muted">${c.role}</span>
                <span>${c.name}</span>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    </div>

    ${deliverablesHtml}

    <div class="case-gallery">
      ${gallerySectionHtml}
    </div>

    <div class="case-next">
      <button class="btn-primary" id="nextProjectBtn" type="button">
        <span>${m.nextProject} ${next.title}</span>
      </button>
    </div>
  `;

  caseBody.dataset.projectId = p.id;
  caseBody.dataset.lang = state.lang;

  $$(".chapter-pill", caseBody).forEach((pill) => {
    pill.addEventListener("click", () => {
      $$(".chapter-pill", caseBody).forEach((b) => b.classList.remove("is-active"));
      pill.classList.add("is-active");
      const target = document.getElementById(pill.dataset.chapterTarget);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  $("#nextProjectBtn").addEventListener("click", () => {
    openCaseModal(next.id);
  });

  // Bind Lightbox on all gallery images inside the case study
  const galleryImgs = $$(
    ".editorial-media-grid img, .bottle-showcase-grid img, .editorial-wide-frame img, .editorial-detail-pair img",
    caseBody
  );
  const galleryUrls = galleryImgs.map((img) => img.src);
  galleryImgs.forEach((img, i) => {
    img.addEventListener("click", () => openLightbox(galleryUrls, i));
  });

  // Bind Full-Screen Cinema Theater on all video posters & expand buttons (deduped by src across chapters)
  const videoTriggers = $$("[data-video-open]", caseBody);
  const orderedVideos = [];
  const videoPosBySrc = new Map();
  videoTriggers.forEach((el) => {
    const vSrc = el.dataset.videoSrc;
    if (!videoPosBySrc.has(vSrc)) {
      videoPosBySrc.set(vSrc, orderedVideos.length);
      orderedVideos.push({
        src: vSrc,
        title: el.dataset.videoTitle,
        aspect: el.dataset.videoAspect || "16/9",
        poster: el.dataset.videoPoster || ""
      });
    }
  });
  videoTriggers.forEach((el) => {
    el.addEventListener("click", () => {
      const pos = videoPosBySrc.get(el.dataset.videoSrc) || 0;
      openVideoTheater(orderedVideos, pos);
    });
  });

  if (preserveScroll) {
    caseBody.scrollTop = prevScrollTop;
  }

  // Sync case reading progress bar
  const readBar = $("#caseReadProgress");
  if (readBar) {
    if (preserveScroll) {
      const max = caseBody.scrollHeight - caseBody.clientHeight;
      const pct = max > 0 ? Math.min(100, (caseBody.scrollTop / max) * 100) : 0;
      readBar.style.width = `${pct.toFixed(2)}%`;
    } else {
      readBar.style.width = "0%";
    }
  }
}

// ==================== FULL-SCREEN LIGHTBOX ====================
const lightboxState = { images: [], index: 0, open: false };

function openLightbox(images, index) {
  lightboxState.images = images;
  lightboxState.index = index;
  lightboxState.open = true;
  updateLightboxView();
  const lb = $("#lightbox");
  lb.classList.add("is-open");
  lb.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightboxState.open = false;
  const lb = $("#lightbox");
  lb.classList.remove("is-open");
  lb.setAttribute("aria-hidden", "true");
}

function stepLightbox(dir) {
  if (!lightboxState.images.length) return;
  lightboxState.index = (lightboxState.index + dir + lightboxState.images.length) % lightboxState.images.length;
  updateLightboxView();
}

function updateLightboxView() {
  const img = $("#lightboxImg");
  const counter = $("#lightboxCounter");
  img.src = lightboxState.images[lightboxState.index];
  counter.textContent = `${String(lightboxState.index + 1).padStart(2, "0")} / ${String(lightboxState.images.length).padStart(2, "0")}`;
}

// ==================== FULL-SCREEN VIDEO THEATER ====================
const theaterState = { videos: [], index: 0, open: false };

function openVideoTheater(videos, index = 0) {
  if (!videos || !videos.length) return;
  theaterState.videos = videos;
  theaterState.index = index;
  theaterState.open = true;
  updateVideoTheaterView();
  const el = $("#videoTheater");
  el.classList.add("is-open");
  el.setAttribute("aria-hidden", "false");
  const hasMultiple = videos.length > 1;
  $("#theaterPrev").style.display = hasMultiple ? "" : "none";
  $("#theaterNext").style.display = hasMultiple ? "" : "none";
  updateTheaterFsLabel();
}

function closeVideoTheater() {
  theaterState.open = false;
  if (document.fullscreenElement === $("#videoTheater") && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  const el = $("#videoTheater");
  el.classList.remove("is-open");
  el.setAttribute("aria-hidden", "true");
  const iframe = $("#theaterIframe");
  if (iframe) {
    iframe.src = "";
    iframe.hidden = false;
  }
  const vid = $("#theaterVideo");
  if (vid) {
    vid.pause();
    vid.removeAttribute("src");
    vid.load();
    vid.hidden = true;
  }
}

function stepVideoTheater(dir) {
  if (!theaterState.videos.length) return;
  theaterState.index = (theaterState.index + dir + theaterState.videos.length) % theaterState.videos.length;
  updateVideoTheaterView();
}

function updateVideoTheaterView() {
  const v = theaterState.videos[theaterState.index];
  if (!v) return;
  const frame = $("#videoTheaterFrame");
  const iframe = $("#theaterIframe");
  const vid = $("#theaterVideo");
  const isVert = v.aspect === "9/16";
  const isMp4 = /\.mp4(\?|$)/i.test(v.src || "");
  frame.classList.toggle("is-9-16", isVert);
  frame.classList.toggle("is-16-9", !isVert);
  frame.style.backgroundImage = v.poster ? `url("${v.poster}")` : "";
  frame.style.backgroundSize = "cover";
  frame.style.backgroundPosition = "center";
  if (isMp4 && vid) {
    iframe.src = "";
    iframe.hidden = true;
    vid.hidden = false;
    vid.poster = v.poster || "";
    vid.src = v.src;
    vid.play().catch(() => {});
  } else {
    if (vid) {
      vid.pause();
      vid.removeAttribute("src");
      vid.load();
      vid.hidden = true;
    }
    iframe.hidden = false;
    iframe.title = v.title || "Video";
    iframe.src = v.src;
  }
  trackEvent("play_video", {
    video_title: v.title || "",
    video_aspect: isVert ? "9:16" : "16:9",
    project_id: state.activeProjectId || "",
    language: state.lang
  });
  $("#theaterCounter").textContent = `${String(theaterState.index + 1).padStart(2, "0")} / ${String(theaterState.videos.length).padStart(2, "0")}`;
  $("#theaterTitle").textContent = v.title || "";
  $("#theaterClose").textContent = state.lang === "es" ? "CERRAR [ESC]" : "CLOSE [ESC]";
}

function updateTheaterFsLabel() {
  const btn = $("#theaterNativeFs");
  if (!btn) return;
  const active = document.fullscreenElement === $("#videoTheater");
  btn.textContent = active
    ? (state.lang === "es" ? "⤡ SALIR" : "⤡ EXIT")
    : (state.lang === "es" ? "⤢ FULLSCREEN" : "⤢ FULLSCREEN");
}

function toggleTheaterFullscreen() {
  const el = $("#videoTheater");
  if (!el) return;
  if (document.fullscreenElement === el) {
    document.exitFullscreen?.().catch(() => {});
  } else {
    el.requestFullscreen?.().catch(() => {});
  }
}

// ==================== MAGNETIC BUTTONS ====================
function initMagneticButtons() {
  if (window.matchMedia("(hover: none)").matches) return;
  $$(".btn-primary, .btn-ghost, .replay-btn").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.16;
      const y = (e.clientY - r.top - r.height / 2) * 0.22;
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

// ==================== $10K CINEMA PRELOADER (BARCO 1 + SERIF COUNTER) ====================
function initPreloader() {
  const preloader = $("#sitePreloader");
  const countEl = $("#preloaderCount");
  const fillEl = $("#preloaderEdgeFill");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!preloader || reduced) {
    if (preloader) preloader.remove();
    document.body.classList.add("is-ready");
    return;
  }

  const TOTAL = 1100; // ms crisp, restrained editorial preloader
  const start = performance.now();

  function tick(now) {
    const p = Math.min((now - start) / TOTAL, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.round(eased * 100);
    if (countEl) countEl.textContent = String(val).padStart(2, "0");
    if (fillEl) fillEl.style.width = `${(eased * 100).toFixed(1)}%`;

    if (p < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => {
        preloader.classList.add("is-done");
        document.body.classList.add("is-ready");
        if (heroReel) heroReel.restart();
        setTimeout(() => preloader.remove(), 1100);
      }, 180);
    }
  }

  requestAnimationFrame(tick);
}

// ==================== CUSTOM CURSOR ====================
const cursorEl = $("#customCursor");
const cursorLabel = $("#cursorLabel");

function initCursor() {
  if (window.matchMedia("(hover: none)").matches) return;

  window.addEventListener("mousemove", (e) => {
    cursorEl.style.left = `${e.clientX}px`;
    cursorEl.style.top = `${e.clientY}px`;
  });

  bindCursorTargets();
}

function bindCursorTargets() {
  if (window.matchMedia("(hover: none)").matches) return;
  $$("[data-cursor]").forEach((el) => {
    if (el.dataset.cursorBound) return;
    el.dataset.cursorBound = "1";
    el.addEventListener("mouseenter", () => {
      cursorLabel.textContent = el.dataset.cursor;
      cursorEl.classList.add("is-expanded");
    });
    el.addEventListener("mouseleave", () => {
      cursorEl.classList.remove("is-expanded");
    });
  });
}

// ==================== SCROLL REVEAL, READING PROGRESS & PARALLAX ====================
function initScrollEffects() {
  const header = $("#siteHeader");
  const progressBar = $("#scrollProgress");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let rafPending = false;
  const onScroll = () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 40);

      if (progressBar) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }

      // Subtle editorial parallax inside project images (desktop only)
      if (!reduced && window.innerWidth > 900) {
        const vh = window.innerHeight;
        $$(".editorial-media img").forEach((img) => {
          const rect = img.parentElement.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > vh) return;
          const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
          const shift = Math.max(-22, Math.min(22, centerOffset * 28));
          img.style.transform = `scale(1.09) translateY(${shift.toFixed(1)}px)`;
        });
      }
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  $$(".reveal").forEach((el) => io.observe(el));

  // Case study internal scroll reading progress
  const caseBody = $("#caseBody");
  const caseBar = $("#caseReadProgress");
  if (caseBody && caseBar) {
    caseBody.addEventListener(
      "scroll",
      () => {
        const max = caseBody.scrollHeight - caseBody.clientHeight;
        const pct = max > 0 ? Math.min(100, (caseBody.scrollTop / max) * 100) : 0;
        caseBar.style.width = `${pct.toFixed(2)}%`;
      },
      { passive: true }
    );
  }
}

// ==================== CLEAN EDITORIAL MODE CURTAIN TRANSITION ====================
let isBurning = false;

function runBurnTransition(enteringUnfiltered, onMidpoint) {
  const curtain = $("#modeCurtain");
  const titleEl = $("#modeCurtainTitle");
  const subEl = $("#modeCurtainSub");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!curtain || reduced) {
    onMidpoint();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  isBurning = true;
  if (titleEl && subEl) {
    titleEl.textContent = enteringUnfiltered
      ? state.lang === "es" ? "Quemen los barcos." : "Burn the boats."
      : "Sprezzatura & espeso.";
    subEl.textContent = enteringUnfiltered
      ? "GIAN GALLERANI · SIN FILTRO"
      : "GIANLUCA GALLERANI · EDITORIAL";
  }

  curtain.style.transition = "none";
  curtain.classList.remove("is-in", "is-out");
  curtain.offsetHeight; // force reflow
  curtain.style.transition = "";

  // Slide in cleanly
  curtain.classList.add("is-in");

  // Swap theme & jump silently to top behind curtain
  setTimeout(() => {
    window.scrollTo(0, 0);
    onMidpoint();
  }, 680);

  // Slide curtain cleanly out upward
  setTimeout(() => {
    curtain.classList.remove("is-in");
    curtain.classList.add("is-out");
  }, 1020);

  setTimeout(() => {
    curtain.style.transition = "none";
    curtain.classList.remove("is-out");
    isBurning = false;
  }, 1720);
}

// ==================== INIT ====================
function init() {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname);
  }
  window.scrollTo(0, 0);
  window.addEventListener("load", () => window.scrollTo(0, 0));

  initPreloader();

  const reelCanvas = $("#heroReelCanvas");
  const reelSection = $("#heroReel");
  const siteHeader = $("#siteHeader");
  if (reelCanvas) {
    heroReel = createHeroReel({
      canvas: reelCanvas,
      stagesEl: $("#heroReelStages"),
      playBtn: $("#reelPlayBtn"),
      restartBtn: $("#reelRestartBtn"),
      camBtn: $("#reelCamBtn"),
      hudEl: $("#heroReelHud"),
      headerOffsetPx: 84,
      bottomReservePx: 66,
      initialMode: state.unfiltered ? "unfiltered" : "normal",
      initialLang: state.lang,
      onLightChange: (isLight) => {
        if (siteHeader) siteHeader.classList.toggle("on-light-reel", isLight);
      }
    });

    if (reelSection && "IntersectionObserver" in window) {
      const reelObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            heroReel.setVisible(entry.isIntersecting);
            if (!entry.isIntersecting && siteHeader) {
              siteHeader.classList.remove("on-light-reel");
            }
          });
        },
        { threshold: 0.05 }
      );
      reelObserver.observe(reelSection);
    }
  }

  renderFocalDots();
  applyLanguage("es");
  startFocalRotation();
  initCursor();
  initMagneticButtons();
  initScrollEffects();

  $("#heroFocalFrame").addEventListener("click", () => {
    const activeFocal = FOCAL_PROJECTS[state.focalIndex];
    if (activeFocal) openCaseModal(activeFocal.id);
  });

  $$(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  $("#unfilteredToggle").addEventListener("click", () => setUnfiltered(!state.unfiltered));
  const replayBtn = $("#replayUnfilteredBtn");
  if (replayBtn) replayBtn.addEventListener("click", () => setUnfiltered(!state.unfiltered, { withBurn: true }));

  $$("#archiveFilters .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.filter = pill.dataset.filter;
      state.archiveExpanded = false;
      $$("#archiveFilters .filter-pill").forEach((p) => p.classList.toggle("is-active", p === pill));
      renderArchive();
    });
  });

  const archiveMoreBtn = $("#archiveMoreBtn");
  if (archiveMoreBtn) {
    archiveMoreBtn.addEventListener("click", () => {
      state.archiveExpanded = !state.archiveExpanded;
      renderArchive();
    });
  }

  const menuBtn = $("#mobileMenuBtn");
  const drawer = $("#mobileDrawer");
  menuBtn.addEventListener("click", () => {
    const open = drawer.hasAttribute("hidden");
    drawer.toggleAttribute("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("a", drawer).forEach((a) =>
    a.addEventListener("click", () => {
      drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    })
  );

  $("#caseClose").addEventListener("click", closeCaseModal);
  $("#caseBackdrop").addEventListener("click", closeCaseModal);
  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => stepLightbox(-1));
  $("#lightboxNext").addEventListener("click", () => stepLightbox(1));
  $("#lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox" || e.target.classList.contains("lightbox-stage")) closeLightbox();
  });

  $("#theaterClose").addEventListener("click", closeVideoTheater);
  $("#theaterPrev").addEventListener("click", () => stepVideoTheater(-1));
  $("#theaterNext").addEventListener("click", () => stepVideoTheater(1));
  $("#theaterNativeFs").addEventListener("click", toggleTheaterFullscreen);
  $("#videoTheater").addEventListener("click", (e) => {
    if (e.target.id === "videoTheater" || e.target.id === "videoTheaterStage") closeVideoTheater();
  });
  document.addEventListener("fullscreenchange", updateTheaterFsLabel);

  window.addEventListener("keydown", (e) => {
    if (theaterState.open) {
      if (e.key === "Escape") closeVideoTheater();
      else if (e.key === "ArrowRight") stepVideoTheater(1);
      else if (e.key === "ArrowLeft") stepVideoTheater(-1);
      return;
    }
    if (lightboxState.open) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") stepLightbox(1);
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      return;
    }
    if (e.key === "Escape" && state.activeProjectId) closeCaseModal();
  });

  window.addEventListener("message", (e) => {
    const data = e.data;
    if (!data || typeof data.type !== "string") return;
    if (data.type === "gg-case:close") {
      closeCaseModal();
    } else if (data.type === "gg-case:next") {
      const idx = PROJECTS.findIndex((p) => p.id === state.activeProjectId);
      const next = PROJECTS[(idx >= 0 ? idx + 1 : 0) % PROJECTS.length];
      if (next) openCaseModal(next.id);
    } else if (data.type === "gg-case:contact") {
      closeCaseModal();
      const contact = $("#contacto");
      if (contact) contact.scrollIntoView({ behavior: "smooth" });
    } else if (data.type === "gg-case:toggle-unfiltered") {
      setUnfiltered(Boolean(data.unfiltered), { fromChild: true });
    }
  });

  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cName").value.trim();
    const email = $("#cEmail").value.trim();
    const msg = $("#cMsg").value.trim();
    const feedback = $("#formFeedback");
    feedback.textContent = getDict().contact.formSent;
    feedback.hidden = false;

    const text = encodeURIComponent(
      `Hola Gianluca, soy ${name} (${email}). Te escribo desde tu web:\n\n${msg}`
    );
    trackEvent("contact_submit", { channel: "whatsapp", language: state.lang });
    window.open(`https://wa.me/5492616051755?text=${text}`, "_blank", "noopener");
  });

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    let channel = "";
    if (href.includes("wa.me/")) channel = "whatsapp";
    else if (href.startsWith("mailto:")) channel = "email";
    else if (href.includes("instagram.com/")) channel = "instagram";
    else if (href.includes("behance.net/")) channel = "behance";
    if (channel) trackEvent("contact_click", { channel, language: state.lang });
  });
}

init();
