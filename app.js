/* ============================================================
   Recruiting Pipeline Analytics Dashboard — app.js
   ============================================================ */

// ── 1. RAW CSV DATA (embedded) ──────────────────────────────
const CSV_RAW = `Req_ID;Role_Title;Department;Seniority;Location;Recruiter;Hiring_Manager;Open_Date;Target_Start_Date;Req_Status;Openings;Filled;Priority;Budget_Min;Budget_Max;SLA_Days;Days_Open;Pipeline_Count;Offer_Count;Hires_Count;Conversion_to_Hire
REQ-001;UX Researcher;Product;Junior;HCMC;Ha Vu;Quang Do;2025-11-18;2026-01-04;Open;1;0;High;18000;24300;30;220;24;5;0;0.0
REQ-002;Performance Marketing;Marketing;Mid;Remote;Duc Le;Tuan Nguyen;2026-03-16;2026-05-28;Open;3;1;Low;30000;40500;45;102;23;0;0;0.0
REQ-003;Data Engineer;Engineering;Mid;HCMC;An Nguyen;Quang Do;2026-02-02;2026-03-25;Cancelled;1;0;Medium;30000;40500;45;0;15;0;0;0.0
REQ-004;FP&A Analyst;Finance;Junior;Remote;Chi Pham;Khoa Vo;2026-02-21;2026-05-16;Filled;3;3;Medium;18000;24300;60;0;16;5;2;12.5
REQ-005;Growth Marketer;Marketing;Junior;HCMC;Duc Le;Mai Tran;2025-07-24;2025-10-06;Cancelled;1;0;Low;18000;24300;45;0;10;0;0;0.0
REQ-006;Sales Manager;Sales;Senior;HCMC;Ha Vu;Khoa Vo;2025-12-29;2026-02-22;Open;1;0;Low;48000;64800;60;179;16;2;0;0.0
REQ-007;Performance Marketing;Marketing;Mid;Remote;Bao Tran;Khoa Vo;2026-02-22;2026-04-28;Filled;2;2;High;30000;40500;30;0;27;3;1;3.7
REQ-008;Frontend Engineer;Engineering;Senior;Singapore;Duc Le;Khoa Vo;2026-01-22;2026-04-06;Filled;1;1;High;48000;64800;45;0;10;1;1;10.0
REQ-009;Sales Manager;Sales;Mid;Singapore;Chi Pham;Tuan Nguyen;2026-04-14;2026-06-06;Filled;3;3;Low;30000;40500;45;0;28;6;5;17.9
REQ-010;Product Designer;Product;Junior;Remote;An Nguyen;Quang Do;2025-08-26;2025-11-03;On Hold;1;0;Low;18000;24300;45;0;26;2;0;0.0
REQ-011;Accountant;Finance;Manager;Da Nang;An Nguyen;Mai Tran;2025-07-06;2025-09-16;Open;1;0;High;75000;101250;45;355;18;1;0;0.0
REQ-012;Data Engineer;Engineering;Senior;Remote;Ha Vu;Tuan Nguyen;2026-03-14;2026-05-07;On Hold;1;0;Medium;48000;64800;30;0;27;1;0;0.0
REQ-013;Data Engineer;Engineering;Manager;Hanoi;An Nguyen;Tuan Nguyen;2025-12-13;2026-03-04;On Hold;2;1;High;75000;101250;30;0;11;2;0;0.0
REQ-014;Support Lead;Customer Success;Junior;Hanoi;Chi Pham;Nhi Le;2026-03-30;2026-06-21;Filled;1;1;Medium;18000;24300;30;0;16;3;1;6.3
REQ-015;Growth Marketer;Marketing;Senior;Hanoi;Bao Tran;Linh Pham;2026-01-21;2026-03-28;Filled;1;1;High;48000;64800;60;0;27;3;3;11.1
REQ-016;Growth Marketer;Marketing;Manager;Da Nang;An Nguyen;Nhi Le;2025-10-21;2025-12-20;Open;1;0;Medium;75000;101250;60;248;10;1;0;0.0
REQ-017;Support Lead;Customer Success;Mid;Singapore;Bao Tran;Quang Do;2026-04-03;2026-06-13;On Hold;1;0;High;30000;40500;30;0;22;4;1;4.5
REQ-018;Product Manager;Product;Lead;HCMC;An Nguyen;Quang Do;2025-12-29;2026-03-05;Filled;2;2;High;65000;87750;30;0;15;6;3;20.0
REQ-019;Growth Marketer;Marketing;Mid;HCMC;Duc Le;Nhi Le;2026-04-01;2026-05-22;Open;2;0;High;30000;40500;60;86;20;7;3;15.0
REQ-020;Frontend Engineer;Engineering;Junior;Singapore;An Nguyen;Tuan Nguyen;2025-10-30;2026-01-07;Filled;1;1;High;18000;24300;45;0;14;1;1;7.1
REQ-021;Finance Manager;Finance;Lead;Singapore;Bao Tran;Tuan Nguyen;2025-11-24;2026-01-26;On Hold;2;0;High;65000;87750;30;0;27;3;1;3.7
REQ-022;DevOps Engineer;Engineering;Senior;Hanoi;An Nguyen;Nhi Le;2025-07-30;2025-09-18;Open;1;0;High;48000;64800;30;331;23;2;1;4.3
REQ-023;UX Researcher;Product;Mid;Remote;An Nguyen;Nhi Le;2026-01-23;2026-03-14;Open;1;0;Medium;30000;40500;60;154;16;2;1;6.3
REQ-024;Recruiter;HR;Senior;Da Nang;Duc Le;Mai Tran;2025-10-13;2025-12-01;Filled;1;1;High;48000;64800;45;0;24;3;2;8.3
REQ-025;Product Manager;Product;Junior;Hanoi;Chi Pham;Mai Tran;2026-04-02;2026-05-27;Cancelled;1;0;Medium;18000;24300;60;0;12;0;0;0.0
REQ-026;Finance Manager;Finance;Manager;HCMC;Bao Tran;Mai Tran;2026-03-28;2026-05-19;Open;1;0;High;75000;101250;60;90;26;2;0;0.0
REQ-027;Sales Manager;Sales;Senior;Da Nang;Ha Vu;Quang Do;2025-11-22;2026-01-22;Open;3;2;High;48000;64800;30;216;24;1;0;0.0
REQ-028;Supply Planner;Operations;Senior;Hanoi;Minh Hoang;Quang Do;2025-07-23;2025-10-11;Open;1;0;Low;48000;64800;45;338;27;2;0;0.0
REQ-029;DevOps Engineer;Engineering;Junior;Remote;Bao Tran;Quang Do;2025-08-08;2025-09-30;Filled;1;1;High;18000;24300;45;0;20;3;2;10.0
REQ-030;HRBP;HR;Junior;Remote;Duc Le;Nhi Le;2025-12-31;2026-02-23;Open;1;0;High;18000;24300;30;177;25;0;0;0.0
REQ-031;Sales Development Rep;Sales;Lead;Hanoi;Chi Pham;Tuan Nguyen;2025-07-13;2025-10-10;Open;1;0;High;65000;87750;45;348;9;2;2;22.2
REQ-032;Data Engineer;Engineering;Lead;Hanoi;Bao Tran;Linh Pham;2025-10-22;2026-01-17;Open;1;0;High;65000;87750;45;247;8;0;0;0.0
REQ-033;People Ops Specialist;HR;Senior;Remote;Chi Pham;Linh Pham;2025-08-05;2025-09-26;Filled;1;1;Medium;48000;64800;30;0;10;1;0;0.0
REQ-034;Finance Manager;Finance;Junior;HCMC;Duc Le;Nhi Le;2025-08-25;2025-10-21;Open;3;2;Medium;18000;24300;30;305;9;1;0;0.0
REQ-035;Ops Manager;Operations;Junior;Hanoi;Chi Pham;Quang Do;2026-03-24;2026-05-12;Cancelled;3;0;Low;18000;24300;45;0;12;0;0;0.0
REQ-036;HRBP;HR;Junior;Singapore;Minh Hoang;Mai Tran;2025-12-01;2026-02-19;Filled;3;3;High;18000;24300;30;0;23;3;1;4.3
REQ-037;Operations Analyst;Operations;Lead;Da Nang;Chi Pham;Tuan Nguyen;2025-09-28;2025-12-09;Open;3;0;Low;65000;87750;60;271;11;1;0;0.0
REQ-038;People Ops Specialist;HR;Lead;Hanoi;Minh Hoang;Linh Pham;2026-02-12;2026-04-16;Open;2;0;Low;65000;87750;60;134;11;0;0;0.0
REQ-039;Recruiter;HR;Junior;Hanoi;Duc Le;Nhi Le;2025-10-29;2025-12-17;Open;1;0;Medium;18000;24300;45;240;27;3;1;3.7
REQ-040;Performance Marketing;Marketing;Lead;HCMC;An Nguyen;Quang Do;2026-03-11;2026-05-09;Filled;2;2;High;65000;87750;60;0;10;0;0;0.0`;

