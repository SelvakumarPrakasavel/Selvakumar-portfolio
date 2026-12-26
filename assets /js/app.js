import { initScene3D } from './scene3d.js';
import {
  PROFILE,
  CERTIFICATES,
  ACHIEVEMENTS,
  EXPERIENCE,
  EDUCATION,
  IMPACT_HIGHLIGHTS,
  SKILLS,
  TOOLKIT_GROUPS,
  PROJECTS,
  CV_TEXT
} from './data.js';

// SVG Icons for Certificates & Skills
const CERT_ICONS = {
  ribbon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  badge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3 3 4-.5.5 4 3 3-3 3-.5 4-4-.5-3 3-3-3-4 .5-.5-4-3-3 3-3 .5-4 4 .5 3-3z"/><path d="m9 12 2 2 4-4"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`
};

const SKILL_ICONS = {
  react: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="5.5" fill="#61DAFB"/><ellipse cx="32" cy="32" rx="25" ry="9.5" stroke="#61DAFB" stroke-width="3"/><ellipse cx="32" cy="32" rx="25" ry="9.5" stroke="#61DAFB" stroke-width="3" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="25" ry="9.5" stroke="#61DAFB" stroke-width="3" transform="rotate(120 32 32)"/></svg>`,
  js: `<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="9" fill="#F7DF1E"/><path d="M21 31.4c0 3.7-2.2 5.4-5.4 5.4-2.9 0-4.6-1.5-5.4-3.3l2.9-1.8c.6 1 1.1 1.8 2.3 1.8 1.2 0 1.9-.5 1.9-2.3V20.5H21v10.9zm11.2 5.4c-3.4 0-5.6-1.6-6.7-3.7l2.9-1.7c.8 1.3 1.8 2.2 3.6 2.2 1.5 0 2.5-.8 2.5-1.8 0-1.3-1-1.7-2.7-2.5l-.9-.4c-2.7-1.2-4.5-2.6-4.5-5.6 0-2.8 2.1-4.9 5.5-4.9 2.4 0 4.1.8 5.3 3l-2.9 1.9c-.6-1.1-1.3-1.6-2.4-1.6-1.1 0-1.8.7-1.8 1.6 0 1.1.7 1.6 2.3 2.3l.9.4c3.2 1.4 5 2.7 5 5.9 0 3.3-2.6 5.1-6.1 5.1z" fill="#111827"/></svg>`,
  htmlcss: `<svg viewBox="0 0 48 48" fill="none"><path d="M8 6h32l-3 31-13 5-13-5L8 6z" fill="#E34F26"/><path d="M24 9v30l10.2-3.9L36.5 9H24z" fill="#EF652A"/><path d="M24 18h-8l.5 5H24v4h-6.8l.4 4.2L24 33v4.2l-9.2-3.1-1-11.1L13.1 14H24v4z" fill="#fff"/><path d="M24 18v-4h10.4l-.4 4H24zm0 9v-4h8.6l-.9 10.1L24 37.2V33l4.6-1.6.4-4.4H24z" fill="#EBEBEB"/></svg>`,
  tailwind: `<svg viewBox="0 0 54 33" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z" fill="#38BDF8"/></svg>`,
  nextjs: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" fill="#0B0B1A" stroke="rgba(255,255,255,0.28)" stroke-width="2"/><path d="M16 32V16h3.2l11.9 17.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M31.5 16v11" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  figma: `<svg viewBox="0 0 38 57" fill="none"><path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="#1ABCFE"/><path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0z" fill="#0ACF83"/><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF"/></svg>`
};

// Initialize 3D canvas background
initScene3D('bg-3d');

// Toast utility
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  if (!toast || !toastText) return;
  toastText.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3400);
}

