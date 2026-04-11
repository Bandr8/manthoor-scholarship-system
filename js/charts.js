// ===== MANTHOOR CHARTS LIBRARY =====
// مكتبة الرسوم البيانية لمشروع منظور

const ManthoorCharts = {

  colors: ['#f0c040','#3b82f6','#22c55e','#ef4444','#a855f7','#06b6d4','#f97316'],

  // ===== BAR CHART =====
  renderBar(containerId, data, maxHeight = 160) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (!data.length) {
      container.innerHTML = `
        <div class="empty-state" style="width:100%">
          <p>لا توجد بيانات كافية</p>
        </div>`;
      return;
    }

    const max = Math.max(...data.map(d => d.value));

    container.innerHTML = data.map((d, i) => `
      <div class="bar-group">
        <div class="bar-val">${d.value}</div>
        <div class="bar"
          style="height:${Math.round(d.value / max * maxHeight)}px;
                 background:${this.colors[i % this.colors.length]};"
          title="${d.label}: ${d.value}">
        </div>
        <div class="bar-label">${d.label}</div>
      </div>`).join('');
  },

  // ===== HORIZONTAL BAR CHART =====
  renderHorizontalBar(containerId, data) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const max = Math.max(...data.map(d => d.value));

    container.innerHTML = data.map((d, i) => `
      <div style="margin-bottom:14px;">
        <div style="display:flex; justify-content:space-between;
          margin-bottom:6px; font-size:13px;">
          <span style="color:rgba(255,255,255,0.7)">${d.label}</span>
          <span style="color:white; font-weight:600">${d.value}</span>
        </div>
        <div style="background:rgba(255,255,255,0.07);
          border-radius:8px; height:10px; overflow:hidden;">
          <div style="width:${Math.round(d.value / max * 100)}%;
            height:100%;
            background:${this.colors[i % this.colors.length]};
            border-radius:8px;
            transition:width 1s ease;">
          </div>
        </div>
      </div>`).join('');
  },

  // ===== DONUT CHART (SVG) =====
  renderDonut(containerId, data) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const total  = data.reduce((s, d) => s + d.value, 0);
    if (!total) {
      container.innerHTML = `<div class="empty-state"><p>لا توجد بيانات</p></div>`;
      return;
    }

    const size   = 160;
    const cx     = size / 2;
    const cy     = size / 2;
    const r      = 55;
    const stroke = 28;

    let offset = 0;
    const circumference = 2 * Math.PI * r;

    const segments = data.map((d, i) => {
      const pct  = d.value / total;
      const dash = pct * circumference;
      const gap  = circumference - dash;
      const seg  = `
        <circle
          cx="${cx}" cy="${cy}" r="${r}"
          fill="none"
          stroke="${this.colors[i % this.colors.length]}"
          stroke-width="${stroke}"
          stroke-dasharray="${dash.toFixed(2)} ${gap.toFixed(2)}"
          stroke-dashoffset="${(-offset * circumference).toFixed(2)}"
          transform="rotate(-90 ${cx} ${cy})"
          style="transition: stroke-dasharray 1s ease;">
        </circle>`;
      offset += pct;
      return seg;
    }).join('');

    const legend = data.map((d, i) => `
      <div class="legend-item">
        <div class="legend-dot"
          style="background:${this.colors[i % this.colors.length]}">
        </div>
        <span>${d.label}</span>
        <span style="margin-right:auto; color:white; font-weight:600">
          ${Math.round(d.value / total * 100)}%
        </span>
      </div>`).join('');

    container.innerHTML = `
      <div class="donut-wrap">
        <div style="position:relative;">
          <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
            <circle cx="${cx}" cy="${cy}" r="${r}"
              fill="none" stroke="rgba(255,255,255,0.05)"
              stroke-width="${stroke}">
            </circle>
            ${segments}
          </svg>
          <div style="position:absolute; top:50%; left:50%;
            transform:translate(-50%,-50%);
            text-align:center;">
            <div style="font-size:22px; font-weight:700; color:white">${total}</div>
            <div style="font-size:11px; color:rgba(255,255,255,0.4)">إجمالي</div>
          </div>
        </div>
        <div class="legend">${legend}</div>
      </div>`;
  },

  // ===== LINE CHART (SVG) =====
  renderLine(containerId, data, label = '') {
    const container = document.getElementById(containerId);
    if (!container || data.length < 2) {
      if (container) container.innerHTML =
        `<div class="empty-state"><p>لا توجد بيانات كافية</p></div>`;
      return;
    }

    const W    = 500;
    const H    = 160;
    const padX = 40;
    const padY = 20;

    const values = data.map(d => d.value);
    const minV   = Math.min(...values);
    const maxV   = Math.max(...values);
    const range  = maxV - minV || 1;

    const toX = i =>
      padX + (i / (data.length - 1)) * (W - padX * 2);
    const toY = v =>
      padY + (1 - (v - minV) / range) * (H - padY * 2);

    const points = data.map((d, i) => `${toX(i)},${toY(d.value)}`).join(' ');

    const areaPoints =
      `${toX(0)},${H - padY} ` + points + ` ${toX(data.length-1)},${H - padY}`;

    const dots = data.map((d, i) => `
      <circle cx="${toX(i)}" cy="${toY(d.value)}" r="4"
        fill="#f0c040" stroke="#0f1e35" stroke-width="2">
        <title>${d.label}: ${d.value}</title>
      </circle>`).join('');

    const xlabels = data.map((d, i) => `
      <text x="${toX(i)}" y="${H - 2}"
        text-anchor="middle"
        font-size="10"
        fill="rgba(255,255,255,0.3)">
        ${d.label}
      </text>`).join('');

    container.innerHTML = `
      <svg width="100%" viewBox="0 0 ${W} ${H}"
        preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stop-color="#f0c040" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="#f0c040" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <polygon points="${areaPoints}" fill="url(#lineGrad)"/>
        <polyline points="${points}"
          fill="none" stroke="#f0c040"
          stroke-width="2.5" stroke-linejoin="round"
          stroke-linecap="round"/>
        ${dots}
        ${xlabels}
      </svg>`;
  },

  // ===== STATS CARDS =====
  renderStats(containerId, stats) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = stats.map(s => `
      <div class="stat-card ${s.color || 'yellow'}">
        <div class="stat-icon">${s.icon || '📊'}</div>
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
        ${s.badge ? `<span class="stat-badge ${s.badgeClass || 'badge-up'}">${s.badge}</span>` : ''}
      </div>`).join('');
  },

  // ===== HELPER: GROUP BY FIELD =====
  groupBy(arr, field) {
    const map = {};
    arr.forEach(item => {
      const key = item[field] || 'غير محدد';
      map[key]  = (map[key] || 0) + 1;
    });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .map(([label, value]) => ({ label, value }));
  },

  // ===== HELPER: MONTHLY TREND =====
  monthlyTrend(students) {
    const map = {};
    students.forEach(s => {
      if (!s.startDate) return;
      const month = s.startDate.slice(0, 7);
      map[month]  = (map[month] || 0) + 1;
    });
    return Object.entries(map)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-6)
      .map(([label, value]) => ({ label: label.slice(5), value }));
  }

};