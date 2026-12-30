import {
  PROFILE,
  PUBLICATIONS,
  BOOKS_AND_CHAPTERS,
  EDUCATION,
  TEACHING_AND_CAREER,
  HUMAN_RESOURCES,
  GRANTS,
  MANAGEMENT,
  SOFTWARE_TOOLS,
  AWARDS,
  CONFERENCES
} from './data.js';
import { initHero3D } from './hero3d.js';
import { renderLast5YearsChart, renderQuartileChart } from './charts.js';
import { UI_STRINGS, ROLE_LABELS_EN, RESEARCH_LINES_EN, EN_SECTIONS } from './i18n.js';

let currentLang = localStorage.getItem('cv_lang') === 'en' ? 'en' : 'es';
let activeHighlightTab = 'cited';
let activePubTab = 'articles';
let showAllConferences = false;

function isEn() {
  return currentLang === 'en';
}

function qBadge(q) {
  const label = q === 'NA' ? (isEn() ? 'Unranked' : 'S/C') : q;
  const cls = q === 'NA' ? 'q-sc' : `q-${q.toLowerCase()}`;
  return `<span class="q-badge ${cls}">${label}</span>`;
}

function roleLabel(pub) {
  return isEn() ? (ROLE_LABELS_EN[pub.roleKey] || pub.role) : pub.role;
}

function doiHref(doi) {
  return `https://doi.org/${doi.replace(/^https?:\/\/doi\.org\//i, '').trim()}`;
}