// Render Experience, Education, Achievements & Impact Highlights
function renderCareerSections() {
  const expEl = document.getElementById('experienceList');
  if (expEl) {
    expEl.innerHTML = EXPERIENCE.map(
      (job) => `
        <div class="exp-card tilt-card">
          <div class="exp-head">
            <div>
              <span class="exp-company-pill">${job.company}</span>
              <h3 class="exp-role">${job.role}</h3>
            </div>
            <div class="exp-meta">
              <span class="exp-period">${job.period}</span>
              <span class="exp-loc">${job.location}</span>
            </div>
          </div>
          <p class="exp-overview">${job.overview}</p>
          <ul class="exp-bullets">
            ${job.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>
      `
    ).join('');
  }

  const eduEl = document.getElementById('educationList');
  if (eduEl) {
    eduEl.innerHTML = EDUCATION.map(
      (edu) => `
        <div class="edu-card tilt-card">
          <div class="edu-top">
            <h3 class="edu-degree">${edu.degree}</h3>
            <span class="edu-gpa">${edu.gpa}</span>
          </div>
          <div class="edu-school">${edu.school}</div>
          <div class="edu-meta">${edu.location} · ${edu.period}</div>
        </div>
      `
    ).join('');
  }

  const achEl = document.getElementById('achievementsList');
  if (achEl) {
    achEl.innerHTML = ACHIEVEMENTS.map(
      (ach) => `
        <div class="ach-card tilt-card">
          <div class="ach-badge-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
              <path d="M4 22h16" />
              <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
              <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
              <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
          </div>
          <div>
            <div class="ach-title">${ach.title}</div>
            <div class="ach-org">${ach.org}</div>
            <p class="ach-desc">${ach.description}</p>
          </div>
        </div>
      `
    ).join('');
  }

  const impactEl = document.getElementById('impactGrid');
  if (impactEl) {
    impactEl.innerHTML = IMPACT_HIGHLIGHTS.map(
      (item, idx) => `
        <div class="impact-card tilt-card reveal-3d" style="--reveal-delay: ${idx * 90}ms">
          <span class="impact-metric gradient-text">${item.metric}</span>
          <h3 class="impact-title">${item.title}</h3>
          <p class="impact-desc">${item.description}</p>
        </div>
      `
    ).join('');
  }
}

// Render Certifications
function renderCertificates() {
  const list = document.getElementById('certsList');
  if (!list) return;
  list.innerHTML = CERTIFICATES.map(
    (cert, idx) => `
      <button type="button" class="cert-card tilt-card reveal-3d" style="--reveal-delay: ${idx * 90}ms" data-cert-id="${cert.id}">
        <div class="cert-left">
          <div class="cert-icon ${cert.iconClass}" aria-hidden="true">${CERT_ICONS[cert.iconType]}</div>
          <div>
            <div class="cert-title">${cert.title}</div>
            <div class="cert-issuer">${cert.issuer}</div>
          </div>
        </div>
        <div class="cert-right">
          <span class="cert-date">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            ${cert.date}
          </span>
          <span class="verified-pill">Verified</span>
        </div>
      </button>
    `
  ).join('');

  list.querySelectorAll('[data-cert-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cert = CERTIFICATES.find((c) => c.id === btn.dataset.certId);
      if (cert) openCertModal(cert);
    });
  });
}

// Render Skills & Additional Toolkit
function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  if (grid) {
    grid.innerHTML = SKILLS.map(
      (skill, idx) => `
        <div class="skill-card tilt-card reveal-3d" style="--reveal-delay: ${idx * 70}ms">
          <div class="skill-logo" aria-hidden="true">${SKILL_ICONS[skill.key]}</div>
          <div class="skill-body">
            <div class="skill-name-row">
              <span class="skill-name">${skill.name}</span>
              <span class="skill-level-badge">${skill.level}</span>
            </div>
            <div class="skill-meter-row">
              <div class="skill-track" role="progressbar" aria-label="${skill.name} proficiency" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${skill.percent}">
                <div class="skill-fill" data-target="${skill.percent}"></div>
              </div>
              <span class="skill-pct"><span class="skill-pct-num" data-target="${skill.percent}">0</span>%</span>
            </div>
          </div>
        </div>
      `
    ).join('');
  }

  const toolkit = document.getElementById('toolkitGrid');
  if (toolkit) {
    toolkit.innerHTML = TOOLKIT_GROUPS.map(
      (group) => `
        <div class="toolkit-card tilt-card">
          <div class="toolkit-label">${group.label}</div>
          <div class="toolkit-pills">
            ${group.items.map((item) => `<span class="toolkit-pill">${item}</span>`).join('')}
          </div>
        </div>
      `
    ).join('');
  }
}

// Render Projects Carousel
let carouselIndex = 0;

function getVisibleCount() {
  if (window.innerWidth <= 600) return 1;
  if (window.innerWidth <= 1040) return 2;
  return 4;
}

