// ── Health Monitor Page ────────────────────────────────────────
import { appState } from '../utils/state.js';
import { showToast } from '../app.js';

export function renderHealthMonitor(el) {
  const { pets } = appState;

  el.innerHTML = `
    <div class="section-header anim-fade-up">
      <h1>Health Monitor</h1>
      <p>Real-time vitals tracking and AI-powered health anomaly detection</p>
    </div>

    <!-- Live status bar -->
    <div class="alert alert-info anim-fade-up delay-1" style="margin-bottom:24px;">
      <span>🟢</span>
      <span>AI monitoring is <strong>active</strong> — scanning vitals every 30 seconds. Last update: <strong>2 min ago</strong></span>
    </div>

    <!-- Vitals charts -->
    <div class="grid-2 anim-fade-up delay-2" style="margin-bottom:24px;">
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);">❤️ Heart Rate – 7 Day Trend</h3>
          <span class="badge badge-green">Normal</span>
        </div>
        <canvas id="hr-chart" height="180"></canvas>
      </div>
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);">🌡️ Temperature Trend</h3>
          <span class="badge badge-amber">Watch Luna</span>
        </div>
        <canvas id="temp-chart" height="180"></canvas>
      </div>
    </div>

    <div class="grid-2 anim-fade-up delay-3" style="margin-bottom:24px;">
      <div class="card">
        <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:14px;">🏃 Activity Levels</h3>
        <canvas id="activity-bar-chart" height="180"></canvas>
      </div>
      <div class="card">
        <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:14px;">⚖️ Weight History</h3>
        <canvas id="weight-chart" height="180"></canvas>
      </div>
    </div>

    <!-- Alert panel -->
    <div class="card anim-fade-up delay-4" style="margin-bottom:24px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">
        <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);">⚠️ Health Alerts</h3>
        <button class="btn btn-outline btn-sm" id="clear-alerts">Clear All</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        ${[
          { icon:'⚠️', type:'warning', title:'Luna – Elevated Temperature', body:'Luna\'s temp (39.2°C) is above normal range. Monitor closely and consult a vet if it persists.', time:'2 hrs ago' },
          { icon:'📉', type:'warning', title:'Luna – Low Activity Detected', body:'Activity score dropped to 45% — 30% below average. Possible lethargy or pain.', time:'1 day ago' },
          { icon:'✅', type:'success', title:'Buddy – Heart Rate Normal', body:'Buddy\'s resting HR is 85 bpm — within healthy range for Golden Retrievers.', time:'3 hrs ago' },
          { icon:'💊', type:'info', title:'Flea Treatment Due', body:'Buddy\'s monthly flea treatment is due today. Mark as complete after administration.', time:'Today' },
        ].map(a => `
          <div class="alert alert-${a.type}" style="flex-direction:column;align-items:flex-start;gap:6px;">
            <div style="display:flex;width:100%;justify-content:space-between;align-items:center;">
              <strong>${a.icon} ${a.title}</strong>
              <span style="font-size:.73rem;color:var(--text-muted);">${a.time}</span>
            </div>
            <div style="font-size:.85rem;opacity:.85;">${a.body}</div>
          </div>`).join('')}
      </div>
    </div>

    <!-- Pet vitals table -->
    <div class="card anim-fade-up delay-5">
      <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:16px;">📋 Live Vitals Summary</h3>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:.88rem;">
          <thead>
            <tr style="border-bottom:1px solid var(--border);text-align:left;">
              <th style="padding:10px 14px;color:var(--text-muted);font-weight:500;">Pet</th>
              <th style="padding:10px 14px;color:var(--text-muted);font-weight:500;">❤️ Heart Rate</th>
              <th style="padding:10px 14px;color:var(--text-muted);font-weight:500;">🌡️ Temp</th>
              <th style="padding:10px 14px;color:var(--text-muted);font-weight:500;">⚖️ Weight</th>
              <th style="padding:10px 14px;color:var(--text-muted);font-weight:500;">🏃 Activity</th>
              <th style="padding:10px 14px;color:var(--text-muted);font-weight:500;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${pets.map(p => `
              <tr style="border-bottom:1px solid var(--border);transition:background .2s;" onmouseover="this.style.background='var(--bg-hover)'" onmouseout="this.style.background='transparent'">
                <td style="padding:12px 14px;"><span style="font-size:1.2rem;">${p.emoji}</span> <strong>${p.name}</strong></td>
                <td style="padding:12px 14px;">${p.vitals.heartRate} bpm</td>
                <td style="padding:12px 14px;">${p.vitals.temp}°C</td>
                <td style="padding:12px 14px;">${p.vitals.weight} kg</td>
                <td style="padding:12px 14px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <div class="progress-bar" style="width:80px;"><div class="progress-fill" style="width:${p.vitals.activity}%;"></div></div>
                    <span>${p.vitals.activity}%</span>
                  </div>
                </td>
                <td style="padding:12px 14px;">
                  <span class="badge ${p.status==='healthy'?'badge-green':'badge-amber'}">${p.status==='healthy'?'✅ Healthy':'⚠ Alert'}</span>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Render charts
  renderHealthCharts();

  document.getElementById('clear-alerts')?.addEventListener('click', () => showToast('🗑️ Alerts cleared','success'));
}

