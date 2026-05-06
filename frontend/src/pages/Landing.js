// ── Landing Page ──────────────────────────────────────────────
export function renderLanding(el, navigate) {
  el.innerHTML = `
  <style>
    .landing { background: var(--grad-hero); min-height: 100vh; overflow-x: hidden; }

    /* Navbar */
    .ln-nav {
      display: flex; align-items: center; justify-content: space-between;
      padding: 20px 60px; position: sticky; top: 0; z-index: 100;
      background: rgba(8,11,20,0.85); backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border);
    }
    .ln-logo { display: flex; align-items: center; gap: 10px; font-family: var(--font-display);
      font-size: 1.4rem; font-weight: 800; }
    .ln-logo-icon { font-size: 1.8rem; animation: float 3s ease-in-out infinite; }
    .ln-logo-text { background: var(--grad-primary); -webkit-background-clip: text;
      -webkit-text-fill-color: transparent; background-clip: text; }
    .ln-nav-links { display: flex; gap: 6px; }
    .ln-nav-link { padding: 9px 18px; border-radius: 50px; font-size: 0.88rem; font-weight: 500;
      color: var(--text-secondary); transition: all 0.2s; cursor: pointer; }
    .ln-nav-link:hover { color: var(--purple-400); background: rgba(139,92,246,0.1); }

    /* Hero */
    .ln-hero {
      display: flex; align-items: center; gap: 60px;
      padding: 80px 60px; min-height: 88vh; flex-wrap: wrap;
    }
    .ln-hero-left { flex: 1; min-width: 300px; }
    .ln-hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(139,92,246,0.12); border: 1px solid rgba(139,92,246,0.3);
      padding: 8px 18px; border-radius: 50px; font-size: 0.82rem;
      color: var(--purple-300); margin-bottom: 28px; animation: fadeInUp 0.5s ease;
    }
    .ln-hero-title {
      font-family: var(--font-display); font-size: clamp(2.4rem,5vw,4rem);
      font-weight: 900; line-height: 1.12; margin-bottom: 24px;
      animation: fadeInUp 0.6s ease;
    }
    .ln-hero-title .grad { background: var(--grad-primary); -webkit-background-clip: text;
      -webkit-text-fill-color: transparent; background-clip: text; }
    .ln-hero-desc {
      font-size: 1.05rem; color: var(--text-secondary); max-width: 500px;
      line-height: 1.75; margin-bottom: 36px; animation: fadeInUp 0.7s ease;
    }
    .ln-hero-btns { display: flex; gap: 14px; flex-wrap: wrap; animation: fadeInUp 0.8s ease; }
    .ln-hero-right { flex: 1; min-width: 280px; display: flex; justify-content: center; }

    /* Hero visual card */
    .hero-visual {
      background: var(--grad-glass); border: 1px solid var(--border-2);
      border-radius: 28px; padding: 28px; width: 340px; max-width: 100%;
      box-shadow: var(--shadow-glow); animation: float 4s ease-in-out infinite;
    }
    .hero-pet-row { display: flex; align-items: center; gap: 14px; margin-bottom: 20px; }
    .hero-pet-icon { font-size: 3rem; }
    .hero-pet-name { font-family: var(--font-display); font-size: 1.2rem; font-weight: 700; }
    .hero-pet-breed { font-size: 0.8rem; color: var(--text-secondary); }
    .hero-score {
      background: rgba(34,197,94,0.12); border: 1px solid rgba(34,197,94,0.3);
      border-radius: 12px; padding: 14px; margin-bottom: 14px; text-align: center;
    }
    .hero-score-num { font-family: var(--font-display); font-size: 2.2rem; font-weight: 800; color: var(--green-400); }
    .hero-score-label { font-size: 0.78rem; color: var(--text-secondary); }
    .hero-vitals { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .hero-vital-item { background: var(--bg-card2); border-radius: 10px; padding: 10px;
      text-align: center; border: 1px solid var(--border); }
    .hero-vital-icon { font-size: 1.1rem; }
    .hero-vital-val { font-size: 0.9rem; font-weight: 700; color: var(--text-primary); margin-top: 2px; }
    .hero-vital-lbl { font-size: 0.7rem; color: var(--text-muted); }

    /* Stats strip */
    .ln-stats {
      display: flex; justify-content: center; gap: 60px; flex-wrap: wrap;
      padding: 40px 60px; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
      background: rgba(255,255,255,0.015);
    }
    .ln-stat { text-align: center; }
    .ln-stat-num { font-family: var(--font-display); font-size: 2.4rem; font-weight: 900;
      background: var(--grad-primary); -webkit-background-clip: text;
      -webkit-text-fill-color: transparent; background-clip: text; }
    .ln-stat-lbl { font-size: 0.85rem; color: var(--text-secondary); margin-top: 4px; }

    /* Features */
    .ln-section { padding: 80px 60px; }
    .ln-section-title { font-family: var(--font-display); font-size: 2.2rem; font-weight: 800;
      text-align: center; margin-bottom: 12px; }
    .ln-section-sub { text-align: center; color: var(--text-secondary); max-width: 550px;
      margin: 0 auto 48px; font-size: 0.95rem; line-height: 1.7; }
    .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 22px; }
    .feature-card {
      background: var(--grad-glass); border: 1px solid var(--border);
      border-radius: var(--radius-xl); padding: 28px; transition: all 0.3s;
    }
    .feature-card:hover { border-color: var(--border-2); transform: translateY(-4px); box-shadow: var(--shadow-glow); }
    .feature-icon { font-size: 2.4rem; margin-bottom: 16px; display: block; }
    .feature-title { font-family: var(--font-display); font-size: 1.05rem; font-weight: 700;
      margin-bottom: 8px; }
    .feature-desc { font-size: 0.86rem; color: var(--text-secondary); line-height: 1.65; }

    /* Tech stack */
    .tech-badges { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
    .tech-badge {
      background: var(--bg-card2); border: 1px solid var(--border-2);
      border-radius: var(--radius-md); padding: 12px 20px;
      font-size: 0.88rem; font-weight: 600; display: flex; align-items: center; gap: 8px;
      transition: all 0.25s;
    }
    .tech-badge:hover { background: rgba(139,92,246,0.12); border-color: var(--purple-500);
      transform: translateY(-2px); }

    /* CTA */
    .ln-cta {
      text-align: center; padding: 80px 60px;
      background: linear-gradient(135deg, rgba(109,40,217,0.12), rgba(13,148,136,0.08));
      border-top: 1px solid var(--border);
    }
    .ln-cta-title { font-family: var(--font-display); font-size: 2.4rem; font-weight: 900; margin-bottom: 16px; }
    .ln-cta-sub { color: var(--text-secondary); font-size: 1rem; margin-bottom: 36px; }

    /* Footer */
    .ln-footer {
      background: var(--bg-surface); border-top: 1px solid var(--border);
      padding: 28px 60px; display: flex; align-items: center;
      justify-content: space-between; flex-wrap: gap; gap: 12px;
    }
    .ln-footer-copy { color: var(--text-muted); font-size: 0.82rem; }

    @media (max-width: 768px) {
      .ln-nav { padding: 16px 20px; }
      .ln-nav-links { display: none; }
      .ln-hero { padding: 48px 20px; gap: 36px; }
      .ln-section { padding: 48px 20px; }
      .ln-stats { padding: 32px 20px; gap: 32px; }
      .ln-cta { padding: 48px 20px; }
      .ln-footer { padding: 20px; }
    }
  </style>

  <div class="landing">
    <!-- Navbar -->
    <nav class="ln-nav">
      <div class="ln-logo">
        <span class="ln-logo-icon">🐾</span>
        <span class="ln-logo-text">PawCare AI</span>
      </div>
      <div class="ln-nav-links">
        <span class="ln-nav-link" data-scroll="features">Features</span>
        <span class="ln-nav-link" data-scroll="tech">Tech Stack</span>
        <span class="ln-nav-link" data-scroll="scope">Future Scope</span>
      </div>
      <button class="btn btn-primary btn-sm" id="ln-launch-btn">🚀 Launch App</button>
    </nav>

    <!-- Hero -->
    <section class="ln-hero">
      <div class="ln-hero-left">
        <div class="ln-hero-badge">🏆 Patent Project — AI Pet Care Innovation</div>
        <h1 class="ln-hero-title">
          Smart Health Care<br/>for Your <span class="grad">Beloved Pets</span>
        </h1>
        <p class="ln-hero-desc">
          PawCare AI is an intelligent pet health management platform combining
          real-time monitoring, AI-powered recommendations, vaccination reminders,
          and emergency vet assistance — all in one beautiful app.
        </p>
        <div class="ln-hero-btns">
          <button class="btn btn-primary btn-lg" id="hero-launch-btn">🐾 Open Dashboard</button>
          <button class="btn btn-outline btn-lg" id="hero-pets-btn">View Pets</button>
        </div>
      </div>
      <div class="ln-hero-right">
        <div class="hero-visual">
          <div class="hero-pet-row">
            <span class="hero-pet-icon">🐕</span>
            <div>
              <div class="hero-pet-name">Buddy</div>
              <div class="hero-pet-breed">Golden Retriever · 3 yrs</div>
            </div>
            <span class="badge badge-green" style="margin-left:auto;">Healthy</span>
          </div>
          <div class="hero-score">
            <div class="hero-score-num anim-heartbeat">92</div>
            <div class="hero-score-label">Health Score / 100</div>
          </div>
          <div class="hero-vitals">
            <div class="hero-vital-item"><div class="hero-vital-icon">❤️</div><div class="hero-vital-val">85 bpm</div><div class="hero-vital-lbl">Heart Rate</div></div>
            <div class="hero-vital-item"><div class="hero-vital-icon">🌡️</div><div class="hero-vital-val">38.5°C</div><div class="hero-vital-lbl">Temperature</div></div>
            <div class="hero-vital-item"><div class="hero-vital-icon">⚖️</div><div class="hero-vital-val">28 kg</div><div class="hero-vital-lbl">Weight</div></div>
            <div class="hero-vital-item"><div class="hero-vital-icon">🏃</div><div class="hero-vital-val">78%</div><div class="hero-vital-lbl">Activity</div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <div class="ln-stats">
      <div class="ln-stat"><div class="ln-stat-num">50K+</div><div class="ln-stat-lbl">Pets Monitored</div></div>
      <div class="ln-stat"><div class="ln-stat-num">99.2%</div><div class="ln-stat-lbl">AI Accuracy</div></div>
      <div class="ln-stat"><div class="ln-stat-num">120+</div><div class="ln-stat-lbl">Partner Vets</div></div>
      <div class="ln-stat"><div class="ln-stat-num">4.9★</div><div class="ln-stat-lbl">App Rating</div></div>
    </div>

    <!-- Features -->
    <section class="ln-section" id="features">
      <h2 class="ln-section-title">Everything Your Pet Needs 🐾</h2>
      <p class="ln-section-sub">A complete AI-powered ecosystem for modern pet owners</p>
      <div class="features-grid">
        ${[
          ['🧠','AI Health Analysis','Machine learning models analyze vitals and behavior to detect anomalies and provide smart health recommendations.'],
          ['📊','Real-Time Dashboard','Interactive charts and widgets show pet vitals, activity scores, and health trends at a glance.'],
          ['💉','Vaccine Reminders','Never miss critical vaccinations with automated smart reminders and full immunization history tracking.'],
          ['🥗','Diet & Exercise Plans','AI-generated personalized diet and exercise plans tailored to your pet\'s breed, age, and health condition.'],
          ['🏥','Emergency Vet Access','Instant access to nearby emergency veterinary clinics with telehealth consultation support.'],
          ['🐾','Multi-Pet Profiles','Manage multiple pets with individual health records, medical histories, and customized care plans.'],
          ['⚠️','Anomaly Alerts','Real-time push alerts when abnormal health patterns are detected by the AI monitoring engine.'],
          ['📱','Mobile Responsive','Seamlessly accessible on any device — phone, tablet, or desktop.'],
        ].map(([icon, title, desc], i) => `
          <div class="feature-card anim-fade-up delay-${Math.min(i%6+1,6)}">
            <span class="feature-icon">${icon}</span>
            <div class="feature-title">${title}</div>
            <div class="feature-desc">${desc}</div>
          </div>`).join('')}
      </div>
    </section>

    <!-- Tech Stack -->
    <section class="ln-section" id="tech" style="padding-top:0;">
      <h2 class="ln-section-title">Modern Tech Stack 🛠️</h2>
      <p class="ln-section-sub">Built with industry-leading technologies for scalability and performance</p>
      <div class="tech-badges">
        ${[['⚛️','React.js'],['🐍','Python Flask'],['🍃','MongoDB'],['🐬','MySQL'],
           ['🤖','TensorFlow'],['📊','scikit-learn'],['🔗','REST API'],['☁️','Cloud Ready'],
           ['🎨','CSS3 Glassmorphism'],['📡','WebSocket']].map(([icon,name]) =>
          `<div class="tech-badge">${icon} ${name}</div>`).join('')}
      </div>
    </section>

    <!-- Future Scope -->
    <section class="ln-section" id="scope" style="padding-top:0;">
      <h2 class="ln-section-title">Future Scope & Innovation 🚀</h2>
      <p class="ln-section-sub">Where PawCare AI is headed next</p>
      <div class="features-grid">
        ${[
          ['📡','IoT Wearable Integration','Smart collar sensors streaming live vitals directly to the AI health engine.'],
          ['🧬','Genetic Health Profiling','DNA analysis to predict breed-specific health risks and customize care protocols.'],
          ['🤝','Telemedicine Marketplace','On-demand video consultations with certified veterinarians worldwide.'],
          ['🌍','Community Health Map','Crowd-sourced disease outbreak alerts and regional pet health statistics.'],
          ['🔐','Blockchain Records','Tamper-proof immutable health records stored on-chain for insurance and travel.'],
          ['🕹️','AR Pet Care Guide','Augmented reality tutorials for first aid, grooming, and health checks.'],
        ].map(([icon, title, desc]) => `
          <div class="feature-card">
            <span class="feature-icon">${icon}</span>
            <div class="feature-title">${title}</div>
            <div class="feature-desc">${desc}</div>
          </div>`).join('')}
      </div>
    </section>

    <!-- CTA -->
    <section class="ln-cta">
      <h2 class="ln-cta-title">Start Protecting Your Pet Today 🐾</h2>
      <p class="ln-cta-sub">Join thousands of pet owners using PawCare AI for smarter, healthier pets.</p>
      <button class="btn btn-primary btn-lg" id="cta-btn">🚀 Launch Dashboard</button>
    </section>

    <!-- Footer -->
    <footer class="ln-footer">
      <div class="ln-logo">
        <span class="ln-logo-icon" style="font-size:1.4rem;">🐾</span>
        <span class="ln-logo-text" style="font-size:1rem;">PawCare AI</span>
      </div>
      <div class="ln-footer-copy">© 2026 PawCare AI – Patent Project by Mohammad Shokin. Built for academic & portfolio use.</div>
    </footer>
  </div>
  `;

  // Button handlers
  ['ln-launch-btn','hero-launch-btn','cta-btn'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => navigate('dashboard'));
  });
  document.getElementById('hero-pets-btn')?.addEventListener('click', () => navigate('pets'));

  // Smooth scroll
  el.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}