// ── 2. DATA PARSING ─────────────────────────────────────────
function parseCSV(csv) {
  const lines = csv.trim().split('\n');
  const headers = lines[0].split(';');
  const data = [];
  for (let i = 1; i < lines.length; i++) {
    const vals = lines[i].split(';');
    if (!vals[0] || !vals[0].startsWith('REQ')) continue;
    const row = {};
    headers.forEach((h, idx) => { row[h.trim()] = (vals[idx] || '').trim(); });
    // Convert numeric fields
    row.Openings       = parseInt(row.Openings) || 0;
    row.Filled         = parseInt(row.Filled) || 0;
    row.Budget_Min     = parseFloat(row.Budget_Min) || 0;
    row.Budget_Max     = parseFloat(row.Budget_Max) || 0;
    row.SLA_Days       = parseInt(row.SLA_Days) || 0;
    row.Days_Open      = parseInt(row.Days_Open) || 0;
    row.Pipeline_Count = parseInt(row.Pipeline_Count) || 0;
    row.Offer_Count    = parseInt(row.Offer_Count) || 0;
    row.Hires_Count    = parseInt(row.Hires_Count) || 0;
    row.Conversion_to_Hire = parseFloat(row.Conversion_to_Hire) || 0;
    data.push(row);
  }
  return data;
}

