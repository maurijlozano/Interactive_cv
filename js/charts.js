// Gráficos interactivos SVG para el Resumen Gráfico de Antecedentes

export function renderLast5YearsChart(container, publications, lang = 'es') {
  if (!container) return;

  const isEn = lang === 'en';
  const totalCountAll = publications.filter((p) => p.year >= 2022 && p.year <= 2026).length;

  const years = [2022, 2023, 2024, 2025, 2026];
  const stats = years.map((yr) => {
    const yearPubs = publications.filter((p) => p.year === yr);
    const leadPubs = yearPubs.filter((p) => p.roleKey === 'first' || p.roleKey === 'corresponding');
    return {
      year: yr,
      total: yearPubs.length,
      lead: leadPubs.length,
      totalTitles: yearPubs.map((p) => p.title),
      leadTitles: leadPubs.map((p) => p.title)
    };
  });

  const maxVal = Math.max(...stats.map((s) => s.total), 4);
  const svgW = 540;
  const svgH = 270;
  const pad = { top: 32, right: 24, bottom: 42, left: 42 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const groupW = plotW / years.length;
  const outerBarW = Math.min(54, groupW * 0.58);
  const innerBarW = Math.min(30, groupW * 0.32);

  let gridLines = '';
  for (let v = 0; v <= maxVal; v++) {
    const y = pad.top + plotH - (v / maxVal) * plotH;
    gridLines += `
      <line x1="${pad.left}" y1="${y}" x2="${svgW - pad.right}" y2="${y}" stroke="rgba(148,163,184,0.16)" stroke-dasharray="${v === 0 ? 'none' : '3 4'}" />
      <text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" fill="#94a3b8" font-size="11" font-family="JetBrains Mono, monospace">${v}</text>
    `;
  }

  let bars = '';
  stats.forEach((s, idx) => {
    const cx = pad.left + groupW * idx + groupW / 2;
    const totalH = (s.total / maxVal) * plotH;
    const leadH = (s.lead / maxVal) * plotH;
    const totalY = pad.top + plotH - totalH;
    const leadY = pad.top + plotH - leadH;

    bars += `
      <g class="chart-bar-group" data-year="${s.year}" tabindex="0">
        <!-- Barra externa: Publicaciones Totales -->
        <rect x="${cx - outerBarW / 2}" y="${totalY}" width="${outerBarW}" height="${totalH}" rx="6"
          fill="url(#gradTotal)" stroke="rgba(56,189,248,0.65)" stroke-width="1.2" class="bar-total" />
        <!-- Barra solapada interna: Primer autor o Autor responsable -->
        <rect x="${cx - innerBarW / 2}" y="${leadY}" width="${innerBarW}" height="${leadH}" rx="4"
          fill="url(#gradLead)" stroke="rgba(16,185,129,0.9)" stroke-width="1" class="bar-lead" />
        <!-- Etiquetas numéricas -->
        <text x="${cx}" y="${totalY - 8}" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">${s.total}</text>
        ${s.lead > 0 ? `<text x="${cx}" y="${leadY + 15 > pad.top + plotH - 4 ? leadY - 4 : leadY + 15}" text-anchor="middle" fill="#042f2e" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">${s.lead}</text>` : ''}
        <!-- Año -->
        <text x="${cx}" y="${svgH - 14}" text-anchor="middle" fill="#cbd5e1" font-size="12" font-weight="600" font-family="JetBrains Mono, monospace">${s.year}</text>
      </g>
    `;
  });

  container.innerHTML = `
    <div class="chart-wrapper">
      <svg viewBox="0 0 ${svgW} ${svgH}" class="overlap-chart-svg" role="img" aria-label="Publicaciones últimos 5 años: totales vs primer autor o autor responsable">
        <defs>
          <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(56,189,248,0.45)" />
            <stop offset="100%" stop-color="rgba(56,189,248,0.12)" />
          </linearGradient>
          <linearGradient id="gradLead" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34d399" />
            <stop offset="100%" stop-color="#059669" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${bars}
      </svg>
      <div class="chart-legend">
        <span class="legend-item"><i class="swatch swatch-total"></i> ${isEn ? 'Total publications' : 'Publicaciones totales'} (2022–2026: ${totalCountAll})</span>
        <span class="legend-item"><i class="swatch swatch-lead"></i> ${isEn ? 'First or Corresponding author' : 'Primer autor o Autor responsable'} (${stats.reduce((a, b) => a + b.lead, 0)})</span>
      </div>
      <div class="chart-tooltip" id="chart-tooltip" aria-live="polite">${isEn ? 'Hover over a year to inspect publication counts.' : 'Pasá el cursor sobre un año para ver el detalle de publicaciones.'}</div>
    </div>
  `;

  const tooltip = container.querySelector('#chart-tooltip');
  container.querySelectorAll('.chart-bar-group').forEach((g) => {
    const show = () => {
      const yr = Number(g.dataset.year);
      const s = stats.find((x) => x.year === yr);
      if (!s) return;
      tooltip.innerHTML = isEn
        ? `<strong>${s.year}:</strong> ${s.total} total publications · <span class="text-emerald">${s.lead} as corresponding / first author</span>`
        : `<strong>${s.year}:</strong> ${s.total} publicaciones totales · <span class="text-emerald">${s.lead} como autor responsable / primer autor</span>`;
    };
    g.addEventListener('mouseenter', show);
    g.addEventListener('focus', show);
  });
}

export function renderQuartileChart(container, metrics, lang = 'es') {
  if (!container) return;
  const isEn = lang === 'en';
  const items = [
    { label: 'Q1', count: metrics.q1Count, color: '#10b981', pct: Math.round((metrics.q1Count / metrics.totalPapers) * 100) },
    { label: 'Q2', count: metrics.q2Count, color: '#22d3ee', pct: Math.round((metrics.q2Count / metrics.totalPapers) * 100) },
    { label: 'Q3', count: metrics.q3Count, color: '#a78bfa', pct: Math.round((metrics.q3Count / metrics.totalPapers) * 100) },
    { label: isEn ? 'Unranked' : 'S/C', cls: 'sc', count: metrics.naCount, color: '#64748b', pct: Math.round((metrics.naCount / metrics.totalPapers) * 100) }
  ];

  container.innerHTML = `
    <div class="quartile-bars">
      ${items.map((it) => `
        <div class="q-row">
          <div class="q-row-head">
            <span class="q-badge q-${it.cls || it.label.toLowerCase()}">${it.label}</span>
            <span class="q-count">${it.count} ${it.count === 1 ? (isEn ? 'article' : 'artículo') : (isEn ? 'articles' : 'artículos')} (${it.pct}%)</span>
          </div>
          <div class="q-track">
            <div class="q-fill" style="width:${it.pct}%; background:${it.color};"></div>
          </div>
        </div>
      `).join('')}
    </div>
    <div class="role-pills">
      <div class="role-pill"><strong>9</strong> ${isEn ? 'Corresponding author' : 'Autor responsable'}</div>
      <div class="role-pill"><strong>5</strong> ${isEn ? 'First author' : 'Primer autor'}</div>
      <div class="role-pill"><strong>9</strong> ${isEn ? '2nd/3rd author' : '2do/3er autor'}</div>
      <div class="role-pill"><strong>15</strong> ${isEn ? 'Co-author' : 'Coautor'}</div>
    </div>
  `;
}