function renderProjects() {
  const track = document.getElementById('carouselTrack');
  if (!track) return;
  track.innerHTML = PROJECTS.map(
    (proj) => `
      <button type="button" class="project-card tilt-card" data-project-id="${proj.id}">
        <div class="project-thumb">
          <img src="${proj.image}" alt="${proj.title} — ${proj.subtitle}" loading="lazy" />
          <span class="project-tag-overlay">${proj.badge}</span>
        </div>
        <div class="project-meta">
          <div>
            <div class="project-title">${proj.title}</div>
            <div class="project-sub">${proj.subtitle}</div>
          </div>
          <span class="project-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </button>
    `
  ).join('');

  track.querySelectorAll('[data-project-id]').forEach((card) => {
    card.addEventListener('click', () => {
      const proj = PROJECTS.find((p) => p.id === card.dataset.projectId);
      if (proj) openProjectModal(proj);
    });
  });

  updateCarousel();
}

function updateCarousel() {
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('projPrev');
  const nextBtn = document.getElementById('projNext');
  const dotsWrap = document.getElementById('carouselDots');
  if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

  const visible = getVisibleCount();
  const maxIndex = Math.max(0, PROJECTS.length - visible);
  if (carouselIndex > maxIndex) carouselIndex = maxIndex;

  const firstCard = track.querySelector('.project-card');
  const computedGap = parseFloat(getComputedStyle(track).gap || getComputedStyle(track).columnGap) || 16;
  const step = firstCard ? firstCard.getBoundingClientRect().width + computedGap : 0;
  track.style.transform = `translate3d(${-carouselIndex * step}px, 0, 0)`;

  prevBtn.disabled = carouselIndex === 0;
  nextBtn.disabled = carouselIndex >= maxIndex;

  const totalStops = maxIndex + 1;
  dotsWrap.innerHTML = Array.from({ length: totalStops }, (_, i) =>
    `<button type="button" class="carousel-dot ${i === carouselIndex ? 'active' : ''}" data-dot="${i}" aria-label="Go to slide ${i + 1}"></button>`
  ).join('');

  dotsWrap.querySelectorAll('[data-dot]').forEach((dot) => {
    dot.addEventListener('click', () => {
      carouselIndex = Number(dot.dataset.dot);
      updateCarousel();
    });
  });
}

function bindCarouselControls() {
  document.getElementById('projPrev')?.addEventListener('click', () => {
    carouselIndex = Math.max(0, carouselIndex - 1);
    updateCarousel();
  });
  document.getElementById('projNext')?.addEventListener('click', () => {
    const maxIndex = Math.max(0, PROJECTS.length - getVisibleCount());
    carouselIndex = Math.min(maxIndex, carouselIndex + 1);
    updateCarousel();
  });

  const viewport = document.getElementById('carouselViewport');
  let startX = 0;
  viewport?.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  viewport?.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    const maxIndex = Math.max(0, PROJECTS.length - getVisibleCount());
    if (dx < -45) {
      carouselIndex = Math.min(maxIndex, carouselIndex + 1);
      updateCarousel();
    } else if (dx > 45) {
      carouselIndex = Math.max(0, carouselIndex - 1);
      updateCarousel();
    }
  }, { passive: true });

  window.addEventListener('resize', () => updateCarousel(), { passive: true });
}

// Modals
const modalBackdrop = document.getElementById('modalBackdrop');
const modalBody = document.getElementById('modalBody');

function openModal(html) {
  if (!modalBackdrop || !modalBody) return;
  modalBody.innerHTML = html;
  modalBackdrop.classList.add('open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('modalClose')?.addEventListener('click', closeModal);
modalBackdrop?.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalBackdrop?.classList.contains('open')) closeModal();
});

function openProjectModal(proj) {
  openModal(`
    <div class="modal-banner">
      <img src="${proj.image}" alt="${proj.title}" />
    </div>
    <span class="eyebrow">${proj.badge}</span>
    <h3 class="section-title" style="font-size: 1.8rem; margin-bottom: 6px">${proj.title}</h3>
    <p style="color: var(--text-muted); margin-bottom: 14px; font-weight: 500">${proj.subtitle}</p>
    <p style="color: var(--text-secondary); line-height: 1.7">${proj.description}</p>
    <div class="modal-tags">
      ${proj.tags.map((t) => `<span class="modal-tag">${t}</span>`).join('')}
    </div>
    <ul class="modal-features">
      ${proj.features.map((f) => `<li>${f}</li>`).join('')}
    </ul>
    <div class="modal-actions">
      <a href="${proj.demoUrl}" class="btn btn-primary" id="modalDiscussBtn">Discuss Similar Project</a>
      <a href="${proj.codeUrl}" target="_blank" rel="noreferrer" class="btn btn-outline">View GitHub</a>
    </div>
  `);
  document.getElementById('modalDiscussBtn')?.addEventListener('click', () => {
    closeModal();
    const subject = document.getElementById('contactSubject');
    if (subject) subject.value = `Project inquiry: ${proj.title}`;
  });
}

