const $ = (s) => document.querySelector(s);
const state = { exprs: [], selected: 0, theme: localStorage.getItem('theme') || 'dark' };
document.documentElement.dataset.theme = state.theme;
$('#themeToggle').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = state.theme;
  localStorage.setItem('theme', state.theme);
});
document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.getElementById('panel-' + t.dataset.tab).classList.add('active');
  if (t.dataset.tab === 'conflicts') renderConflicts();
  if (t.dataset.tab === 'forecast') renderForecast();
}));

async function api(path, body) {
  const res = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return res.json();
}

$('#loadDemo').addEventListener('click', async () => {
  const r = await fetch('/api/demo').then(x => x.json());
  state.exprs = r.expressions.slice();
  renderExprs();
  if (state.exprs.length) selectExpr(0);
});

$('#addExpr').addEventListener('click', () => {
  const v = $('#newExpr').value.trim();
  if (!v) return;
  state.exprs.push(v);
  $('#newExpr').value = '';
  renderExprs();
  selectExpr(state.exprs.length - 1);
});

function renderExprs() {
  const list = $('#exprList');
  list.innerHTML = state.exprs.map((e, i) => `
    <div class="expr-item" data-i="${i}">
      <div class="head">
        <span>${escapeHtml(e)}</span>
        <button class="btn danger small" data-del="${i}">✕</button>
      </div>
    </div>
  `).join('');
  list.querySelectorAll('.expr-item').forEach(el => {
    el.addEventListener('click', (ev) => {
      if (ev.target.dataset.del !== undefined) return;
      selectExpr(parseInt(el.dataset.i, 10));
    });
  });
  list.querySelectorAll('[data-del]').forEach(b => {
    b.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const i = parseInt(b.dataset.del, 10);
      state.exprs.splice(i, 1);
      if (state.selected >= state.exprs.length) state.selected = Math.max(0, state.exprs.length - 1);
      renderExprs();
      if (state.exprs.length) selectExpr(state.selected);
      else $('#exprDetail').innerHTML = '';
    });
  });
}

async function selectExpr(i) {
  state.selected = i;
  const expr = state.exprs[i];
  const r = await api('/api/next', { expr, count: 8 });
  if (r.valid === false) {
    $('#exprDetail').innerHTML = `<span style="color:var(--bad)">${escapeHtml(r.error)}</span>`;
    return;
  }
  const v = await api('/api/validate', { expr });
  $('#exprDetail').innerHTML = `
    <strong>${escapeHtml(expr)}</strong><br>
    ${v.valid ? '<span style="color:var(--good)">valid</span>' : '<span style="color:var(--bad)">' + escapeHtml(v.error) + '</span>'}<br>
    Human: ${escapeHtml(r.human)}<br>
    Next runs:<br>${r.runs.map(x => new Date(x).toLocaleString()).join('<br>')}
  `;
}

async function renderConflicts() {
  if (state.exprs.length < 2) { $('#conflictList').innerHTML = '<div class="muted">Add at least 2 expressions</div>'; return; }
  const r = await api('/api/conflicts', { exprs: state.exprs });
  if (r.error) { $('#conflictList').textContent = r.error; return; }
  $('#conflictList').innerHTML = r.overlaps.length
    ? r.overlaps.map(o => `<div class="list-item"><div class="head"><span>${new Date(o.time).toLocaleString()}</span><span>${o.indices.map(i => state.exprs[i]).join(' + ')}</span></div></div>`).join('')
    : '<div class="muted">No overlaps in a 24h window</div>';
}

async function renderForecast() {
  if (state.exprs.length === 0) { $('#forecastGrid').innerHTML = '<div class="muted">Add expressions</div>'; return; }
  const r = await api('/api/forecast', { exprs: state.exprs });
  if (r.error) { $('#forecastGrid').textContent = r.error; return; }
  const grid = r.grid;
  let max = 1;
  for (const row of grid) for (const v of row) if (v > max) max = v;
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let html = '';
  for (let d = 0; d < 7; d++) {
    for (let h = 0; h < 24; h++) {
      const v = grid[d][h];
      const intensity = v / max;
      const alpha = 0.15 + intensity * 0.85;
      html += `<div class="cell" style="background: rgba(34,211,238,${alpha})" title="${days[d]} ${h}:00 — ${v} runs"><div class="n">${v || ''}</div></div>`;
    }
  }
  $('#forecastGrid').innerHTML = html;
}

function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('#newExpr').value = ''; });
