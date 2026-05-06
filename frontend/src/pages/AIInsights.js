// ── AI Insights Page ──────────────────────────────────────────
import { appState } from '../utils/state.js';
import { showToast } from '../app.js';

export function renderAIInsights(el) {
  const { aiInsights, pets } = appState;
  let scanning = false;

  el.innerHTML = `
    <div class="section-header anim-fade-up">
      <h1>AI Insights</h1>
      <p>Machine learning-powered health analysis and smart recommendations</p>
    </div>

    <!-- AI Status -->
    <div class="glass-card anim-fade-up delay-1" style="margin-bottom:24px;
      background:linear-gradient(135deg,rgba(109,40,217,0.15),rgba(13,148,136,0.1));">
      <div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap;">
        <div style="font-size:3.5rem;animation:float 3s ease-in-out infinite;">🧠</div>
        <div style="flex:1;">
          <div style="font-family:var(--font-display);font-size:1.3rem;font-weight:800;margin-bottom:6px;">
            PawCare AI Engine v2.4
          </div>
          <div style="font-size:.88rem;color:var(--text-secondary);margin-bottom:12px;">
            Powered by TensorFlow & scikit-learn · Trained on 500K+ pet health records · 99.2% accuracy
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <span class="badge badge-green">🟢 Online</span>
            <span class="badge badge-purple">🔄 Real-time Monitoring</span>
            <span class="badge badge-teal">📊 5 Active Insights</span>
          </div>
        </div>
        <button class="btn btn-primary" id="scan-btn">🔍 Run Full Analysis</button>
      </div>
    </div>

    <!-- Model stats -->
    <div class="grid-4 anim-fade-up delay-2" style="margin-bottom:24px;">
      ${[
        ['🎯','99.2%','AI Accuracy','Validated on test set'],
        ['📊','500K+','Training Records','Diverse pet dataset'],
        ['⚡','<2s','Analysis Time','Real-time inference'],
        ['🔄','Every 30s','Monitoring Cycle','Continuous scan'],
      ].map(([icon,val,label,sub]) => `
        <div class="stat-card">
          <span class="stat-card-icon">${icon}</span>
          <div class="stat-card-value" style="font-size:1.5rem;">${val}</div>
          <div class="stat-card-label">${label}</div>
          <div class="stat-card-change" style="color:var(--text-muted);">${sub}</div>
        </div>`).join('')}
    </div>

    <!-- Insights list -->
    <div class="card anim-fade-up delay-3" style="margin-bottom:24px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">
        <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);">🔍 Current AI Insights</h3>
        <span class="badge badge-purple">Live Analysis</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;" id="insights-list">
        ${aiInsights.map((ins, i) => `
          <div class="ai-insight anim-fade-up delay-${Math.min(i+1,6)}" style="
            border-color:${ins.severity==='danger'?'rgba(239,68,68,0.4)':ins.severity==='warning'?'rgba(251,191,36,0.3)':ins.severity==='success'?'rgba(34,197,94,0.3)':'rgba(139,92,246,0.25)'};">
            <span class="ai-insight-icon">${ins.icon}</span>
            <div style="flex:1;">
              <div class="ai-insight-title" style="color:${ins.severity==='danger'?'#fca5a5':ins.severity==='warning'?'var(--amber-300)':ins.severity==='success'?'var(--green-400)':'var(--purple-300)'};">
                ${ins.title}
              </div>
              <div class="ai-insight-body">${ins.body}</div>
            </div>
            <span class="badge ${ins.severity==='danger'?'badge-red':ins.severity==='warning'?'badge-amber':ins.severity==='success'?'badge-green':'badge-purple'}">
              ${ins.severity}
            </span>
          </div>`).join('')}
      </div>
    </div>

    <div class="grid-2 anim-fade-up delay-4" style="margin-bottom:24px;">
      <!-- Health Score Radar -->
      <div class="card">
        <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:14px;">📡 Health Radar – Buddy</h3>
        <canvas id="radar-chart" height="260"></canvas>
      </div>

      <!-- AI Recommendations -->
      <div class="card">
        <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:14px;">💡 Smart Recommendations</h3>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${[
            { icon:'🥕', title:'Add Fiber', desc:'Increase dietary fiber by 10% to improve Buddy\'s digestion. Try adding cooked vegetables.', action:'View Diet Plan' },
            { icon:'💧', title:'Hydration Check', desc:'Luna\'s water intake seems low. Ensure fresh water is available. Consider a pet fountain.', action:'Set Reminder' },
            { icon:'🌙', title:'Sleep Pattern', desc:'Buddy is more active at night than average. Consider a stricter feeding + play schedule.', action:'Adjust Schedule' },
            { icon:'🏃', title:'Exercise Boost', desc:'Increase Buddy\'s daily walk by 10 min to achieve the optimal weekly exercise goal.', action:'Log Activity' },
          ].map(r => `
            <div style="background:var(--bg-card2);border:1px solid var(--border);border-radius:var(--radius-md);padding:14px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
                <span style="font-size:1.3rem;">${r.icon}</span>
                <span style="font-weight:700;font-size:.9rem;">${r.title}</span>
              </div>
              <div style="font-size:.82rem;color:var(--text-secondary);margin-bottom:8px;">${r.desc}</div>
              <button class="btn btn-outline btn-sm rec-btn" data-act="${r.action}">${r.action} →</button>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <!-- ML model info -->
    <div class="card anim-fade-up delay-5">
      <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:16px;">🔬 AI Model Architecture</h3>
      <div class="grid-3" style="gap:14px;">
        ${[
          { icon:'🧬', name:'Anomaly Detector', type:'Isolation Forest', acc:'97.8%', desc:'Detects abnormal patterns in vitals data' },
          { icon:'📈', name:'Health Predictor', type:'LSTM Neural Net', acc:'99.1%', desc:'Forecasts 7-day health score trajectory' },
          { icon:'🍽️', name:'Diet Recommender', type:'Collaborative Filter', acc:'94.3%', desc:'Personalized nutrition plans by breed & age' },
          { icon:'🌡️', name:'Fever Classifier', type:'Random Forest', acc:'98.6%', desc:'Classifies temperature anomalies in real-time' },
          { icon:'🏃', name:'Activity Analyzer', type:'CNN + BiLSTM', acc:'96.2%', desc:'Analyzes movement patterns from wearable data' },
          { icon:'💊', name:'Med Reminder AI', type:'Rule + NLP Engine', acc:'99.9%', desc:'Smart scheduling with natural language alerts' },
        ].map(m => `
          <div style="background:var(--bg-card2);border:1px solid var(--border);border-radius:var(--radius-md);padding:16px;">
            <div style="font-size:1.6rem;margin-bottom:8px;">${m.icon}</div>
            <div style="font-weight:700;font-size:.9rem;margin-bottom:2px;">${m.name}</div>
            <div style="font-size:.75rem;color:var(--purple-400);margin-bottom:6px;">${m.type}</div>
            <div style="font-size:.78rem;color:var(--text-secondary);margin-bottom:8px;">${m.desc}</div>
            <span class="badge badge-green" style="font-size:.7rem;">${m.acc} acc</span>
          </div>`).join('')}
      </div>
    </div>
  `;

  // Radar chart
  const radarCtx = document.getElementById('radar-chart');
  if (radarCtx && window.Chart) {
    new Chart(radarCtx, {
      type: 'radar',
      data: {
        labels: ['Heart Health','Diet','Hydration','Exercise','Sleep','Immunity'],
        datasets: [
          { label: 'Buddy', data: [88,82,79,78,85,92],
            borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.18)',
            pointBackgroundColor: '#8b5cf6' },
          { label: 'Luna', data: [68,74,60,45,70,80],
            borderColor: '#14b8a6', backgroundColor: 'rgba(20,184,166,0.12)',
            pointBackgroundColor: '#14b8a6' },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#a0a8c0' } } },
        scales: { r: { min: 0, max: 100, ticks: { color: '#606880', stepSize: 25 },
          grid: { color: 'rgba(255,255,255,0.07)' }, pointLabels: { color: '#a0a8c0', font: { size: 11 } } } }
      }
    });
  }

  document.getElementById('scan-btn')?.addEventListener('click', () => {
    const btn = document.getElementById('scan-btn');
    btn.textContent = '⏳ Analyzing...'; btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✅ Analysis Complete'; btn.disabled = false;
      showToast('🧠 AI analysis complete – 5 insights generated!','success');
      setTimeout(() => btn.textContent = '🔍 Run Full Analysis', 2000);
    }, 2500);
  });

  el.querySelectorAll('.rec-btn').forEach(btn => {
    btn.addEventListener('click', () => showToast(`✅ "${btn.dataset.act}" action initiated!`,'info'));
  });
}
