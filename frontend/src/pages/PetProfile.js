// ── Pet Profile Page ──────────────────────────────────────────
import { appState } from '../utils/state.js';
import { showToast } from '../app.js';

export function renderPetProfile(el) {
  const { pets } = appState;
  let active = 0;

  function renderContent() {
    const p = pets[active];
    el.innerHTML = `
      <div class="section-header anim-fade-up">
        <h1>My Pets</h1>
        <p>Manage profiles, health records, and details for all your pets</p>
      </div>

      <!-- Pet selector tabs -->
      <div style="display:flex;gap:12px;margin-bottom:28px;" class="anim-fade-up delay-1">
        ${pets.map((pet, i) => `
          <button class="btn ${i===active?'btn-primary':'btn-outline'}" id="pet-tab-${i}">
            ${pet.emoji} ${pet.name}
          </button>`).join('')}
        <button class="btn btn-outline" id="add-pet-btn">+ Add Pet</button>
      </div>

      <div class="grid-2 anim-fade-up delay-2" style="margin-bottom:24px;">
        <!-- Profile card -->
        <div class="glass-card">
          <div style="display:flex;align-items:center;gap:20px;margin-bottom:24px;">
            <div class="pet-avatar ${p.status}" style="width:90px;height:90px;font-size:3.2rem;">${p.emoji}</div>
            <div>
              <div style="font-family:var(--font-display);font-size:1.6rem;font-weight:800;">${p.name}</div>
              <div style="color:var(--text-secondary);margin-bottom:8px;">${p.breed}</div>
              <span class="badge ${p.status==='healthy'?'badge-green':'badge-amber'}">${p.status==='healthy'?'✅ Healthy':'⚠ Needs Attention'}</span>
            </div>
          </div>

          <div class="grid-2" style="gap:14px;">
            ${[
              ['Species', p.species],['Age', p.age],['Weight', p.weight],
              ['Date of Birth', p.dob],['Color/Coat', p.color],['Microchip', p.microchip],
              ['Owner', p.owner],['Diet Type', p.diet.type],
            ].map(([k,v]) => `
              <div style="background:var(--bg-card2);border:1px solid var(--border);border-radius:var(--radius-sm);padding:12px;">
                <div style="font-size:.73rem;color:var(--text-muted);margin-bottom:3px;">${k}</div>
                <div style="font-size:.9rem;font-weight:600;">${v}</div>
              </div>`).join('')}
          </div>

          <div style="margin-top:20px;display:flex;gap:10px;">
            <button class="btn btn-primary btn-sm" id="edit-pet-btn">✏️ Edit Profile</button>
            <button class="btn btn-outline btn-sm" id="export-btn">📥 Export Records</button>
          </div>
        </div>

        <!-- Health score + vitals -->
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="glass-card">
            <div style="font-family:var(--font-display);font-size:.95rem;color:var(--text-secondary);margin-bottom:12px;">⚕️ Overall Health Score</div>
            <div style="display:flex;align-items:center;gap:20px;">
              <div style="position:relative;width:100px;height:100px;">
                <canvas id="health-donut" width="100" height="100"></canvas>
                <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
                  font-family:var(--font-display);font-size:1.5rem;font-weight:800;
                  color:${p.healthScore>=80?'var(--green-400)':'var(--amber-400)'};">
                  ${p.healthScore}
                </div>
              </div>
              <div style="flex:1;">
                <div class="progress-bar" style="margin-bottom:8px;"><div class="progress-fill" style="width:${p.healthScore}%;"></div></div>
                <div style="font-size:.83rem;color:var(--text-secondary);">${p.healthScore>=80?'Great condition! Keep maintaining the care routine.':'Moderate – some areas need improvement.'}</div>
              </div>
            </div>
          </div>

          <div class="glass-card">
            <div style="font-family:var(--font-display);font-size:.95rem;color:var(--text-secondary);margin-bottom:14px;">🩺 Current Vitals</div>
            <div class="grid-2" style="gap:10px;">
              ${[
                ['❤️','Heart Rate',`${p.vitals.heartRate} bpm`],
                ['🌡️','Temperature',`${p.vitals.temp}°C`],
                ['⚖️','Weight',`${p.vitals.weight} kg`],
                ['🏃','Activity',`${p.vitals.activity}%`],
              ].map(([icon,label,val]) => `
                <div style="background:var(--bg-card2);border:1px solid var(--border);border-radius:var(--radius-sm);padding:12px;text-align:center;">
                  <div style="font-size:1.3rem;">${icon}</div>
                  <div style="font-size:.88rem;font-weight:700;margin-top:4px;">${val}</div>
                  <div style="font-size:.72rem;color:var(--text-muted);">${label}</div>
                </div>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Medical history -->
      <div class="card anim-fade-up delay-3" style="margin-bottom:24px;">
        <h3 style="font-family:var(--font-display);font-size:1rem;margin-bottom:18px;color:var(--text-secondary);">📋 Medical History</h3>
        <div class="timeline">
          ${[
            { date: 'Apr 2026', title: 'Annual Checkup', note: 'All vitals normal. Weight increased by 0.5kg. Vet recommended increased exercise.' },
            { date: 'Jan 2026', title: 'DHPP Vaccination', note: 'Booster administered. No adverse reactions. Next due Sep 2026.' },
            { date: 'Nov 2025', title: 'Skin Allergy Treatment', note: 'Mild allergic reaction to new food brand. Switched diet and prescribed antihistamines.' },
            { date: 'Aug 2025', title: 'Dental Cleaning', note: 'Professional dental scaling done. No cavities found. Good oral hygiene.' },
          ].map(item => `
            <div class="timeline-item">
              <div class="timeline-date">${item.date}</div>
              <div class="timeline-title">${item.title}</div>
              <div class="timeline-content">${item.note}</div>
            </div>`).join('')}
        </div>
      </div>
    `;

    // Tab events
    pets.forEach((_, i) => {
      document.getElementById(`pet-tab-${i}`)?.addEventListener('click', () => { active = i; renderContent(); });
    });
    document.getElementById('add-pet-btn')?.addEventListener('click', () => showAddPetModal(el, renderContent));
    document.getElementById('edit-pet-btn')?.addEventListener('click', () => showToast('✏️ Edit profile coming soon!','info'));
    document.getElementById('export-btn')?.addEventListener('click', () => showToast('📥 Records exported successfully!','success'));

    // Donut chart
    const donutCtx = document.getElementById('health-donut');
    if (donutCtx && window.Chart) {
      new Chart(donutCtx, {
        type: 'doughnut',
        data: { datasets: [{ data: [p.healthScore, 100-p.healthScore],
          backgroundColor: [p.healthScore>=80?'#22c55e':'#fbbf24','rgba(255,255,255,0.06)'],
          borderWidth: 0, hoverOffset: 0 }] },
        options: { cutout: '78%', plugins: { legend: { display: false } }, animation: { duration: 800 } }
      });
    }
  }

  renderContent();
}

function showAddPetModal(parentEl, onClose) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <div class="modal-title">🐾 Add New Pet</div>
        <div class="modal-close" id="close-modal">✕</div>
      </div>
      <form id="add-pet-form">
        <div class="grid-2" style="gap:12px;">
          <div class="form-group"><label>Pet Name</label><input class="form-input" placeholder="e.g. Max" required /></div>
          <div class="form-group"><label>Species</label>
            <select class="form-input"><option>Dog</option><option>Cat</option><option>Bird</option><option>Rabbit</option></select>
          </div>
          <div class="form-group"><label>Breed</label><input class="form-input" placeholder="e.g. Labrador" /></div>
          <div class="form-group"><label>Date of Birth</label><input type="date" class="form-input" /></div>
          <div class="form-group"><label>Weight (kg)</label><input type="number" class="form-input" placeholder="e.g. 5.2" /></div>
          <div class="form-group"><label>Color / Coat</label><input class="form-input" placeholder="e.g. Brown" /></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:8px;justify-content:center;">✅ Save Pet</button>
      </form>
    </div>`;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('open'));
  overlay.querySelector('#close-modal').addEventListener('click', () => {
    overlay.classList.remove('open'); setTimeout(() => overlay.remove(), 300);
  });
  overlay.querySelector('#add-pet-form').addEventListener('submit', e => {
    e.preventDefault();
    overlay.classList.remove('open'); setTimeout(() => overlay.remove(), 300);
    showToast('🐾 New pet profile created!','success');
  });
}
