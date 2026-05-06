// ── Sidebar component ─────────────────────────────────────────
const NAV = [
  { id: 'dashboard', icon: '📊', label: 'Dashboard'      },
  { id: 'pets',      icon: '🐾', label: 'My Pets'        },
  { id: 'health',    icon: '❤️', label: 'Health Monitor' },
  { id: 'vaccines',  icon: '💉', label: 'Vaccinations'   },
  { id: 'diet',      icon: '🥗', label: 'Diet & Exercise'},
  { id: 'vet',       icon: '🏥', label: 'Vet Assistance' },
  { id: 'ai',        icon: '🧠', label: 'AI Insights'    },
];

export function renderSidebar(el, active, navigate) {
  el.innerHTML = `
    <div class="sidebar-logo">
      <span class="logo-icon anim-float">🐾</span>
      <div>
        <div class="logo-text">PawCare AI</div>
        <div class="logo-sub">Smart Pet Health Platform</div>
      </div>
    </div>
    <nav style="flex:1;">
      ${NAV.map((n, i) => `
        <div class="nav-item ${active === n.id ? 'active' : ''} anim-fade-up delay-${Math.min(i+1,6)}"
             data-page="${n.id}" role="button" tabindex="0">
          <span class="nav-icon">${n.icon}</span>
          <span>${n.label}</span>
          ${n.id === 'ai' ? '<span class="badge badge-purple" style="margin-left:auto;padding:2px 8px;">New</span>' : ''}
        </div>`).join('')}
    </nav>
    <div class="sidebar-bottom">
      <div class="nav-item" id="back-home" data-page="landing" role="button">
        <span class="nav-icon">🏠</span> <span>Home</span>
      </div>
    </div>
  `;
  el.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.page));
    btn.addEventListener('keydown', e => { if (e.key === 'Enter') navigate(btn.dataset.page); });
  });
}

export function renderMobileNav(el, active, navigate) {
  const mobileItems = [
    { id: 'dashboard', icon: '📊', label: 'Home'    },
    { id: 'pets',      icon: '🐾', label: 'Pets'    },
    { id: 'health',    icon: '❤️', label: 'Health'  },
    { id: 'vaccines',  icon: '💉', label: 'Vaccines'},
    { id: 'ai',        icon: '🧠', label: 'AI'      },
  ];
  el.innerHTML = mobileItems.map(n => `
    <div class="mob-nav-item ${active === n.id ? 'active' : ''}" data-page="${n.id}">
      <span class="mob-icon">${n.icon}</span>
      <span>${n.label}</span>
    </div>`).join('');
  el.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.page));
  });
}
