// ── Dashboard Page ─────────────────────────────────────────────
import { appState } from '../utils/state.js';
import { showToast } from '../app.js';

export function renderDashboard(el) {
  const { pets, reminders, aiInsights } = appState;
  const buddy = pets[0], luna = pets[1];

  el.innerHTML = `
    <div class="section-header anim-fade-up">
      <h1>Welcome back! 👋</h1>
      <p>Here's an overview of your pets' health today – <strong>Thursday, May 7, 2026</strong></p>
    </div>

    <!-- Top stat cards -->
    <div class="grid-4 anim-fade-up delay-1" style="margin-bottom:24px;">
      <div class="stat-card">
        <span class="stat-card-icon">🐾</span>
        <div class="stat-card-value">2</div>
        <div class="stat-card-label">Pets Registered</div>
        <div class="stat-card-change up">↑ All active</div>
      </div>
      <div class="stat-card">
        <span class="stat-card-icon">❤️</span>
        <div class="stat-card-value">83</div>
        <div class="stat-card-label">Avg Health Score</div>
        <div class="stat-card-change up">↑ +4 this week</div>
      </div>
      <div class="stat-card">
        <span class="stat-card-icon">💉</span>
        <div class="stat-card-value">5</div>
        <div class="stat-card-label">Reminders Due</div>
        <div class="stat-card-change down">⚠ 1 overdue</div>
      </div>
      <div class="stat-card">
        <span class="stat-card-icon">🧠</span>
        <div class="stat-card-value">5</div>
        <div class="stat-card-label">AI Alerts</div>
        <div class="stat-card-change down">⚠ Needs attention</div>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:24px;">
      <!-- Pet health cards -->
      <div class="card anim-fade-up delay-2">
        <h3 style="font-family:var(--font-display);font-size:1rem;margin-bottom:16px;color:var(--text-secondary);">🐾 My Pets</h3>
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${pets.map(p => `
            <div class="pet-card" id="pet-card-${p.id}">
              <div class="pet-avatar ${p.status}">${p.emoji}</div>
              <div style="flex:1;">
                <div class="pet-name">${p.name}</div>
                <div class="pet-breed">${p.breed} · ${p.age}</div>
                <div class="pet-health-bar" style="margin-top:8px;">
                  <div style="display:flex;justify-content:space-between;font-size:.75rem;color:var(--text-muted);margin-bottom:4px;">
                    <span>Health Score</span><span>${p.healthScore}/100</span>
                  </div>
                  <div class="progress-bar">
                    <div class="progress-fill" style="width:${p.healthScore}%;background:${p.healthScore>=80?'linear-gradient(90deg,var(--green-500),var(--teal-400))':'linear-gradient(90deg,var(--amber-400),var(--pink-400))'}"></div>
                  </div>
                </div>
              </div>
              <span class="badge ${p.status==='healthy'?'badge-green':'badge-amber'}">${p.status==='healthy'?'✅ Healthy':'⚠ Alert'}</span>
            </div>`).join('')}
        </div>
      </div>

      <!-- Activity Chart -->
      <div class="card anim-fade-up delay-3">
        <h3 style="font-family:var(--font-display);font-size:1rem;margin-bottom:16px;color:var(--text-secondary);">📊 Weekly Activity</h3>
        <canvas id="activity-chart" height="180"></canvas>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:24px;">
      <!-- Reminders -->
      <div class="card anim-fade-up delay-4">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
          <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);">🔔 Upcoming Reminders</h3>
          <span class="badge badge-red">5 due</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${reminders.map(r => `
            <div class="reminder-card" id="rem-${r.id}">
              <div class="reminder-icon">${r.icon}</div>
              <div>
                <div class="reminder-title">${r.title}</div>
                <div class="reminder-time">${r.time}</div>
              </div>
              <div class="reminder-status">
                <span class="badge ${r.urgency==='high'?'badge-red':r.urgency==='medium'?'badge-amber':'badge-teal'}">
                  ${r.urgency}
                </span>
              </div>
            </div>`).join('')}
        </div>
      </div>

      <!-- AI Insights preview -->
      <div class="card anim-fade-up delay-5">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
          <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);">🧠 AI Insights</h3>
          <span class="badge badge-purple">Live</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${aiInsights.slice(0,4).map(ins => `
            <div class="ai-insight">
              <span class="ai-insight-icon">${ins.icon}</span>
              <div>
                <div class="ai-insight-title">${ins.title}</div>
                <div class="ai-insight-body">${ins.body}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <!-- Health vitals mini -->
    <div class="card anim-fade-up delay-6" style="margin-bottom:24px;">
      <h3 style="font-family:var(--font-display);font-size:1rem;margin-bottom:16px;color:var(--text-secondary);">❤️ Today's Vitals</h3>
      <div class="grid-4">
        ${[
          { label: 'Buddy Heart Rate', val: '85 bpm', icon: '❤️', trend: 'Normal' },
          { label: 'Buddy Temp', val: '38.5°C', icon: '🌡️', trend: 'Normal' },
          { label: 'Luna Heart Rate', val: '140 bpm', icon: '❤️', trend: 'Elevated' },
          { label: 'Luna Temp', val: '39.2°C', icon: '🌡️', trend: 'Elevated' },
        ].map(v => `
          <div class="stat-card">
            <span class="stat-card-icon">${v.icon}</span>
            <div class="stat-card-value" style="font-size:1.4rem;">${v.val}</div>
            <div class="stat-card-label">${v.label}</div>
            <div class="stat-card-change ${v.trend==='Normal'?'up':'down'}">${v.trend==='Normal'?'✅':'⚠'} ${v.trend}</div>
          </div>`).join('')}
      </div>
    </div>
  `;

  // Activity chart
  const ctx = document.getElementById('activity-chart');
  if (ctx && window.Chart) {
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
        datasets: [
          {
            label: 'Buddy',
            data: [72, 80, 75, 88, 82, 90, 78],
            borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.12)',
            tension: 0.4, fill: true, pointRadius: 4, pointBackgroundColor: '#8b5cf6',
          },
          {
            label: 'Luna',
            data: [60, 55, 45, 50, 42, 48, 45],
            borderColor: '#14b8a6', backgroundColor: 'rgba(20,184,166,0.08)',
            tension: 0.4, fill: true, pointRadius: 4, pointBackgroundColor: '#14b8a6',
          }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#a0a8c0', font: { size: 11 } } } },
        scales: {
          x: { ticks: { color: '#606880' }, grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { ticks: { color: '#606880' }, grid: { color: 'rgba(255,255,255,0.04)' }, min: 0, max: 100 }
        }
      }
    });
  }

  // Click reminders
  el.querySelectorAll('.reminder-card').forEach(card => {
    card.addEventListener('click', () => showToast('⏰ Reminder marked for review!', 'info'));
  });
}