function openCertModal(cert) {
  openModal(`
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
      <div class="cert-icon ${cert.iconClass}" style="width:58px;height:58px">${CERT_ICONS[cert.iconType]}</div>
      <div>
        <span class="verified-pill" style="margin-bottom:6px">Verified Credential</span>
        <h3 style="font-family:var(--font-display);font-size:1.45rem;line-height:1.2">${cert.title}</h3>
      </div>
    </div>
    <p style="color:var(--text-secondary);line-height:1.7">${cert.summary}</p>
    <div class="cert-credential-box">
      <div class="cred-item"><span>Issued By</span><strong>${cert.issuer}</strong></div>
      <div class="cred-item"><span>Year</span><strong>${cert.date}</strong></div>
      <div class="cred-item"><span>Reference</span><strong>${cert.credentialId}</strong></div>
      <div class="cred-item"><span>Status</span><strong style="color:var(--verified-text)">Verified</strong></div>
    </div>
    <div class="modal-tags">
      ${cert.skills.map((s) => `<span class="modal-tag">${s}</span>`).join('')}
    </div>
    <div class="modal-actions">
      <button type="button" class="btn btn-primary" id="copyCredIdBtn">Copy Reference ID</button>
    </div>
  `);
  document.getElementById('copyCredIdBtn')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(cert.credentialId).catch(() => {});
    showToast(`Copied ${cert.credentialId}`);
  });
}

function downloadResume() {
  const blob = new Blob([CV_TEXT], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Selvakumar-Prakasavel-CV.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('CV downloaded: Selvakumar-Prakasavel-CV.txt');
}

document.getElementById('downloadCvBtn')?.addEventListener('click', () => {
  openModal(`
    <span class="eyebrow">Curriculum Vitae</span>
    <h3 class="section-title" style="font-size:1.6rem;margin-bottom:10px">${PROFILE.fullName}</h3>
    <p style="color:var(--text-secondary);margin-bottom:16px">Preview resume highlights below or download a clean copy immediately.</p>
    <pre style="white-space:pre-wrap;font-family:var(--font-sans);font-size:0.84rem;line-height:1.65;padding:18px;border-radius:16px;background:rgba(139,92,246,0.08);border:1px solid var(--border-subtle);color:var(--text-secondary);max-height:290px;overflow:auto;margin-bottom:20px">${CV_TEXT}</pre>
    <div class="modal-actions">
      <button type="button" class="btn btn-primary" id="confirmDownloadCv">Download CV File</button>
      <a href="#contact" class="btn btn-outline" id="cvContactBtn">Hire Selvakumar</a>
    </div>
  `);
  document.getElementById('confirmDownloadCv')?.addEventListener('click', downloadResume);
  document.getElementById('cvContactBtn')?.addEventListener('click', closeModal);
});

// Theme Switcher
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('pixelcraft-theme', theme);
  const darkBtn = document.getElementById('themeDarkBtn');
  const lightBtn = document.getElementById('themeLightBtn');
  darkBtn?.classList.toggle('active', theme === 'dark');
  darkBtn?.setAttribute('aria-pressed', String(theme === 'dark'));
  lightBtn?.classList.toggle('active', theme === 'light');
  lightBtn?.setAttribute('aria-pressed', String(theme === 'light'));
}

const savedTheme = localStorage.getItem('pixelcraft-theme') || 'dark';
applyTheme(savedTheme);
document.getElementById('themeDarkBtn')?.addEventListener('click', () => applyTheme('dark'));
document.getElementById('themeLightBtn')?.addEventListener('click', () => applyTheme('light'));

// Mobile Menu
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Active Navigation Scroll Spy + Navbar elevation
const navbar = document.getElementById('navbar');
const sections = Array.from(document.querySelectorAll('main section[id]'));
const navAnchors = Array.from(document.querySelectorAll('.nav-link, #mobileMenu a'));

