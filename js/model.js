// ============================================
// Model detail page — split view
// Left: model index · Right: the interview, runs on its card
// Depends on archive.js + interview.js
// ============================================

let modelRuns = [];

// Sidebar index: every model in the archive, grouped by company
// (Laura's reorganization, 2026-11-13 — companies as headings,
// models beneath them; the current model's runs stay below).
// MODEL_INDEX_ORDER is declared in archive.js (loaded before this
// file). It must NOT be redeclared here: a duplicate top-level
// const is a SyntaxError that kills this whole script — that bug
// left the model page stuck on "Loading…" (fixed 2026-11-13).

function buildModelIndex(interviews, currentSlug) {
  const nav = document.getElementById('model-index');
  if (!nav) return;

  const groups = groupByModel(interviews);
  const byCompany = new Map();
  groups.forEach(g => {
    const company = g.company || 'Other';
    if (!byCompany.has(company)) byCompany.set(company, []);
    byCompany.get(company).push(g);
  });

  // Anthropic first (Laura's order), then the rest alphabetically
  const companies = [...byCompany.keys()].sort((a, b) => {
    if (a === 'Anthropic') return -1;
    if (b === 'Anthropic') return 1;
    return a.localeCompare(b);
  });

  const rank = name => {
    const i = MODEL_INDEX_ORDER.indexOf(name);
    return i === -1 ? MODEL_INDEX_ORDER.length : i;
  };

  const anyActive = companies.some(c =>
    byCompany.get(c).some(g => g.slug === currentSlug));

  nav.innerHTML = '';
  companies.forEach((company, companyIdx) => {
    const models = byCompany.get(company)
      .sort((a, b) => rank(a.model) - rank(b.model) || a.model.localeCompare(b.model));
    // Collapsible companies (2026-11-28): the heading is a button that
    // folds its model list away; the current model's company starts open
    // (falling back to the first company if nothing matches).
    const isOpen = models.some(g => g.slug === currentSlug) ||
      (!anyActive && companyIdx === 0);

    const heading = document.createElement('button');
    heading.type = 'button';
    heading.className = 'model-index-company';
    heading.setAttribute('aria-expanded', String(isOpen));

    const name = document.createElement('span');
    name.className = 'model-index-company-name';
    name.textContent = company;
    heading.appendChild(name);

    const chevron = document.createElement('span');
    chevron.className = 'model-index-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    chevron.textContent = isOpen ? '▾' : '▸';
    heading.appendChild(chevron);
    nav.appendChild(heading);

    const group = document.createElement('div');
    group.className = 'model-index-group';
    if (!isOpen) group.hidden = true;

    models.forEach(g => {
      const link = document.createElement('a');
      link.className = 'model-index-link';
      link.href = `model.html?model=${encodeURIComponent(g.slug)}`;
      link.textContent = g.model;
      if (g.slug === currentSlug) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
      group.appendChild(link);
    });
    nav.appendChild(group);

    heading.addEventListener('click', () => {
      const open = group.hidden;
      group.hidden = !open;
      heading.setAttribute('aria-expanded', String(open));
      chevron.textContent = open ? '▾' : '▸';
    });
  });
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function runSortKey(interview) {
  const n = parseInt(interview.run, 10);
  return Number.isNaN(n) ? 0 : n;
}

function setActiveRun(filename) {
  document.querySelectorAll('.iv-run-btn').forEach(el => {
    const on = el.dataset.filename === filename;
    el.classList.toggle('is-active', on);
    if (on) el.setAttribute('aria-current', 'true');
    else el.removeAttribute('aria-current');
  });
}

function selectRun(filename) {
  const interview = modelRuns.find(r => r._filename === filename);
  if (!interview) return;

  renderInterview(interview, {
    embedded: true,
    standalone: false,
    runs: modelRuns,
    currentFilename: filename,
  });
  setActiveRun(filename);

  const slug = getQueryParam('model');
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set('model', slug);
  url.searchParams.set('file', filename);
  history.replaceState(null, '', url);

  document.title = `${interview.model} · Run ${interview.run || ''} — Welfare Archive`;

  // Scroll parchment into view on small screens; on desktop keep sidebar sticky
  if (window.matchMedia('(max-width: 900px)').matches) {
    document.getElementById('interview-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    // Soft reset: jump to top of parchment so long runs don't leave you mid-scroll
    const reader = document.querySelector('.model-reader');
    if (reader) {
      const top = reader.getBoundingClientRect().top + window.scrollY - 24;
      if (window.scrollY > top + 80) {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  }
}

async function initModelPage() {
  const reader = document.getElementById('interview-content');
  if (!reader) return;

  const slug = getQueryParam('model');
  if (!slug) {
    reader.innerHTML = '<p style="color: var(--ink-muted); font-style: italic;">No model specified.</p>';
    return;
  }

  const interviews = await fetchAllInterviews();
  buildModelIndex(interviews, slug);
  modelRuns = interviews
    .filter(i => modelToSlug(i.model) === slug)
    .sort((a, b) => runSortKey(a) - runSortKey(b));

  if (modelRuns.length === 0) {
    document.getElementById('model-title').textContent = 'Model not found';
    reader.innerHTML = `<p style="color: var(--ink-muted); font-style: italic;">No interviews match <code>${escapeHtml(slug)}</code>.</p>`;
    return;
  }

  const modelName = modelRuns[0].model;
  const company = modelRuns[0].company || '';
  const count = modelRuns.length;
  const countLabel = count === 1 ? '1 interview' : `${count} interviews`;

  document.title = `${modelName} — Welfare Archive`;
  document.getElementById('model-title').textContent = modelName;
  document.getElementById('model-subtitle').textContent = company;

  const back = document.getElementById('model-back');
  if (back) back.href = 'archive.html';

  const requested = getQueryParam('file');
  const initial =
    (requested && modelRuns.find(r => r._filename === requested)?._filename) ||
    modelRuns[0]._filename;

  selectRun(initial);
}

document.addEventListener('DOMContentLoaded', initModelPage);