function applyStaticTranslations() {
  const dict = UI_STRINGS[currentLang];
  document.documentElement.lang = currentLang;
  document.title = dict['page.title'];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

function renderKPIs() {
  const m = PROFILE.metrics;
  const grid = document.getElementById('kpi-grid');
  const kpis = isEn()
    ? EN_SECTIONS.kpis(m)
    : [
        { val: m.hIndex, label: 'Índice H (H-index)', sub: `i10-index: ${m.i10Index} · ${m.citationsOpenAlex} citas (OpenAlex) / ${m.citationsScholar} (Scholar)` },
        { val: m.totalPapers, label: 'Publicaciones en Revistas', sub: `${m.q1Count} en Q1 (${Math.round((m.q1Count / m.totalPapers) * 100)}%) · ${m.q2Count} en Q2 · ${m.q3Count} en Q3` },
        { val: m.firstOrCorresponding, label: 'Autor Líder', sub: '9 Autor responsable · 5 Primer autor' },
        { val: m.conferencesCount, label: 'Presentaciones en Congresos', sub: 'Nacionales e internacionales (2005–2026)' }
      ];

  grid.innerHTML = kpis.map((k) => `
    <div class="kpi-card">
      <div class="kpi-value">${k.val}</div>
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-sub">${k.sub}</div>
    </div>
  `).join('');
}

function renderHighlights(tab = activeHighlightTab) {
  activeHighlightTab = tab;
  const container = document.getElementById('highlight-list');
  let items = [];
  if (tab === 'cited') {
    items = [...PUBLICATIONS].sort((a, b) => b.citations - a.citations).slice(0, 6);
  } else if (tab === 'corresponding') {
    items = PUBLICATIONS.filter((p) => p.roleKey === 'corresponding').sort((a, b) => b.year - a.year);
  } else {
    items = PUBLICATIONS.filter((p) => p.roleKey === 'first').sort((a, b) => b.year - a.year);
  }

  const citeWord = isEn() ? 'citations' : 'citas';
  container.innerHTML = items.map((p) => `
    <article class="hl-item">
      <div>
        <div class="hl-top">
          <span class="pub-year">${p.year}</span>
          ${qBadge(p.quartile)}
          <span class="pub-role">${roleLabel(p)}</span>
          <span class="cite-pill">★ ${p.citations} ${citeWord}</span>
        </div>
        <a href="${doiHref(p.doi)}" target="_blank" rel="noopener noreferrer" class="hl-title" style="margin-top:0.55rem;display:block;">
          ${p.title} ↗
        </a>
      </div>
      <div class="hl-meta">${p.journal} · <span style="font-family:var(--font-mono);">DOI: ${p.doi}</span></div>
    </article>
  `).join('');
}

function renderResearchLines() {
  const grid = document.getElementById('research-lines-grid');
  grid.innerHTML = PROFILE.researchLines.map((l) => {
    const tr = isEn() ? RESEARCH_LINES_EN[l.id] : l;
    return `
      <article class="glass-card line-card">
        <h3>${tr.title}</h3>
        <div class="line-sub">${tr.subtitle}</div>
        <p class="line-desc">${tr.description}</p>
        <div class="tag-row">${l.keywords.map((k) => `<span class="tag">${k}</span>`).join('')}</div>
      </article>
    `;
  }).join('');
}

function renderEducation() {
  const el = document.getElementById('education-content');
  const edu = isEn() ? EN_SECTIONS.education : {
    headings: {
      degrees: 'Títulos Universitarios',
      stays: 'Estadía de Investigación',
      fellowships: 'Becas Obtenidas por Concurso',
      courses: 'Cursos de Posgrado Realizados'
    },
    ...EDUCATION
  };

  el.innerHTML = `
    <div class="grid-2">
      <div>
        <h3 class="sub-heading">${edu.headings.degrees}</h3>
        <div class="item-stack">
          ${edu.degrees.map((d) => `
            <div class="entry-card">
              <div class="entry-top">
                <span class="entry-title">${d.title}</span>
                <span class="entry-date">${d.date}</span>
              </div>
              <div class="entry-org">${d.institution} · ${d.grade}</div>
              <div class="entry-detail">${d.detail}</div>
            </div>
          `).join('')}
        </div>

        <h3 class="sub-heading" style="margin-top:1.5rem;">${edu.headings.stays}</h3>
        <div class="item-stack">
          ${edu.stays.map((s) => `
            <div class="entry-card">
              <div class="entry-top">
                <span class="entry-title">${s.place}</span>
                <span class="entry-date">${s.period}</span>
              </div>
              <div class="entry-org">${s.lab}</div>
              <div class="entry-detail">${s.topic}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <h3 class="sub-heading">${edu.headings.fellowships}</h3>
        <div class="item-stack">
          ${edu.fellowships.map((f) => `
            <div class="entry-card">
              <div class="entry-top">
                <span class="entry-title">${f.type} — ${f.org}</span>
                <span class="entry-date">${f.period}</span>
              </div>
              <div class="entry-detail">${f.place}</div>
            </div>
          `).join('')}
        </div>

        <h3 class="sub-heading" style="margin-top:1.5rem;">${edu.headings.courses}</h3>
        <div class="glass-card">
          <ul style="margin:0;padding-left:1.15rem;display:flex;flex-direction:column;gap:0.45rem;font-size:0.86rem;color:var(--text-muted);">
            ${edu.courses.map((c) => `<li>${c}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}

function renderTeaching() {
  const tc = isEn() ? {
    headings: EN_SECTIONS.teaching.headings,
    researcherCareer: EN_SECTIONS.teaching.career,
    undergrad: EN_SECTIONS.teaching.undergrad,
    postgrad: EN_SECTIONS.teaching.postgrad
  } : {
    headings: { undergrad: 'Docencia de Grado (UNLP)', postgrad: 'Docencia de Posgrado' },
    ...TEACHING_AND_CAREER
  };

  const el = document.getElementById('teaching-content');
  el.innerHTML = `
    <div class="glass-card" style="margin-bottom:1.25rem;border-color:rgba(16,185,129,0.35);">
      <div class="entry-top">
        <span class="entry-title" style="font-size:1.12rem;">${tc.researcherCareer.position}</span>
        <span class="entry-date">${tc.researcherCareer.incentiveCategory}</span>
      </div>
      <div class="entry-org">${tc.researcherCareer.place}</div>
      <div class="entry-detail">${tc.researcherCareer.entry} · ${tc.researcherCareer.promotion}</div>
    </div>

    <div class="grid-2">
      <div>
        <h3 class="sub-heading">${tc.headings.undergrad}</h3>
        <div class="item-stack">
          ${tc.undergrad.map((u) => `
            <div class="entry-card">
              <div class="entry-top">
                <span class="entry-title">${u.role}</span>
                <span class="entry-date">${u.period}</span>
              </div>
              <div class="entry-org">${u.dept}</div>
              <div class="entry-detail">${u.detail}</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div>
        <h3 class="sub-heading">${tc.headings.postgrad}</h3>
        <div class="item-stack">
          ${tc.postgrad.map((p) => `
            <div class="entry-card">
              <div class="entry-top">
                <span class="entry-title">${p.course}</span>
                <span class="entry-date">${p.period}</span>
              </div>
              <div class="entry-org">${p.program} · ${p.role}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderHR() {
  const hr = HUMAN_RESOURCES;
  const h = isEn() ? EN_SECTIONS.hr.headings : {
    phd: 'Tesis Doctorales',
    spec: 'Trabajos Finales de Especialización',
    undergrad: 'Tesinas de Grado',
    fellowships: 'Dirección / Co-dirección de Becas'
  };

  const el = document.getElementById('hr-content');
  el.innerHTML = `
    <div class="grid-2">
      <div>
        <h3 class="sub-heading">${h.phd} (${hr.phdTheses.length})</h3>
        <div class="item-stack">
          ${hr.phdTheses.map((t) => `
            <div class="entry-card">
              <div class="entry-top">
                <span class="entry-title">${t.student}</span>
                <span class="entry-date">${t.period}</span>
              </div>
              <div class="entry-org">${t.role} · ${t.place}</div>
              <div class="entry-detail">${t.title}</div>
            </div>
          `).join('')}
        </div>

        <h3 class="sub-heading" style="margin-top:1.5rem;">${h.spec} (${hr.specializationWorks.length})</h3>
        <div class="item-stack">
          ${hr.specializationWorks.map((s) => `
            <div class="entry-card">
              <div class="entry-top">
                <span class="entry-title">${s.student}</span>
                <span class="entry-date">${s.period}</span>
              </div>
              <div class="entry-org">${s.role} · Especialización en Bioinformática UNLP</div>
              <div class="entry-detail">${s.title}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <h3 class="sub-heading">${h.undergrad} (${hr.undergradTheses.length})</h3>
        <div class="item-stack">
          ${hr.undergradTheses.map((u) => `
            <div class="entry-card">
              <div class="entry-top">
                <span class="entry-title">${u.student}</span>
                <span class="entry-date">${u.period}</span>
              </div>
              <div class="entry-org">${u.role} · ${u.grade}</div>
              <div class="entry-detail">${u.title}</div>
            </div>
          `).join('')}
        </div>

        <h3 class="sub-heading" style="margin-top:1.5rem;">${h.fellowships} (${hr.fellowshipsDirected.length})</h3>
        <div class="item-stack">
          ${hr.fellowshipsDirected.map((f) => `
            <div class="entry-card">
              <div class="entry-top">
                <span class="entry-title">${f.student} — ${f.type}</span>
                <span class="entry-date">${f.period}</span>
              </div>
              <div class="entry-org">${f.role}</div>
              <div class="entry-detail">${f.topic}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderPublications() {
  const list = document.getElementById('publications-list');
  const controls = document.getElementById('articles-controls');
  const citeWord = isEn() ? 'citations' : 'citas';

  if (activePubTab === 'articles') {
    controls.style.display = 'flex';
    const q = document.getElementById('pub-search').value.trim().toLowerCase();
    const quart = document.getElementById('pub-quartile').value;
    const role = document.getElementById('pub-role').value;

    const filtered = PUBLICATIONS.filter((p) => {
      if (quart !== 'all' && p.quartile !== quart) return false;
      if (role !== 'all' && p.roleKey !== role) return false;
      if (q) {
        const hay = `${p.title} ${p.authors} ${p.journal} ${p.year} ${p.doi}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => b.year - a.year || b.citations - a.citations);

    document.getElementById('pub-count').textContent = isEn()
      ? `${filtered.length} of ${PUBLICATIONS.length} articles`
      : `${filtered.length} de ${PUBLICATIONS.length} artículos`;

    list.innerHTML = filtered.map((p) => `
      <article class="pub-item">
        <div class="pub-head">
          <span class="pub-year">${p.year}</span>
          ${qBadge(p.quartile)}
          <span class="pub-role">${roleLabel(p)}</span>
          <span class="cite-pill">★ ${p.citations} ${citeWord}</span>
        </div>
        <a href="${doiHref(p.doi)}" target="_blank" rel="noopener noreferrer" class="pub-title">
          ${p.title} ↗
        </a>
        <div class="pub-authors">${p.authors}</div>
        <div class="pub-journal"><strong>${p.journal}</strong>${p.details ? ` · ${p.details}` : ''}</div>
        <a href="${doiHref(p.doi)}" target="_blank" rel="noopener noreferrer" class="doi-link">
          https://doi.org/${p.doi}
        </a>
      </article>
    `).join('') || `<p style="color:var(--text-muted);">${isEn() ? 'No articles match the selected filters.' : 'No se encontraron artículos con los filtros seleccionados.'}</p>`;
  } else if (activePubTab === 'books') {
    controls.style.display = 'none';
    list.innerHTML = `
      <h3 class="sub-heading">${isEn() ? 'Edited Book (1)' : 'Libro Editado (1)'}</h3>
      ${BOOKS_AND_CHAPTERS.books.map((b) => `
        <article class="pub-item">
          <div class="pub-head"><span class="pub-year">${b.year}</span><span class="pub-role">${isEn() ? 'Book' : 'Libro'}</span></div>
          <a href="${doiHref(b.doi)}" target="_blank" rel="noopener noreferrer" class="pub-title">${b.title} ↗</a>
          <div class="pub-authors">${b.authors}</div>
          <div class="pub-journal">${b.publisher} · ${b.isbn}</div>
          <a href="${doiHref(b.doi)}" target="_blank" rel="noopener noreferrer" class="doi-link">https://doi.org/${b.doi}</a>
        </article>
      `).join('')}
      <h3 class="sub-heading" style="margin-top:1.25rem;">${isEn() ? 'Book Chapters (3)' : 'Capítulos de Libro (3)'}</h3>
      ${BOOKS_AND_CHAPTERS.chapters.map((c) => `
        <article class="pub-item">
          <div class="pub-head"><span class="pub-year">${c.year}</span><span class="pub-role">${isEn() ? 'Book chapter' : 'Capítulo de libro'}</span></div>
          <div class="pub-title">${c.title}</div>
          <div class="pub-authors">${c.authors}</div>
          <div class="pub-journal">${c.book} · ${c.editor}</div>
        </article>
      `).join('')}
    `;
  } else {
    controls.style.display = 'none';
    list.innerHTML = BOOKS_AND_CHAPTERS.preprints.map((pr) => `
      <article class="pub-item">
        <div class="pub-head"><span class="pub-year">${pr.year}</span><span class="pub-role">${pr.server}</span></div>
        <a href="${doiHref(pr.doi)}" target="_blank" rel="noopener noreferrer" class="pub-title">${pr.title} ↗</a>
        <div class="pub-authors">${pr.authors}</div>
        <a href="${doiHref(pr.doi)}" target="_blank" rel="noopener noreferrer" class="doi-link">https://doi.org/${pr.doi}</a>
      </article>
    `).join('');
  }
}

function renderConferences() {
  const q = document.getElementById('conf-search').value.trim().toLowerCase();
  const yrRange = document.getElementById('conf-year').value;
  const list = document.getElementById('conferences-list');
  const toggleBtn = document.getElementById('conf-toggle-btn');

  const filtered = CONFERENCES.filter((c) => {
    if (yrRange !== 'all') {
      const [minY, maxY] = yrRange.split('-').map(Number);
      if (c.year < minY || c.year > maxY) return false;
    }
    if (q) {
      const hay = `${c.title} ${c.event} ${c.place} ${c.authors} ${c.year} ${c.mode}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  document.getElementById('conf-count').textContent = isEn()
    ? `${filtered.length} presentations`
    : `${filtered.length} presentaciones`;
  const visible = showAllConferences ? filtered : filtered.slice(0, 12);

  list.innerHTML = visible.map((c) => `
    <article class="conf-card">
      <div class="entry-top">
        <span class="pub-year">${c.year} · #${c.n}</span>
        <span class="pub-role">${c.mode}</span>
      </div>
      <div class="entry-title" style="margin-top:0.45rem;font-size:0.93rem;">${c.title}</div>
      <div class="entry-org" style="font-size:0.81rem;">${c.event} — ${c.place}</div>
      <div class="entry-detail" style="font-size:0.79rem;">${c.authors}</div>
    </article>
  `).join('') || `<p style="color:var(--text-muted);">${isEn() ? 'No presentations found.' : 'No se encontraron presentaciones.'}</p>`;

  if (filtered.length <= 12) {
    toggleBtn.style.display = 'none';
  } else {
    toggleBtn.style.display = 'inline-block';
    toggleBtn.textContent = showAllConferences
      ? (isEn() ? 'Show less' : 'Mostrar menos')
      : (isEn() ? `Show all presentations (${filtered.length})` : `Ver todas las presentaciones (${filtered.length})`);
  }
}

function renderManagement() {
  const m = isEn() ? {
    headings: EN_SECTIONS.mgmt.headings,
    university: EN_SECTIONS.mgmt.university,
    events: EN_SECTIONS.mgmt.events,
    peerReview: MANAGEMENT.peerReview,
    juries: EN_SECTIONS.mgmt.juries,
    societiesAndExtension: EN_SECTIONS.mgmt.societiesAndExtension
  } : {
    headings: {
      uni: 'Gestión Universitaria',
      events: 'Organización de Eventos Científicos',
      review: 'Evaluación de Trabajos y Proyectos (Peer Review)',
      juries: 'Miembro de Jurados',
      societies: 'Sociedades Científicas y Extensión'
    },
    ...MANAGEMENT
  };

  const el = document.getElementById('management-content');
  el.innerHTML = `
    <div class="grid-2">
      <div>
        <h3 class="sub-heading">${m.headings.uni}</h3>
        <div class="item-stack">
          ${m.university.map((u) => `
            <div class="entry-card">
              <div class="entry-top"><span class="entry-title">${u.role}</span><span class="entry-date">${u.period}</span></div>
              <div class="entry-detail">${u.org}</div>
            </div>
          `).join('')}
        </div>

        <h3 class="sub-heading" style="margin-top:1.5rem;">${m.headings.events}</h3>
        <div class="item-stack">
          ${m.events.map((e) => `
            <div class="entry-card">
              <div class="entry-title">${e.event}</div>
              <div class="entry-org">${e.role}</div>
              <div class="entry-detail">${e.detail}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <h3 class="sub-heading">${m.headings.review}</h3>
        <div class="glass-card">
          <ul style="margin:0;padding-left:1.15rem;display:flex;flex-direction:column;gap:0.45rem;font-size:0.87rem;">
            ${m.peerReview.map((p) => `<li><strong style="color:var(--cyan);font-family:var(--font-mono);">${p.year}</strong> · ${p.journal}</li>`).join('')}
          </ul>
        </div>

        <h3 class="sub-heading" style="margin-top:1.5rem;">${m.headings.juries}</h3>
        <div class="item-stack">
          ${m.juries.map((j) => `
            <div class="entry-card">
              <div class="entry-org">${j.type}</div>
              <div class="entry-detail">${j.detail}</div>
            </div>
          `).join('')}
        </div>

        <h3 class="sub-heading" style="margin-top:1.5rem;">${m.headings.societies}</h3>
        <div class="glass-card">
          <ul style="margin:0;padding-left:1.15rem;display:flex;flex-direction:column;gap:0.4rem;font-size:0.85rem;color:var(--text-muted);">
            ${m.societiesAndExtension.map((s) => `<li>${s}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}

function renderGrants() {
  const h = isEn() ? EN_SECTIONS.grants.headings : {
    director: 'Subsidios Recibidos como Director',
    co: 'Investigador Responsable / Co-Director / Co-Titular',
    intl: 'Consorcios Internacionales y Proyectos Acreditados (Participante)'
  };

  const el = document.getElementById('grants-content');
  el.innerHTML = `
    <h3 class="sub-heading">${h.director}</h3>
    <div class="grid-2" style="margin-bottom:1.5rem;">
      ${GRANTS.director.map((g) => `
        <div class="entry-card">
          <div class="entry-top"><span class="entry-title">${g.code}</span><span class="entry-date">${g.amount}</span></div>
          <div class="entry-org">${g.org} · ${g.duration}</div>
          <div class="entry-detail">${g.title}</div>
        </div>
      `).join('')}
    </div>

    <h3 class="sub-heading">${h.co}</h3>
    <div class="grid-2" style="margin-bottom:1.5rem;">
      ${GRANTS.coDirectorOrResponsible.map((g) => `
        <div class="entry-card">
          <div class="entry-top"><span class="entry-title">${g.code}</span><span class="entry-date">${g.amount}</span></div>
          <div class="entry-org">${g.org} · ${g.role}</div>
          <div class="entry-detail">${g.title}</div>
        </div>
      `).join('')}
    </div>

    <h3 class="sub-heading">${h.intl}</h3>
    <div class="grid-2">
      ${GRANTS.internationalAndParticipant.map((g) => `
        <div class="entry-card">
          <div class="entry-title">${g.code}</div>
          <div class="entry-org">${g.org} · ${g.role}</div>
          <div class="entry-detail">${g.title}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderSoftwareAndAwards() {
  const h = isEn() ? EN_SECTIONS.software.headings : {
    tools: 'Herramientas Bioinformáticas & Desarrollo Web',
    awards: 'Distinciones y Premios'
  };
  const awardsList = isEn() ? EN_SECTIONS.software.awards : AWARDS;

  const el = document.getElementById('software-awards-content');
  el.innerHTML = `
    <h3 class="sub-heading">${h.tools}</h3>
    <div class="lines-grid" style="margin-bottom:1.75rem;">
      ${SOFTWARE_TOOLS.map((s) => `
        <article class="glass-card">
          <div class="entry-top">
            <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="entry-title" style="color:#fff;">${s.name} ↗</a>
            <span class="badge-mono">${s.lang}</span>
          </div>
          <p class="entry-detail" style="margin-top:0.5rem;">${isEn() ? (EN_SECTIONS.software.descriptions[s.name] || s.desc) : s.desc}</p>
        </article>
      `).join('')}
    </div>

    <h3 class="sub-heading">${h.awards}</h3>
    <div class="grid-2">
      ${awardsList.map((a) => `
        <div class="entry-card" style="border-color:rgba(245,158,11,0.35);">
          <div class="entry-top">
            <span class="entry-title">${a.title}</span>
            <span class="entry-date" style="color:#fbbf24;">${a.year}</span>
          </div>
          <div class="entry-org">${a.event}</div>
          <div class="entry-detail">${a.work}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderAll() {
  applyStaticTranslations();
  renderKPIs();
  renderLast5YearsChart(document.getElementById('chart-5years'), PUBLICATIONS, currentLang);
  renderQuartileChart(document.getElementById('chart-quartiles'), PROFILE.metrics, currentLang);
  renderHighlights(activeHighlightTab);
  renderResearchLines();
  renderEducation();
  renderTeaching();
  renderHR();
  renderPublications();
  renderConferences();
  renderManagement();
  renderGrants();
  renderSoftwareAndAwards();
}

function setupScrollSpy() {
  const sections = [...document.querySelectorAll('section[id]')];
  const spyLinks = [...document.querySelectorAll('.scroll-spy a')];
  const navLinks = [...document.querySelectorAll('.nav-links a')];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        spyLinks.forEach((a) => a.classList.toggle('active', a.dataset.section === id));
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  sections.forEach((s) => observer.observe(s));
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. 3D Scene
  const hero3d = initHero3D(document.getElementById('hero-canvas'));
  document.querySelectorAll('.scene-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.scene-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (hero3d) hero3d.setMode(btn.dataset.mode);
    });
  });

  // 2. Language switcher (Portada + Navbar)
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (next !== currentLang) {
        currentLang = next;
        localStorage.setItem('cv_lang', currentLang);
        renderAll();
      }
    });
  });

  // 3. Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  navToggle.addEventListener('click', () => {
    const isHidden = mobileMenu.hasAttribute('hidden');
    if (isHidden) {
      mobileMenu.removeAttribute('hidden');
      navToggle.setAttribute('aria-expanded', 'true');
    } else {
      mobileMenu.setAttribute('hidden', '');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
  mobileMenu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileMenu.setAttribute('hidden', '');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 4. Initial render
  renderAll();

  // 5. Highlight tabs
  document.querySelectorAll('#highlight-tabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#highlight-tabs .tab-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderHighlights(btn.dataset.tab);
    });
  });

  // 6. Publications filters & subtabs
  document.querySelectorAll('#pub-subtabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#pub-subtabs .tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activePubTab = btn.dataset.pubtab;
      renderPublications();
    });
  });
  ['pub-search', 'pub-quartile', 'pub-role'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderPublications);
    document.getElementById(id).addEventListener('change', renderPublications);
  });

  // 7. Conferences filters
  ['conf-search', 'conf-year'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderConferences);
    document.getElementById(id).addEventListener('change', renderConferences);
  });
  document.getElementById('conf-toggle-btn').addEventListener('click', () => {
    showAllConferences = !showAllConferences;
    renderConferences();
  });

  // 8. Scroll spy
  setupScrollSpy();
});