function updateNavOnScroll() {
  navbar?.classList.toggle('scrolled', window.scrollY > 24);
  const scrollPos = window.scrollY + 180;
  let current = 'home';
  for (const sec of sections) {
    if (sec.offsetTop <= scrollPos) current = sec.id;
  }
  navAnchors.forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', updateNavOnScroll, { passive: true });
updateNavOnScroll();

// Interactive 3D Mouse Tilt on Cards & Character Stages
function bindTiltEffects() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -9;
      const ry = ((x / rect.width) - 0.5) * 11;
      card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  const stages = [
    { outer: 'heroStage', inner: 'heroStageInner', maxTilt: 14 },
    { outer: 'aboutPortal', inner: 'aboutPortalInner', maxTilt: 15 },
    { outer: 'gradStage', inner: 'gradStageInner', maxTilt: 14 }
  ];

  stages.forEach(({ outer, inner, maxTilt }) => {
    const outerEl = document.getElementById(outer);
    const innerEl = document.getElementById(inner);
    if (!outerEl || !innerEl) return;

    outerEl.addEventListener('pointermove', (e) => {
      const r = outerEl.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      innerEl.style.transform = `rotateX(${(-ny * maxTilt).toFixed(2)}deg) rotateY(${(nx * maxTilt).toFixed(2)}deg)`;
    });

    outerEl.addEventListener('pointerleave', () => {
      innerEl.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  });

  const glow = document.getElementById('cursorGlow');
  if (glow && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      glow.style.opacity = '1';
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    }, { passive: true });
  }
}

// Smooth typing subtitle rotation
function startRoleTyper() {
  const target = document.getElementById('roleText');
  if (!target) return;
  const roles = [
    'Frontend Developer',
    'React.js Specialist',
    'UI/UX Designer (Figma)',
    'Associate Consultant @ HCLTech'
  ];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function tick() {
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 38);
    } else {
      charIdx++;
      target.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 68);
    }
  }
  setTimeout(tick, 2400);
}

// Animate counters & skill bars on scroll
function animateNumber(el, target, duration = 1100) {
  const start = performance.now();
  function frame(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function initScrollObservers() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll('.reveal-3d').forEach((el) => revealObserver.observe(el));

  let statsDone = false;
  const statsRow = document.getElementById('statsRow');
  if (statsRow) {
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !statsDone) {
        statsDone = true;
        statsRow.querySelectorAll('[data-count]').forEach((num) => {
          animateNumber(num, Number(num.dataset.count), 1150);
        });
        obs.disconnect();
      }
    }, { threshold: 0.35 });
    obs.observe(statsRow);
  }

  let skillsDone = false;
  const skillsGrid = document.getElementById('skillsGrid');
  if (skillsGrid) {
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !skillsDone) {
        skillsDone = true;
        skillsGrid.querySelectorAll('.skill-fill').forEach((bar) => {
          bar.style.width = `${bar.dataset.target}%`;
        });
        skillsGrid.querySelectorAll('.skill-pct-num').forEach((num) => {
          animateNumber(num, Number(num.dataset.target), 1150);
        });
        obs.disconnect();
      }
    }, { threshold: 0.25 });
    obs.observe(skillsGrid);
  }
}

// Contact form handling — builds a ready-to-send mailto link
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const subject = document.getElementById('contactSubject').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  const mailBody = `Hi Selvakumar,\n\n${message}\n\n— ${name} (${email})`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;
  window.open(mailtoUrl, '_blank', 'noopener');
  showToast(`Opening email draft to ${PROFILE.email}`);
  form.reset();
});

// Disable zoom-in / zoom-out gestures & shortcuts across desktop, laptop, mobile & tablet
function disableZoom() {
  // Block Ctrl/Cmd + mouse wheel & trackpad pinch zoom
  window.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.metaKey) e.preventDefault();
    },
    { passive: false }
  );

  // Block keyboard zoom shortcuts (Ctrl/Cmd +, -, =, 0)
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.ctrlKey || e.metaKey) {
        const key = e.key;
        if (key === '+' || key === '-' || key === '=' || key === '_' || key === '0') {
          e.preventDefault();
        }
      }
    },
    { passive: false }
  );

  // Block iOS Safari pinch-zoom gesture events
  ['gesturestart', 'gesturechange', 'gestureend'].forEach((evt) => {
    document.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
  });

  // Block multi-touch pinch zoom on touchscreens
  document.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches && e.touches.length > 1) e.preventDefault();
    },
    { passive: false }
  );

  // Block double-tap zoom on mobile while keeping normal taps responsive
  let lastTouchEnd = 0;
  document.addEventListener(
    'touchend',
    (e) => {
      const now = Date.now();
      const target = e.target;
      const isFormField = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');
      if (!isFormField && now - lastTouchEnd <= 300) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    },
    { passive: false }
  );
}

// Boot application
disableZoom();
renderCareerSections();
renderCertificates();
renderSkills();
renderProjects();
bindCarouselControls();
bindTiltEffects();
initScrollObservers();
startRoleTyper();
