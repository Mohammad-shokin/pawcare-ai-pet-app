// ============================================================
// PawCare AI – App Router & Shell
// ============================================================

import { renderSidebar, renderMobileNav } from './components/Sidebar.js';
import { renderLanding }     from './pages/Landing.js';
import { renderDashboard }   from './pages/Dashboard.js';
import { renderPetProfile }  from './pages/PetProfile.js';
import { renderHealthMonitor } from './pages/HealthMonitor.js';
import { renderVaccinations }  from './pages/Vaccinations.js';
import { renderDietPlanner }   from './pages/DietPlanner.js';
import { renderVetAssistance } from './pages/VetAssistance.js';
import { renderAIInsights }    from './pages/AIInsights.js';
import { appState }            from './utils/state.js';

// ── Page map ────────────────────────────────────────────────
const PAGES = {
  landing:    { render: renderLanding,       title: 'Home',          nav: false },
  dashboard:  { render: renderDashboard,     title: 'Dashboard',     nav: true  },
  pets:       { render: renderPetProfile,    title: 'My Pets',       nav: true  },
  health:     { render: renderHealthMonitor, title: 'Health Monitor',nav: true  },
  vaccines:   { render: renderVaccinations,  title: 'Vaccinations',  nav: true  },
  diet:       { render: renderDietPlanner,   title: 'Diet & Exercise',nav: true },
  vet:        { render: renderVetAssistance, title: 'Vet Assistance', nav: true  },
  ai:         { render: renderAIInsights,    title: 'AI Insights',   nav: true  },
};

const appEl = document.getElementById('app');
let currentPage = null;

// ── Navigate ─────────────────────────────────────────────────
export function navigate(pageId) {
  if (!PAGES[pageId]) return;
  appState.currentPage = pageId;
  currentPage = pageId;
  renderApp();
}

// ── Render shell ─────────────────────────────────────────────
function renderApp() {
  const page = PAGES[currentPage];
  const isLanding = currentPage === 'landing';

  if (isLanding) {
    appEl.innerHTML = `<div id="landing-root" class="page active"></div>`;
    renderLanding(document.getElementById('landing-root'), navigate);
    return;
  }

  appEl.innerHTML = `
    <div class="shell">
      <aside class="sidebar" id="sidebar"></aside>
      <div style="display:flex;flex-direction:column;min-height:100vh;flex:1;overflow:hidden;">
        <header class="top-header" id="top-header">
          <div class="header-title">${page.title}</div>
          <div class="header-right">
            <button class="notif-btn" id="notif-btn" aria-label="Notifications">
              🔔 <span class="notif-dot"></span>
            </button>
            <div class="header-avatar" title="Mohammad Shokin">👤</div>
          </div>
        </header>
        <main class="content-area page-enter" id="main-content"></main>
      </div>
    </div>
    <nav class="mobile-nav" id="mobile-nav"></nav>
  `;

  renderSidebar(document.getElementById('sidebar'), currentPage, navigate);
  renderMobileNav(document.getElementById('mobile-nav'), currentPage, navigate);
  page.render(document.getElementById('main-content'));

  // Notification button demo
  document.getElementById('notif-btn')?.addEventListener('click', () => {
    showToast('📋 3 reminders due today – check Vaccinations!', 'info');
  });
}

// ── Toast notification ────────────────────────────────────────
export function showToast(msg, type = 'info') {
  const colors = { info: 'var(--purple-500)', success: 'var(--green-500)',
    warning: 'var(--amber-400)', error: 'var(--red-500)' };
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed; bottom:24px; left:50%; transform:translateX(-50%) translateY(20px);
    background:var(--bg-card2); border:1px solid ${colors[type]};
    color:var(--text-primary); padding:14px 24px; border-radius:50px;
    font-size:.88rem; font-weight:500; z-index:9999; box-shadow:var(--shadow-lg);
    transition:all .35s; opacity:0; white-space:nowrap;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.style.opacity = '1'; toast.style.transform = 'translateX(-50%) translateY(0)'; });
  setTimeout(() => {
    toast.style.opacity = '0'; toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ── Boot ─────────────────────────────────────────────────────
navigate('landing');
