// ── Vet Assistance Page ───────────────────────────────────────
import { showToast } from '../app.js';

export function renderVetAssistance(el) {
  el.innerHTML = `
    <div class="section-header anim-fade-up">
      <h1>Vet Assistance</h1>
      <p>Emergency veterinary contacts, telehealth, and first aid guides</p>
    </div>

    <!-- Emergency banner -->
    <div style="background:linear-gradient(135deg,rgba(239,68,68,0.15),rgba(220,38,38,0.08));
      border:1px solid rgba(239,68,68,0.35);border-radius:var(--radius-xl);padding:24px 28px;
      margin-bottom:24px;display:flex;align-items:center;gap:20px;" class="anim-fade-up delay-1">
      <span style="font-size:3rem;animation:heartbeat 1.5s ease-in-out infinite;">🚨</span>
      <div style="flex:1;">
        <div style="font-family:var(--font-display);font-size:1.2rem;font-weight:700;color:#fca5a5;margin-bottom:4px;">
          Emergency? Act Fast!
        </div>
        <div style="font-size:.88rem;color:var(--text-secondary);">
          If your pet is in distress, call emergency services immediately or use the button below.
        </div>
      </div>
      <button class="btn btn-danger btn-lg" id="sos-btn">🆘 SOS Emergency Call</button>
    </div>

    <div class="grid-2 anim-fade-up delay-2" style="margin-bottom:24px;">
      <!-- Nearby vets -->
      <div class="card">
        <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:16px;">📍 Nearby Veterinary Clinics</h3>
        ${[
          { name: 'PetCare Emergency Clinic', distance: '0.8 km', phone: '+91-9876-543210', rating: '4.9★', open: true },
          { name: 'Animal Health Centre',     distance: '1.4 km', phone: '+91-9876-000111', rating: '4.7★', open: true },
          { name: 'City Pet Hospital',        distance: '2.1 km', phone: '+91-9123-456789', rating: '4.8★', open: false },
          { name: 'Happy Paws Veterinary',    distance: '3.0 km', phone: '+91-9001-234567', rating: '4.6★', open: true },
        ].map(v => `
          <div class="reminder-card" style="margin-bottom:10px;">
            <div class="reminder-icon">🏥</div>
            <div style="flex:1;">
              <div class="reminder-title">${v.name}</div>
              <div class="reminder-time">📍 ${v.distance} · 📞 ${v.phone} · ${v.rating}</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;">
              <span class="badge ${v.open?'badge-green':'badge-red'}">${v.open?'Open':'Closed'}</span>
              <button class="btn btn-outline btn-sm" style="font-size:.73rem;padding:4px 10px;">Call</button>
            </div>
          </div>`).join('')}
      </div>

      <!-- Telehealth -->
      <div class="card">
        <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:16px;">💻 Telehealth Consultation</h3>
        <div class="alert alert-info" style="margin-bottom:16px;">
          <span>🟢</span> <span>3 vets available for instant video consultation right now</span>
        </div>
        ${[
          { name: 'Dr. Priya Sharma', spec: 'General Pet Health', exp: '8 yrs', avail: 'Available Now', emoji: '👩‍⚕️' },
          { name: 'Dr. Arjun Mehta',  spec: 'Animal Surgery & Ortho', exp: '12 yrs', avail: 'Available Now', emoji: '👨‍⚕️' },
          { name: 'Dr. Nadia Khan',   spec: 'Feline Specialist', exp: '6 yrs', avail: 'In 15 min', emoji: '👩‍⚕️' },
        ].map(doc => `
          <div style="background:var(--bg-card2);border:1px solid var(--border);border-radius:var(--radius-md);
            padding:14px;margin-bottom:10px;display:flex;align-items:center;gap:12px;transition:all .2s;"
            onmouseover="this.style.borderColor='var(--border-2)'"
            onmouseout="this.style.borderColor='var(--border)'">
            <div style="font-size:2.2rem;">${doc.emoji}</div>
            <div style="flex:1;">
              <div style="font-weight:700;font-size:.92rem;">${doc.name}</div>
              <div style="font-size:.78rem;color:var(--text-secondary);">${doc.spec} · ${doc.exp} exp</div>
              <div style="font-size:.75rem;color:var(--green-400);margin-top:2px;">🟢 ${doc.avail}</div>
            </div>
            <button class="btn btn-primary btn-sm consult-btn">📹 Consult</button>
          </div>`).join('')}
      </div>
    </div>

    <!-- First Aid Guide -->
    <div class="card anim-fade-up delay-3" style="margin-bottom:24px;">
      <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:16px;">🩹 First Aid Quick Guide</h3>
      <div class="grid-2" style="gap:12px;">
        ${[
          ['😮‍💨','Difficulty Breathing','Keep calm. Place in cool area. Do NOT muzzle. Rush to emergency vet.'],
          ['🤢','Vomiting / Diarrhea','Withhold food 12hrs. Ensure hydration. If blood present – emergency vet.'],
          ['🩸','Bleeding Wound','Apply firm pressure with clean cloth. Do not remove cloth. Go to vet.'],
          ['🌡️','High Fever (>40°C)','Apply cool wet towels to paws. Do NOT give human medication. See vet.'],
          ['⚡','Seizure','Clear surroundings. Do not restrain. Time the seizure. Call vet immediately.'],
          ['🧪','Poisoning','Do NOT induce vomiting without vet advice. Note substance. Emergency vet.'],
        ].map(([icon,title,tip]) => `
          <div style="background:var(--bg-card2);border:1px solid var(--border);border-radius:var(--radius-md);
            padding:14px;border-left:3px solid var(--red-500);">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
              <span style="font-size:1.2rem;">${icon}</span>
              <span style="font-weight:700;font-size:.9rem;">${title}</span>
            </div>
            <div style="font-size:.81rem;color:var(--text-secondary);line-height:1.55;">${tip}</div>
          </div>`).join('')}
      </div>
    </div>

    <!-- Book appointment -->
    <div class="card anim-fade-up delay-4">
      <h3 style="font-family:var(--font-display);font-size:1rem;color:var(--text-secondary);margin-bottom:16px;">📅 Book Appointment</h3>
      <form id="apt-form">
        <div class="grid-2" style="gap:14px;">
          <div class="form-group"><label>Select Pet</label>
            <select class="form-input"><option>🐕 Buddy</option><option>🐱 Luna</option></select>
          </div>
          <div class="form-group"><label>Clinic</label>
            <select class="form-input">
              <option>PetCare Emergency Clinic</option><option>Animal Health Centre</option>
              <option>City Pet Hospital</option>
            </select>
          </div>
          <div class="form-group"><label>Date</label><input type="date" class="form-input" /></div>
          <div class="form-group"><label>Time Slot</label>
            <select class="form-input">
              <option>9:00 AM</option><option>10:00 AM</option><option>11:00 AM</option>
              <option>2:00 PM</option><option>4:00 PM</option>
            </select>
          </div>
          <div class="form-group" style="grid-column:1/-1;"><label>Reason for Visit</label>
            <input class="form-input" placeholder="e.g. Annual checkup, vaccination, illness..." />
          </div>
        </div>
        <button type="submit" class="btn btn-primary">📅 Confirm Appointment</button>
      </form>
    </div>
  `;

  document.getElementById('sos-btn')?.addEventListener('click', () => {
    showToast('🚨 Emergency line connecting... +91-1800-PET-HELP','error');
  });
  document.getElementById('apt-form')?.addEventListener('submit', e => {
    e.preventDefault(); showToast('📅 Appointment booked! Confirmation sent.','success'); e.target.reset();
  });
  el.querySelectorAll('.consult-btn').forEach(btn => {
    btn.addEventListener('click', () => showToast('📹 Connecting to video consultation...','info'));
  });
}