// ── 3. UTILITY FUNCTIONS ────────────────────────────────────
function formatCurrency(n) {
  return n.toLocaleString('vi-VN');
}

function formatPct(n) {
  return n.toFixed(1) + '%';
}

function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const k = item[key];
    if (!acc[k]) acc[k] = [];
    acc[k].push(item);
    return acc;
  }, {});
}

function sumField(arr, field) {
  return arr.reduce((s, r) => s + (r[field] || 0), 0);
}

function avgField(arr, field) {
  if (!arr.length) return 0;
  return sumField(arr, field) / arr.length;
}

function statusClass(status) {
  return status.toLowerCase().replace(/\s+/g, '-');
}

function priorityClass(p) {
  return p.toLowerCase();
}

function slaStatus(daysOpen, slaDays) {
  if (daysOpen === 0) return 'ok';
  if (daysOpen > slaDays * 2) return 'breach';
  if (daysOpen > slaDays) return 'warning';
  return 'ok';
}

// ── 4. CHART DEFAULTS ───────────────────────────────────────
const COLORS = {
  teal:   { bg: 'rgba(0, 212, 170, 0.7)',  border: 'rgba(0, 212, 170, 1)' },
  purple: { bg: 'rgba(124, 93, 250, 0.7)', border: 'rgba(124, 93, 250, 1)' },
  blue:   { bg: 'rgba(78, 140, 255, 0.7)', border: 'rgba(78, 140, 255, 1)' },
  amber:  { bg: 'rgba(255, 179, 71, 0.7)', border: 'rgba(255, 179, 71, 1)' },
  red:    { bg: 'rgba(255, 107, 107, 0.7)', border: 'rgba(255, 107, 107, 1)' },
  green:  { bg: 'rgba(68, 217, 124, 0.7)', border: 'rgba(68, 217, 124, 1)' },
  pink:   { bg: 'rgba(255, 105, 180, 0.7)', border: 'rgba(255, 105, 180, 1)' },
  cyan:   { bg: 'rgba(0, 206, 209, 0.7)',  border: 'rgba(0, 206, 209, 1)' },
};

const COLOR_ARRAY = [COLORS.teal, COLORS.purple, COLORS.blue, COLORS.amber, COLORS.red, COLORS.green, COLORS.pink, COLORS.cyan];

function setChartDefaults() {
  Chart.defaults.color = '#8b92b0';
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.font.size = 11;
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.pointStyle = 'circle';
  Chart.defaults.plugins.legend.labels.padding = 16;
  Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(13, 19, 51, 0.95)';
  Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,0.1)';
  Chart.defaults.plugins.tooltip.borderWidth = 1;
  Chart.defaults.plugins.tooltip.cornerRadius = 8;
  Chart.defaults.plugins.tooltip.padding = 12;
  Chart.defaults.plugins.tooltip.titleFont = { weight: '600' };
}

const gridOptions = {
  color: 'rgba(255, 255, 255, 0.05)',
  drawBorder: false,
};

const scaleOpts = {
  x: { grid: gridOptions, ticks: { color: '#8b92b0' } },
  y: { grid: gridOptions, ticks: { color: '#8b92b0' }, beginAtZero: true },
};

