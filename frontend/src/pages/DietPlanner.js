// ── Diet & Exercise Planner Page ──────────────────────────────
import { appState } from '../utils/state.js';
import { showToast } from '../app.js';

export function renderDietPlanner(el) {
  const { pets } = appState;
  let activePet = 0;

  function render() {
    const p = pets[activePet];
    el.innerHTML = `
      <div class="section-header anim-fade-up">
        <h1>Diet & Exercise Planner</h1>
        <p>AI-personalized nutrition and fitness plans for your pets</p>
      </div>

      <div style="display:flex;gap:12px;margin-bottom:24px;" class="anim-fade-up delay-1">
        ${pets.map((pet, i) => `
          <button class="btn ${i===activePet?'btn-primary':'btn-outline'}" data-tab="${i}">${pet.emoji} ${pet.name}</button>
        `).join('')}
      </div>

      <div class="grid-2 anim-fade-up delay-2" style="margin-bottom:24px;">
        <!-- Nutrition plan -->
        <div class="glass-card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
            <span style="font-size:1.6rem;">🥗</span>
            <div>
              <div style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;">Nutrition Plan</div>
              <div style="font-size:.8rem;color:var(--text-secondary);">${p.name} · ${p.diet.type} Diet</div>
            </div>
            <span class="badge badge-purple" style="margin-left:auto;">AI Generated</span>
          </div>

          <div style="background:var(--bg-card2);border:1px solid var(--border);border-radius:var(--radius-md);padding:16px;margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
              <span style="font-size:.85rem;color:var(--text-secondary);">Daily Calories</span>
              <span style="font-weight:700;">${p.diet.calories} kcal</span>
            </div>
            <div class="progress-bar"><div class="progress-fill" style="width:72%;background:linear-gradient(90deg,var(--teal-500),var(--teal-300));"></div></div>
            <div style="font-size:.73rem;color:var(--text-muted);margin-top:4px;">72% of daily target consumed</div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:16px;">
            ${[['🍖','Protein','35%'],['🌾','Carbs','40%'],['🥑','Fats','25%']].map(([icon,label,pct]) => `
              <div style="text-align:center;background:var(--bg-card2);border:1px solid var(--border);border-radius:var(--radius-sm);padding:12px;">
                <div style="font-size:1.3rem;">${icon}</div>
                <div style="font-weight:700;font-size:.92rem;margin-top:4px;">${pct}</div>
                <div style="font-size:.72rem;color:var(--text-muted);">${label}</div>
              </div>`).join('')}
          </div>

          <div>
            <div style="font-size:.85rem;font-weight:600;margin-bottom:10px;color:var(--text-secondary);">🍽️ Meal Schedule</div>
            ${Array.from({length: p.diet.mealsPerDay}, (_,i) => `
              <div class="reminder-card" style="margin-bottom:8px;">
                <div class="reminder-icon">🥣</div>
                <div>
                  <div class="reminder-title">Meal ${i+1}</div>
                  <div class="reminder-time">${['7:00 AM','12:30 PM','6:00 PM'][i] || '8:00 PM'} · ${Math.round(p.diet.calories/p.diet.mealsPerDay)} kcal</div>
                </div>
                <span class="badge badge-teal">Scheduled</span>
              </div>`).join('')}
          </div>
        </div>

        <!-- Exercise plan -->
        <div class="glass-card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
            <span style="font-size:1.6rem;">🏃</span>
            <div>
              <div style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;">Exercise Plan</div>
              <div style="font-size:.8rem;color:var(--text-secondary);">${p.name} · Weekly Target</div>
            </div>
            <span class="badge badge-teal" style="margin-left:auto;">${p.vitals.activity}% done</span>
          </div>

          <div style="margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;font-size:.82rem;color:var(--text-muted);margin-bottom:6px;">
              <span>Weekly Progress</span><span>${p.vitals.activity}%</span>
            </div>
            <div class="progress-bar" style="height:12px;">
              <div class="progress-fill" style="width:${p.vitals.activity}%;"></div>
            </div>
          </div>

          ${[
            ['🚶','Daily Walk', p.species==='Dog'?'30 min':'15 min','Essential'],
            ['🎾','Playtime', p.species==='Dog'?'20 min':'10 min','Recommended'],
            ['🏊','Swimming/Enrichment','15 min','Optional'],
            ['🧩','Mental Stimulation','10 min','Essential'],
          ].map(([icon,act,dur,pri]) => `
            <div class="reminder-card" style="margin-bottom:8px;">
              <div class="reminder-icon">${icon}</div>
              <div>
                <div class="reminder-title">${act}</div>
                <div class="reminder-time">${dur} · ${pri}</div>
              </div>
              <button class="btn btn-outline btn-sm" style="flex-shrink:0;" onclick="this.textContent='✅';this.disabled=true;">Log</button>
            </div>`).join('')}

          <div class="alert alert-info" style="margin-top:14px;">
            <span>🧠</span>
            <span style="font-size:.83rem;">AI Tip: ${p.species==='Dog'
              ? 'Add one extra 20-min walk this week to reach your exercise target.'
              : 'Interactive toys can increase Luna\'s activity. Try feather wands twice daily.'
            }</span>
          </div>
        </div>
      </div>

      <!-- Weekly nutrition chart -->
      <div class="card anim-fade-up delay-4">
        <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:14px;">📊 Weekly Calorie Intake vs Target</h3>
        <canvas id="calorie-chart" height="160"></canvas>
      </div>
    `;

    // Tab events
    el.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => { activePet = +btn.dataset.tab; render(); });
    });

    // Calorie chart
    const ctx = document.getElementById('calorie-chart');
    if (ctx && window.Chart) {
      const target = p.diet.calories;
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
          datasets: [
            { label: 'Consumed', data: [target*.9,target*.95,target*1.02,target*.88,target*.93,target*1.1,target*.97].map(Math.round),
              backgroundColor: 'rgba(139,92,246,0.6)', borderRadius: 6 },
            { label: 'Target', data: Array(7).fill(target),
              type: 'line', borderColor: 'var(--teal-400)', borderDash: [5,5], pointRadius: 0, fill: false },
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#a0a8c0', font: { size: 11 } } } },
          scales: {
            x: { ticks: { color: '#606880' }, grid: { color: 'rgba(255,255,255,0.04)' } },
            y: { ticks: { color: '#606880' }, grid: { color: 'rgba(255,255,255,0.04)' } }
          }
        }
      });
    }
  }

  render();
}
