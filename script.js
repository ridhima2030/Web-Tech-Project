// ===========================
// THEME TOGGLE
// ===========================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const html = document.documentElement;

let isDark = false;

function setTheme(dark) {
  isDark = dark;
  html.setAttribute('data-theme', dark ? 'dark' : 'light');
  themeIcon.textContent = dark ? '☾' : '☀';
  localStorage.setItem('rf-theme', dark ? 'dark' : 'light');
}

// Load saved theme
const savedTheme = localStorage.getItem('rf-theme');
if (savedTheme === 'dark') setTheme(true);

themeToggle.addEventListener('click', () => setTheme(!isDark));

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.12)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// ===========================
// MOBILE HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.mm-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

// ===========================
// AUTH MODAL
// ===========================
const authModal = document.getElementById('authModal');
const closeModal = document.getElementById('closeModal');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const modalTabs = document.querySelectorAll('.modal-tab');

function openModal(tab = 'login') {
  authModal.classList.add('open');
  switchTab(tab);
  document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
  authModal.classList.remove('open');
  document.body.style.overflow = '';
}

function switchTab(tab) {
  modalTabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  loginForm.classList.toggle('active', tab === 'login');
  signupForm.classList.toggle('active', tab === 'signup');
}

// Open triggers
document.getElementById('openLogin').addEventListener('click', () => openModal('login'));
document.getElementById('openSignup').addEventListener('click', () => openModal('signup'));
document.getElementById('heroSignup').addEventListener('click', () => openModal('signup'));
document.getElementById('mobileLogin').addEventListener('click', (e) => { e.preventDefault(); openModal('login'); });
document.getElementById('mobileSignup').addEventListener('click', (e) => { e.preventDefault(); openModal('signup'); });

// Pricing CTA buttons
document.querySelectorAll('.pricing-card .btn-primary').forEach(btn => {
  btn.addEventListener('click', () => openModal('signup'));
});
document.querySelectorAll('.pricing-card .btn-outline').forEach(btn => {
  btn.addEventListener('click', () => openModal('signup'));
});

// Tab switching inside modal
modalTabs.forEach(tab => {
  tab.addEventListener('click', () => switchTab(tab.dataset.tab));
});

// Close on X or overlay click
closeModal.addEventListener('click', closeAuthModal);
authModal.addEventListener('click', (e) => {
  if (e.target === authModal) closeAuthModal();
});

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAuthModal();
});

// ===========================
// TEMPLATE FILTERS
// ===========================
const filterBtns = document.querySelectorAll('.filter-btn');
const templateCards = document.querySelectorAll('.template-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    templateCards.forEach(card => {
      const match = filter === 'all' || card.dataset.cat === filter;
      card.style.opacity = match ? '1' : '0.3';
      card.style.pointerEvents = match ? 'auto' : 'none';
      card.style.transform = match ? '' : 'scale(0.97)';
    });
  });
});

// Template use button
document.querySelectorAll('.tmpl-use-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openModal('signup');
  });
});

// ===========================
// TOOLS PANEL SWITCHER
// ===========================
const toolNavBtns = document.querySelectorAll('.tool-nav-btn');
const toolPanels = document.querySelectorAll('.tool-panel');

toolNavBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    toolNavBtns.forEach(b => b.classList.remove('active'));
    toolPanels.forEach(p => p.classList.remove('active'));

    btn.classList.add('active');
    const panel = document.getElementById('tool-' + btn.dataset.tool);
    if (panel) panel.classList.add('active');
  });
});

// ===========================
// PRICING BILLING TOGGLE
// ===========================
const billingToggle = document.getElementById('billingToggle');
const amounts = document.querySelectorAll('.amount');

billingToggle.addEventListener('change', () => {
  const isAnnual = billingToggle.checked;
  amounts.forEach(el => {
    const val = isAnnual ? el.dataset.annual : el.dataset.monthly;
    // Animate number change
    animateNumber(el, parseInt(el.textContent), parseInt(val));
  });
});

function animateNumber(el, from, to) {
  const duration = 400;
  const start = performance.now();
  function update(time) {
    const progress = Math.min((time - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (to - from) * eased);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ===========================
// SCROLL REVEAL
// ===========================
function addRevealClasses() {
  const selectors = [
    '.feature-card',
    '.template-card',
    '.pricing-card',
    '.section-title',
    '.section-label',
    '.tools-layout',
    '.billing-toggle'
  ];
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * 0.07) + 's';
    });
  });
}

addRevealClasses();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===========================
// SMOOTH ACTIVE NAV LINK
// ===========================
const sections = document.querySelectorAll('section[id], div[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = '';
        a.style.fontWeight = '';
        if (a.getAttribute('href') === '#' + entry.target.id) {
          a.style.color = 'var(--accent)';
          a.style.fontWeight = '500';
        }
      });
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

// ===========================
// HERO SIGNUP CTA SCROLL
// ===========================
document.querySelector('.btn-outline.large')?.addEventListener('click', () => {
  document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' });
});

// ===========================
// KEYBOARD ACCESSIBILITY
// ===========================
document.querySelectorAll('.tmpl-use-btn, .tool-nav-btn, .filter-btn').forEach(el => {
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      el.click();
    }
  });
});

// ===========================
// FORM VALIDATION (DEMO)
// ===========================
document.querySelectorAll('.auth-form .btn-primary.full').forEach(btn => {
  btn.addEventListener('click', () => {
    const form = btn.closest('.auth-form');
    const inputs = form.querySelectorAll('.auth-input');
    let valid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = '#ef4444';
        input.style.animation = 'shake 0.3s ease';
        setTimeout(() => {
          input.style.borderColor = '';
          input.style.animation = '';
        }, 1000);
        valid = false;
      }
    });

    if (valid) {
      btn.textContent = '✓ Success!';
      btn.style.background = '#22c55e';
      setTimeout(() => {
        btn.textContent = form.id === 'loginForm' ? 'Sign In' : 'Create Free Account';
        btn.style.background = '';
        closeAuthModal();
      }, 1200);
    }
  });
});

// Shake animation via JS
const styleEl = document.createElement('style');
styleEl.textContent = '@keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-6px)} 75%{transform:translateX(6px)} }';
document.head.appendChild(styleEl);

console.log('%c⬡ ResumeForge', 'color:#e05c2a;font-size:1.5rem;font-weight:bold;');
console.log('%cBuilt with ♥ for job seekers everywhere', 'color:#9a9590;font-size:0.9rem;');