function renderHealthCharts() {
  const chartOpts = (minY, maxY) => ({
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#a0a8c0', font: { size: 11 } } } },
    scales: {
      x: { ticks: { color: '#606880' }, grid: { color: 'rgba(255,255,255,0.04)' } },
      y: { min: minY, max: maxY, ticks: { color: '#606880' }, grid: { color: 'rgba(255,255,255,0.04)' } }
    }
  });
  const labels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

  const hrCtx = document.getElementById('hr-chart');
  if (hrCtx && window.Chart) {
    new Chart(hrCtx, { type: 'line', data: { labels, datasets: [
      { label: 'Buddy (bpm)', data: [82,85,83,88,85,84,85], borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.1)', tension: 0.4, fill: true },
      { label: 'Luna (bpm)',  data: [138,142,140,145,143,140,144], borderColor: '#14b8a6', backgroundColor: 'rgba(20,184,166,0.07)', tension: 0.4, fill: true },
    ]}, options: chartOpts(60, 180) });
  }

  const tempCtx = document.getElementById('temp-chart');
  if (tempCtx && window.Chart) {
    new Chart(tempCtx, { type: 'line', data: { labels, datasets: [
      { label: 'Buddy (°C)', data: [38.3,38.5,38.4,38.6,38.5,38.5,38.5], borderColor: '#f472b6', tension: 0.4 },
      { label: 'Luna (°C)',  data: [38.8,39.0,39.2,39.4,39.2,39.3,39.2], borderColor: '#fbbf24', tension: 0.4 },
    ]}, options: chartOpts(37.5, 40.5) });
  }

  const actCtx = document.getElementById('activity-bar-chart');
  if (actCtx && window.Chart) {
    new Chart(actCtx, { type: 'bar', data: { labels, datasets: [
      { label: 'Buddy', data: [72,80,75,88,82,90,78], backgroundColor: 'rgba(139,92,246,0.65)', borderRadius: 6 },
      { label: 'Luna',  data: [60,55,45,50,42,48,45], backgroundColor: 'rgba(20,184,166,0.55)', borderRadius: 6 },
    ]}, options: chartOpts(0, 110) });
  }

  const wgtCtx = document.getElementById('weight-chart');
  if (wgtCtx && window.Chart) {
    new Chart(wgtCtx, { type: 'line', data: { labels: ['Jan','Feb','Mar','Apr','May'], datasets: [
      { label: 'Buddy (kg)', data: [27.0,27.4,27.8,28.1,28.0], borderColor: '#8b5cf6', tension: 0.3, fill: false },
      { label: 'Luna (kg)',  data: [4.0,4.1,4.2,4.2,4.2], borderColor: '#14b8a6', tension: 0.3, fill: false },
    ]}, options: chartOpts(0, 35) });
  }
}