// ── 5. TABLE RENDERING ──────────────────────────────────────
function renderTable(containerId, rows, columns) {
  const container = document.getElementById(containerId);
  if (!container || !rows.length) {
    if (container) container.innerHTML = '<p class="empty-state">Không có dữ liệu.</p>';
    return;
  }
  let html = '<table class="data-table"><thead><tr>';
  columns.forEach(c => { html += `<th>${c.label}</th>`; });
  html += '</tr></thead><tbody>';
  rows.forEach(r => {
    html += '<tr>';
    columns.forEach(c => {
      const val = c.render ? c.render(r) : (r[c.field] || '—');
      html += `<td>${val}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody></table>';
  container.innerHTML = html;
}

const stdColumns = [
  { label: 'REQ ID', field: 'Req_ID', render: r => `<span class="mono">${r.Req_ID}</span>` },
  { label: 'Vị Trí', field: 'Role_Title' },
  { label: 'Phòng Ban', field: 'Department' },
  { label: 'Cấp Độ', field: 'Seniority', render: r => `<span class="tag">${r.Seniority}</span>` },
  { label: 'Trạng Thái', field: 'Req_Status', render: r => `<span class="status-badge ${statusClass(r.Req_Status)}">${r.Req_Status}</span>` },
  { label: 'Ưu Tiên', field: 'Priority', render: r => `<span class="priority-badge ${priorityClass(r.Priority)}">${r.Priority}</span>` },
  { label: 'Openings', field: 'Openings' },
  { label: 'Filled', field: 'Filled' },
  { label: 'Budget Max', field: 'Budget_Max', render: r => `<span class="budget-cell">${formatCurrency(r.Budget_Max)}</span>` },
  { label: 'Days Open', field: 'Days_Open', render: r => {
    if (r.Days_Open === 0 && r.Req_Status !== 'Open') return '—';
    const cls = slaStatus(r.Days_Open, r.SLA_Days);
    return `<span class="sla-indicator ${cls}">${r.Days_Open}d</span>`;
  }},
  { label: 'SLA', field: 'SLA_Days', render: r => `${r.SLA_Days}d` },
  { label: 'Pipeline', field: 'Pipeline_Count' },
  { label: 'Conversion', field: 'Conversion_to_Hire', render: r => formatPct(r.Conversion_to_Hire) },
];

// ── 6. TAB SYSTEM ───────────────────────────────────────────
let chartsInitialized = { overview: false, business: false, engineering: false, cost: false };
let allData = [];

function initTabs() {
  const btns = document.querySelectorAll('.tab-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      const tabId = 'tab-' + btn.dataset.tab;
      document.getElementById(tabId).classList.add('active');
      // Lazy-init charts for this tab
      const tabName = btn.dataset.tab;
      if (!chartsInitialized[tabName]) {
        renderTab(tabName, allData);
        chartsInitialized[tabName] = true;
      }
    });
  });
}

function renderTab(name, data) {
  switch (name) {
    case 'overview':    renderOverview(data); break;
    case 'business':    renderBusiness(data); break;
    case 'engineering': renderEngineering(data); break;
    case 'cost':        renderCost(data); break;
  }
}

// ── 7. KPI RENDERING ────────────────────────────────────────
function renderKPIs(data) {
  // Total Budget Max (sum of Budget_Max * Openings)
  const totalBudget = data.reduce((s, r) => s + r.Budget_Max * r.Openings, 0);
  document.getElementById('kpi-budget-value').textContent = formatCurrency(totalBudget);
  const activeBudget = data.filter(r => r.Req_Status !== 'Cancelled').reduce((s, r) => s + r.Budget_Max * r.Openings, 0);
  document.getElementById('kpi-budget-sub').innerHTML = `Đang hoạt động: <span class="highlight">${formatCurrency(activeBudget)}</span>`;

  // Openings vs Filled
  const totalOpenings = sumField(data, 'Openings');
  const totalFilled = sumField(data, 'Filled');
  document.getElementById('kpi-openings-value').textContent = `${totalFilled} / ${totalOpenings}`;
  document.getElementById('kpi-openings-sub').innerHTML = `${data.length} yêu cầu tuyển dụng`;

  // Fill Rate
  const fillRate = totalOpenings > 0 ? (totalFilled / totalOpenings * 100) : 0;
  document.getElementById('kpi-filled-value').textContent = formatPct(fillRate);
  const filledReqs = data.filter(r => r.Req_Status === 'Filled').length;
  document.getElementById('kpi-filled-sub').innerHTML = `<span class="highlight">${filledReqs}</span> yêu cầu đã hoàn thành`;

  // Avg Conversion to Hire
  const withPipeline = data.filter(r => r.Pipeline_Count > 0);
  const avgConv = avgField(withPipeline, 'Conversion_to_Hire');
  document.getElementById('kpi-conversion-value').textContent = formatPct(avgConv);
  const maxConv = Math.max(...data.map(r => r.Conversion_to_Hire));
  document.getElementById('kpi-conversion-sub').innerHTML = `Cao nhất: <span class="highlight">${formatPct(maxConv)}</span>`;
}

// ── 8. TAB: TỔNG QUAN CHUNG ────────────────────────────────
function renderOverview(data) {
  // Chart 1: Budget by Department
  const byDept = groupBy(data, 'Department');
  const deptLabels = Object.keys(byDept).sort();
  const deptBudgets = deptLabels.map(d => byDept[d].reduce((s, r) => s + r.Budget_Max * r.Openings, 0));

  new Chart(document.getElementById('budgetByDeptChart'), {
    type: 'bar',
    data: {
      labels: deptLabels,
      datasets: [{
        label: 'Tổng Budget Max',
        data: deptBudgets,
        backgroundColor: deptLabels.map((_, i) => COLOR_ARRAY[i % COLOR_ARRAY.length].bg),
        borderColor: deptLabels.map((_, i) => COLOR_ARRAY[i % COLOR_ARRAY.length].border),
        borderWidth: 1,
        borderRadius: 6,
        barPercentage: 0.7,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: gridOptions },
        y: { grid: gridOptions, beginAtZero: true, ticks: { callback: v => formatCurrency(v) } }
      },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => `Budget: ${formatCurrency(ctx.raw)}` } }
      }
    }
  });

  // Chart 2: Status Distribution (Doughnut)
  const byStatus = groupBy(data, 'Req_Status');
  const statusLabels = ['Open', 'Filled', 'On Hold', 'Cancelled'];
  const statusCounts = statusLabels.map(s => (byStatus[s] || []).length);
  const statusColors = [COLORS.blue.bg, COLORS.green.bg, COLORS.amber.bg, COLORS.red.bg];
  const statusBorders = [COLORS.blue.border, COLORS.green.border, COLORS.amber.border, COLORS.red.border];

  new Chart(document.getElementById('statusDistChart'), {
    type: 'doughnut',
    data: {
      labels: statusLabels,
      datasets: [{
        data: statusCounts,
        backgroundColor: statusColors,
        borderColor: statusBorders,
        borderWidth: 2,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: { position: 'bottom' },
        tooltip: { callbacks: { label: ctx => `${ctx.label}: ${ctx.raw} yêu cầu (${formatPct(ctx.raw / data.length * 100)})` } }
      }
    }
  });

  // Chart 3: Openings vs Filled by Department
  const deptOpenings = deptLabels.map(d => sumField(byDept[d], 'Openings'));
  const deptFilled = deptLabels.map(d => sumField(byDept[d], 'Filled'));

  new Chart(document.getElementById('openingsVsFilledChart'), {
    type: 'bar',
    data: {
      labels: deptLabels,
      datasets: [
        {
          label: 'Openings',
          data: deptOpenings,
          backgroundColor: COLORS.blue.bg,
          borderColor: COLORS.blue.border,
          borderWidth: 1,
          borderRadius: 4,
          barPercentage: 0.8,
          categoryPercentage: 0.7,
        },
        {
          label: 'Filled',
          data: deptFilled,
          backgroundColor: COLORS.green.bg,
          borderColor: COLORS.green.border,
          borderWidth: 1,
          borderRadius: 4,
          barPercentage: 0.8,
          categoryPercentage: 0.7,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: gridOptions },
        y: { grid: gridOptions, beginAtZero: true, ticks: { stepSize: 1 } }
      },
      plugins: {
        legend: { position: 'top' }
      }
    }
  });

  // Chart 4: Pipeline by Priority
  const byPriority = groupBy(data, 'Priority');
  const prioLabels = ['High', 'Medium', 'Low'];
  const prioPipeline = prioLabels.map(p => sumField(byPriority[p] || [], 'Pipeline_Count'));
  const prioOffers  = prioLabels.map(p => sumField(byPriority[p] || [], 'Offer_Count'));
  const prioHires   = prioLabels.map(p => sumField(byPriority[p] || [], 'Hires_Count'));

  new Chart(document.getElementById('pipelineByPriorityChart'), {
    type: 'bar',
    data: {
      labels: prioLabels,
      datasets: [
        { label: 'Pipeline', data: prioPipeline, backgroundColor: COLORS.purple.bg, borderColor: COLORS.purple.border, borderWidth: 1, borderRadius: 4 },
        { label: 'Offers', data: prioOffers, backgroundColor: COLORS.amber.bg, borderColor: COLORS.amber.border, borderWidth: 1, borderRadius: 4 },
        { label: 'Hires', data: prioHires, backgroundColor: COLORS.teal.bg, borderColor: COLORS.teal.border, borderWidth: 1, borderRadius: 4 },
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: gridOptions },
        y: { grid: gridOptions, beginAtZero: true }
      },
      plugins: { legend: { position: 'top' } }
    }
  });

  // Overview Table
  renderTable('overview-table-wrapper', data, stdColumns);
}

// ── 9. TAB: PHÁT TRIỂN KD & SẢN PHẨM ──────────────────────
function renderBusiness(data) {
  // Data Engineer roles (Business Analytics focus)
  const dataEngineers = data.filter(r => r.Role_Title === 'Data Engineer');
  const deLabels = dataEngineers.map(r => `${r.Req_ID} (${r.Seniority})`);
  const deBudgetMin = dataEngineers.map(r => r.Budget_Min);
  const deBudgetMax = dataEngineers.map(r => r.Budget_Max);

  new Chart(document.getElementById('bizAnalyticsBudgetChart'), {
    type: 'bar',
    data: {
      labels: deLabels,
      datasets: [
        { label: 'Budget Min', data: deBudgetMin, backgroundColor: COLORS.blue.bg, borderColor: COLORS.blue.border, borderWidth: 1, borderRadius: 4 },
        { label: 'Budget Max', data: deBudgetMax, backgroundColor: COLORS.teal.bg, borderColor: COLORS.teal.border, borderWidth: 1, borderRadius: 4 },
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: gridOptions, ticks: { callback: v => formatCurrency(v) } },
        y: { grid: { display: false } }
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${formatCurrency(ctx.raw)}` } }
      }
    }
  });

  // Product Owner & Design roles
  const productRoles = data.filter(r =>
    ['UX Researcher', 'Product Designer', 'Product Manager'].includes(r.Role_Title)
  );
  const prLabels = productRoles.map(r => `${r.Req_ID} ${r.Role_Title} (${r.Seniority})`);
  const prBudgetMin = productRoles.map(r => r.Budget_Min);
  const prBudgetMax = productRoles.map(r => r.Budget_Max);

  new Chart(document.getElementById('productDesignBudgetChart'), {
    type: 'bar',
    data: {
      labels: prLabels,
      datasets: [
        { label: 'Budget Min', data: prBudgetMin, backgroundColor: COLORS.purple.bg, borderColor: COLORS.purple.border, borderWidth: 1, borderRadius: 4 },
        { label: 'Budget Max', data: prBudgetMax, backgroundColor: COLORS.pink.bg, borderColor: COLORS.pink.border, borderWidth: 1, borderRadius: 4 },
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: gridOptions, ticks: { callback: v => formatCurrency(v) } },
        y: { grid: { display: false }, ticks: { font: { size: 10 } } }
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${formatCurrency(ctx.raw)}` } }
      }
    }
  });

  // R&D Info block
  const uxResearchers = data.filter(r => r.Role_Title === 'UX Researcher');
  const rdInfo = document.getElementById('rd-info');
  rdInfo.innerHTML = `<p>
    <strong>${uxResearchers.length} vị trí UX Researcher</strong> đang được theo dõi.
    Ngân sách dao động <strong>${formatCurrency(Math.min(...uxResearchers.map(r => r.Budget_Min)))} – ${formatCurrency(Math.max(...uxResearchers.map(r => r.Budget_Max)))}</strong>.
    Tổng pipeline: <strong>${sumField(uxResearchers, 'Pipeline_Count')} ứng viên</strong>.
  </p>`;

  const rdCols = [
    { label: 'REQ ID', render: r => `<span class="mono">${r.Req_ID}</span>` },
    { label: 'Vị Trí', field: 'Role_Title' },
    { label: 'Cấp Độ', render: r => `<span class="tag">${r.Seniority}</span>` },
    { label: 'Trạng Thái', render: r => `<span class="status-badge ${statusClass(r.Req_Status)}">${r.Req_Status}</span>` },
    { label: 'Budget Max', render: r => `<span class="budget-cell">${formatCurrency(r.Budget_Max)}</span>` },
    { label: 'Pipeline', field: 'Pipeline_Count' },
    { label: 'Offers', field: 'Offer_Count' },
  ];
  renderTable('rd-table-wrapper', uxResearchers, rdCols);

  // Project Management info
  const pmRoles = data.filter(r => r.Role_Title === 'Product Manager');
  const pmInfo = document.getElementById('pm-info');
  const pmFilled = pmRoles.filter(r => r.Req_Status === 'Filled');
  pmInfo.innerHTML = `<p>
    <strong>${pmRoles.length} vị trí Product Manager</strong> — 
    <strong>${pmFilled.length}</strong> đã hoàn thành, 
    <strong>${pmRoles.length - pmFilled.length}</strong> còn lại.
    Vị trí Lead có ngân sách lên tới <strong>${formatCurrency(Math.max(...pmRoles.map(r => r.Budget_Max)))}</strong>.
  </p>`;
  renderTable('pm-table-wrapper', pmRoles, rdCols);

  // Full table for business departments
  const businessDepts = ['Product', 'Marketing', 'Sales', 'Finance'];
  const businessData = data.filter(r => businessDepts.includes(r.Department));
  renderTable('business-table-wrapper', businessData, stdColumns);
}

// ── 10. TAB: KỸ THUẬT & VẬN HÀNH ───────────────────────────
function renderEngineering(data) {
  // SLA Compliance for Engineering (Open positions)
  const engOpen = data.filter(r => r.Department === 'Engineering' && r.Days_Open > 0);
  const allEngOps = data.filter(r => ['Engineering', 'Operations', 'Customer Success'].includes(r.Department) && r.Days_Open > 0);

  const slaLabels = allEngOps.map(r => `${r.Req_ID} ${r.Role_Title}`);
  const slaDaysData = allEngOps.map(r => r.SLA_Days);
  const daysOpenData = allEngOps.map(r => r.Days_Open);
  const slaBarColors = allEngOps.map(r => {
    const status = slaStatus(r.Days_Open, r.SLA_Days);
    if (status === 'breach') return COLORS.red.bg;
    if (status === 'warning') return COLORS.amber.bg;
    return COLORS.green.bg;
  });

  new Chart(document.getElementById('slaComplianceChart'), {
    type: 'bar',
    data: {
      labels: slaLabels,
      datasets: [
        {
          label: 'SLA Target (days)',
          data: slaDaysData,
          backgroundColor: 'rgba(255,255,255,0.08)',
          borderColor: 'rgba(255,255,255,0.2)',
          borderWidth: 1,
          borderRadius: 4,
          barPercentage: 0.9,
          categoryPercentage: 0.8,
        },
        {
          label: 'Days Open',
          data: daysOpenData,
          backgroundColor: slaBarColors,
          borderColor: allEngOps.map(r => {
            const s = slaStatus(r.Days_Open, r.SLA_Days);
            if (s === 'breach') return COLORS.red.border;
            if (s === 'warning') return COLORS.amber.border;
            return COLORS.green.border;
          }),
          borderWidth: 1,
          borderRadius: 4,
          barPercentage: 0.9,
          categoryPercentage: 0.8,
        }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: gridOptions, title: { display: true, text: 'Số ngày', color: '#8b92b0' } },
        y: { grid: { display: false }, ticks: { font: { size: 10 } } }
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.raw} ngày` } }
      }
    }
  });

  // Engineering Budget by Role
  const engData = data.filter(r => r.Department === 'Engineering');
  const engByRole = groupBy(engData, 'Role_Title');
  const engRoleLabels = Object.keys(engByRole);
  const engRoleBudgets = engRoleLabels.map(role => engByRole[role].reduce((s, r) => s + r.Budget_Max * r.Openings, 0));

  new Chart(document.getElementById('engBudgetChart'), {
    type: 'bar',
    data: {
      labels: engRoleLabels,
      datasets: [{
        label: 'Tổng Budget Max',
        data: engRoleBudgets,
        backgroundColor: [COLORS.teal.bg, COLORS.purple.bg, COLORS.blue.bg],
        borderColor: [COLORS.teal.border, COLORS.purple.border, COLORS.blue.border],
        borderWidth: 1,
        borderRadius: 6,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: gridOptions },
        y: { grid: gridOptions, beginAtZero: true, ticks: { callback: v => formatCurrency(v) } }
      },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => `Budget: ${formatCurrency(ctx.raw)}` } }
      }
    }
  });

  // QC Info
  const qcInfo = document.getElementById('qc-info');
  const engFilledCount = engData.filter(r => r.Req_Status === 'Filled').length;
  const engTotalPipeline = sumField(engData, 'Pipeline_Count');
  const engTotalOffers = sumField(engData, 'Offer_Count');
  qcInfo.innerHTML = `<p>
    Trong <strong>${engData.length} vị trí Engineering</strong>, 
    <strong>${engFilledCount}</strong> đã tuyển thành công. 
    Tổng pipeline: <strong>${engTotalPipeline}</strong> ứng viên, 
    <strong>${engTotalOffers}</strong> offers đã gửi.
    Tỷ lệ chuyển đổi trung bình: <strong>${formatPct(avgField(engData, 'Conversion_to_Hire'))}</strong>.
  </p>`;

  // QC Pipeline Chart (Engineering pipeline funnel)
  new Chart(document.getElementById('qcPipelineChart'), {
    type: 'doughnut',
    data: {
      labels: ['Pipeline', 'Offers', 'Hires'],
      datasets: [{
        data: [engTotalPipeline, engTotalOffers, sumField(engData, 'Hires_Count')],
        backgroundColor: [COLORS.purple.bg, COLORS.amber.bg, COLORS.teal.bg],
        borderColor: [COLORS.purple.border, COLORS.amber.border, COLORS.teal.border],
        borderWidth: 2,
        hoverOffset: 6,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: { position: 'bottom' },
      }
    }
  });

  // Operations Budget
  const opsData = data.filter(r => r.Department === 'Operations');
  const opsLabels = opsData.map(r => `${r.Req_ID} ${r.Role_Title} (${r.Seniority})`);

  new Chart(document.getElementById('opsBudgetChart'), {
    type: 'bar',
    data: {
      labels: opsLabels,
      datasets: [
        { label: 'Budget Min', data: opsData.map(r => r.Budget_Min), backgroundColor: COLORS.cyan.bg, borderColor: COLORS.cyan.border, borderWidth: 1, borderRadius: 4 },
        { label: 'Budget Max', data: opsData.map(r => r.Budget_Max), backgroundColor: COLORS.amber.bg, borderColor: COLORS.amber.border, borderWidth: 1, borderRadius: 4 },
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: gridOptions, ticks: { callback: v => formatCurrency(v) } },
        y: { grid: { display: false }, ticks: { font: { size: 10 } } }
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${formatCurrency(ctx.raw)}` } }
      }
    }
  });

  // Full table: Engineering + Operations + Customer Success
  const techDepts = ['Engineering', 'Operations', 'Customer Success'];
  const techData = data.filter(r => techDepts.includes(r.Department));
  renderTable('engineering-table-wrapper', techData, stdColumns);
}

// ── 11. TAB: PHÂN TÍCH CHI PHÍ ──────────────────────────────
function renderCost(data) {
  // Cost summary cards
  const totalBudget = data.reduce((s, r) => s + r.Budget_Max * r.Openings, 0);
  const cancelledReqs = data.filter(r => r.Req_Status === 'Cancelled');
  const cancelledBudget = cancelledReqs.reduce((s, r) => s + r.Budget_Max * r.Openings, 0);
  const activeReqs = data.filter(r => r.Req_Status !== 'Cancelled');
  const avgBudget = activeReqs.length > 0 ? activeReqs.reduce((s, r) => s + r.Budget_Max, 0) / activeReqs.length : 0;
  const wasteRate = totalBudget > 0 ? (cancelledBudget / totalBudget * 100) : 0;

  document.getElementById('cost-total-budget').textContent = formatCurrency(totalBudget);
  document.getElementById('cost-cancelled').textContent = formatCurrency(cancelledBudget);
  document.getElementById('cost-avg').textContent = formatCurrency(Math.round(avgBudget));
  document.getElementById('cost-utilization').textContent = formatPct(wasteRate);

  // Chart 1: Budget by Seniority (stacked by department)
  const seniorityLevels = ['Junior', 'Mid', 'Senior', 'Lead', 'Manager'];
  const departments = [...new Set(data.map(r => r.Department))].sort();
  const seniorityDatasets = departments.map((dept, i) => {
    const deptData = data.filter(r => r.Department === dept);
    return {
      label: dept,
      data: seniorityLevels.map(s => {
        const matching = deptData.filter(r => r.Seniority === s);
        return matching.reduce((sum, r) => sum + r.Budget_Max * r.Openings, 0);
      }),
      backgroundColor: COLOR_ARRAY[i % COLOR_ARRAY.length].bg,
      borderColor: COLOR_ARRAY[i % COLOR_ARRAY.length].border,
      borderWidth: 1,
      borderRadius: 3,
    };
  });

  new Chart(document.getElementById('budgetBySeniorityChart'), {
    type: 'bar',
    data: { labels: seniorityLevels, datasets: seniorityDatasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: gridOptions, stacked: true },
        y: { grid: gridOptions, stacked: true, beginAtZero: true, ticks: { callback: v => formatCurrency(v) } }
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${formatCurrency(ctx.raw)}` } }
      }
    }
  });

  // Chart 2: Cancelled Budget Waste (Doughnut)
  const cancelledByRole = groupBy(cancelledReqs, 'Role_Title');
  const cancelledLabels = Object.keys(cancelledByRole);
  const cancelledValues = cancelledLabels.map(role =>
    cancelledByRole[role].reduce((s, r) => s + r.Budget_Max * r.Openings, 0)
  );

  new Chart(document.getElementById('cancelledBudgetChart'), {
    type: 'doughnut',
    data: {
      labels: cancelledLabels.map(l => `${l} (Cancelled)`),
      datasets: [{
        data: cancelledValues,
        backgroundColor: [COLORS.red.bg, COLORS.amber.bg, COLORS.pink.bg, COLORS.purple.bg],
        borderColor: [COLORS.red.border, COLORS.amber.border, COLORS.pink.border, COLORS.purple.border],
        borderWidth: 2,
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: { position: 'bottom' },
        tooltip: { callbacks: { label: ctx => `${ctx.label}: ${formatCurrency(ctx.raw)}` } }
      }
    }
  });

  // Chart 3: Budget vs Days Open (Scatter)
  const openReqs = data.filter(r => r.Days_Open > 0);
  const scatterData = openReqs.map(r => ({
    x: r.Budget_Max,
    y: r.Days_Open,
    label: `${r.Req_ID} ${r.Role_Title}`,
  }));

  const highBudgetColor = COLORS.red.bg;
  const normalBudgetColor = COLORS.teal.bg;
  const pointColors = openReqs.map(r => r.Budget_Max > 80000 ? highBudgetColor : normalBudgetColor);
  const pointBorders = openReqs.map(r => r.Budget_Max > 80000 ? COLORS.red.border : COLORS.teal.border);

  new Chart(document.getElementById('budgetVsDaysChart'), {
    type: 'scatter',
    data: {
      datasets: [{
        label: 'Yêu cầu đang mở',
        data: scatterData,
        backgroundColor: pointColors,
        borderColor: pointBorders,
        borderWidth: 2,
        pointRadius: 8,
        pointHoverRadius: 12,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: gridOptions,
          title: { display: true, text: 'Budget Max', color: '#8b92b0' },
          ticks: { callback: v => formatCurrency(v) }
        },
        y: {
          grid: gridOptions,
          title: { display: true, text: 'Days Open', color: '#8b92b0' },
          beginAtZero: true,
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => {
              if (items.length) return items[0].raw.label;
              return '';
            },
            label: ctx => `Budget: ${formatCurrency(ctx.raw.x)} | Days: ${ctx.raw.y}`,
            afterLabel: ctx => ctx.raw.x > 80000 ? '⚠️ Ngân sách cao' : '',
          }
        }
      }
    }
  });

  // Cancelled positions table
  const cancelledCols = [
    { label: 'REQ ID', render: r => `<span class="mono">${r.Req_ID}</span>` },
    { label: 'Vị Trí', field: 'Role_Title' },
    { label: 'Phòng Ban', field: 'Department' },
    { label: 'Cấp Độ', render: r => `<span class="tag">${r.Seniority}</span>` },
    { label: 'Ưu Tiên', render: r => `<span class="priority-badge ${priorityClass(r.Priority)}">${r.Priority}</span>` },
    { label: 'Openings', field: 'Openings' },
    { label: 'Budget Min', render: r => formatCurrency(r.Budget_Min) },
    { label: 'Budget Max', render: r => `<span class="budget-cell">${formatCurrency(r.Budget_Max)}</span>` },
    { label: 'Tổng Lãng Phí', render: r => `<span style="color:var(--accent-red);font-weight:700">${formatCurrency(r.Budget_Max * r.Openings)}</span>` },
    { label: 'Pipeline', field: 'Pipeline_Count' },
    { label: 'Location', field: 'Location' },
  ];
  renderTable('cancelled-table-wrapper', cancelledReqs, cancelledCols);
}

// ── 12. INITIALIZATION ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setChartDefaults();

  // Set current date
  const now = new Date();
  document.getElementById('current-date').textContent = now.toLocaleDateString('vi-VN', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  // Parse data
  allData = parseCSV(CSV_RAW);

  // Render KPIs
  renderKPIs(allData);

  // Render initial tab (overview)
  renderOverview(allData);
  chartsInitialized.overview = true;

  // Init tab system
  initTabs();
});
