// ── Vaccinations Page ─────────────────────────────────────────
import { appState } from '../utils/state.js';
import { showToast } from '../app.js';

export function renderVaccinations(el) {
  const { pets } = appState;

  el.innerHTML = `
    <div class="section-header anim-fade-up">
      <h1>Vaccinations & Reminders</h1>
      <p>Track immunization schedules and never miss a critical vaccine</p>
    </div>

    <div class="alert alert-warning anim-fade-up delay-1" style="margin-bottom:24px;">
      <span>⚠️</span>
      <strong>Luna's FeLV vaccine is overdue!</strong> Schedule an appointment immediately.
    </div>

    <!-- Summary stats -->
    <div class="grid-4 anim-fade-up delay-2" style="margin-bottom:24px;">
      ${[
        ['💉','5','Total Vaccines','All Pets'],
        ['✅','3','Completed','Up to date'],
        ['🔔','1','Upcoming','Within 6 months'],
        ['⛔','1','Overdue','Action needed'],
      ].map(([icon,val,label,sub]) => `
        <div class="stat-card">
          <span class="stat-card-icon">${icon}</span>
          <div class="stat-card-value">${val}</div>
          <div class="stat-card-label">${label}</div>
          <div class="stat-card-change" style="color:var(--text-muted);">${sub}</div>
        </div>`).join('')}
    </div>

    <!-- Per-pet vaccine tables -->
    ${pets.map((p, pi) => `
      <div class="card anim-fade-up delay-${pi+3}" style="margin-bottom:20px;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;">
          <span style="font-size:1.8rem;">${p.emoji}</span>
          <div>
            <div style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;">${p.name}</div>
            <div style="font-size:.8rem;color:var(--text-secondary);">${p.breed}</div>
          </div>
          <button class="btn btn-primary btn-sm" style="margin-left:auto;" data-add="${p.id}">+ Add Vaccine</button>
        </div>
        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:.88rem;">
            <thead>
              <tr style="border-bottom:1px solid var(--border);">
                <th style="padding:10px 14px;color:var(--text-muted);font-weight:500;text-align:left;">Vaccine</th>
                <th style="padding:10px 14px;color:var(--text-muted);font-weight:500;text-align:left;">Last Given</th>
                <th style="padding:10px 14px;color:var(--text-muted);font-weight:500;text-align:left;">Next Due</th>
                <th style="padding:10px 14px;color:var(--text-muted);font-weight:500;text-align:left;">Status</th>
                <th style="padding:10px 14px;color:var(--text-muted);font-weight:500;text-align:left;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${p.vaccines.map(v => `
                <tr style="border-bottom:1px solid var(--border);transition:background .2s;"
                    onmouseover="this.style.background='var(--bg-hover)'"
                    onmouseout="this.style.background='transparent'">
                  <td style="padding:12px 14px;font-weight:600;">💉 ${v.name}</td>
                  <td style="padding:12px 14px;color:var(--text-secondary);">${v.date}</td>
                  <td style="padding:12px 14px;color:var(--text-secondary);">${v.next}</td>
                  <td style="padding:12px 14px;">
                    <span class="badge ${v.status==='done'?'badge-green':v.status==='upcoming'?'badge-amber':'badge-red'}">
                      ${v.status==='done'?'✅ Done':v.status==='upcoming'?'🔔 Upcoming':'⛔ Overdue'}
                    </span>
                  </td>
                  <td style="padding:12px 14px;">
                    <button class="btn btn-outline btn-sm" onclick="event.stopPropagation();">📅 Schedule</button>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`).join('')}

    <!-- Add reminder form -->
    <div class="card anim-fade-up delay-5">
      <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:18px;">🔔 Set Custom Reminder</h3>
      <form id="reminder-form">
        <div class="grid-2" style="gap:14px;">
          <div class="form-group">
            <label>Pet</label>
            <select class="form-input" id="rem-pet">
              ${pets.map(p => `<option value="${p.id}">${p.emoji} ${p.name}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Reminder Type</label>
            <select class="form-input" id="rem-type">
              <option>Vaccination</option><option>Deworming</option><option>Flea Treatment</option>
              <option>Vet Checkup</option><option>Grooming</option><option>Medication</option>
            </select>
          </div>
          <div class="form-group">
            <label>Date & Time</label>
            <input type="datetime-local" class="form-input" id="rem-datetime" />
          </div>
          <div class="form-group">
            <label>Notes</label>
            <input class="form-input" placeholder="Optional notes..." id="rem-notes" />
          </div>
        </div>
        <button type="submit" class="btn btn-primary" style="margin-top:4px;">🔔 Set Reminder</button>
      </form>
    </div>
  `;

  document.getElementById('reminder-form')?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('🔔 Reminder set successfully!','success');
    e.target.reset();
  });

  el.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', () => showToast('💉 Add vaccine feature opening...','info'));
  });
}
