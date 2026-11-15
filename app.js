/**
 * ============================================================
 *  PORTFOLIO APP — Main JavaScript
 *  Populates content from data.js, handles animations & nav
 * ============================================================
 */

(function () {
  'use strict';

  const D = PORTFOLIO_DATA;

  /* ── SVG Icon Library ─────────────────────────────────── */
  const ICONS = {
    github: '<svg viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/></svg>',
    leetcode: '<svg viewBox="0 0 24 24"><path d="M13.483 0a1.374 1.374 0 00-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 00-1.209 2.104 5.35 5.35 0 00-.125.513 5.527 5.527 0 00.062 2.362 5.83 5.83 0 00.349 1.017 5.938 5.938 0 001.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 00-1.951-.003l-2.396 2.392a3.021 3.021 0 01-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 01.066-.523 2.545 2.545 0 01.619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 00-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0013.483 0zm-2.866 12.815a1.38 1.38 0 00-1.38 1.382 1.38 1.38 0 001.38 1.382H20.79a1.38 1.38 0 001.38-1.382 1.38 1.38 0 00-1.38-1.382z"/></svg>',
    codeforces: '<svg viewBox="0 0 24 24"><path d="M4.5 7.5A1.5 1.5 0 016 9v10.5a1.5 1.5 0 01-3 0V9a1.5 1.5 0 011.5-1.5zm7.5-3A1.5 1.5 0 0113.5 6v13.5a1.5 1.5 0 01-3 0V6A1.5 1.5 0 0112 4.5zm7.5 6A1.5 1.5 0 0121 12v7.5a1.5 1.5 0 01-3 0V12a1.5 1.5 0 011.5-1.5z"/></svg>',
    hackerrank: '<svg viewBox="0 0 24 24"><path d="M12 2c1.125 0 9.25 5 9.875 6s.625 9-.375 10-8.75 5-9.5 5-8.875-4-9.5-5-.75-9 .375-10S10.875 2 12 2zm2.375 12.824h-1.25a.15.15 0 00-.15.15v1.275c0 .082.067.15.15.15h1.25a.15.15 0 00.15-.15v-1.275a.15.15 0 00-.15-.15zm-3.5-5.824h-1.25a.15.15 0 00-.15.15v6.7c0 .082.067.15.15.15h1.25a.15.15 0 00.15-.15v-6.7a.15.15 0 00-.15-.15z"/></svg>',
    email: '<svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    location: '<svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    arrow: '<svg viewBox="0 0 16 16"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    code: '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>',
    tool: '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',
    award: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    certification: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    hackathon: '<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    internship: '<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>',
    leadership: '<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
    contribution: '<svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>',
    folder: '<svg viewBox="0 0 24 24"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2v11z"/></svg>',
    externalLink: '<svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>',
    download: '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',
  };

  function icon(name) {
    return ICONS[name] || '';
  }

  /* ── Populate Hero ────────────────────────────────────── */
  function renderHero() {
    const headline = document.getElementById('heroHeadline');
    const parts = D.personal.heroHeadline.split('\n');
    // Apply gold to the italic line (3rd and 4th lines)
    headline.innerHTML = parts.map((line, i) =>
      (i >= 2) ? `<span class="hero__gold">${line}</span>` : line
    ).join('<br>');

    document.getElementById('heroSubtext').textContent = D.personal.heroSubtext;
    document.getElementById('heroResumeBtn').href = D.personal.resumePath;
  }

  /* ── Populate About ───────────────────────────────────── */
  function renderAbout() {
    document.getElementById('aboutBio').textContent = D.personal.aboutBio;
    document.getElementById('aboutLocation').textContent = D.personal.location;

    const interestsContainer = document.getElementById('aboutInterests');
    interestsContainer.innerHTML = D.personal.aboutInterests
      .map(interest => `<span class="about__interest-tag">${interest}</span>`)
      .join('');
  }

  /* ── Populate Projects ────────────────────────────────── */
  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = D.projects.map((project, i) => {
      const imageHTML = project.image
        ? `<img src="${project.image}" alt="Screenshot of ${project.title}" loading="lazy">`
        : `<div class="project-card__placeholder-img">${icon('folder')}</div>`;

      const placeholderBadge = project.placeholder
        ? '<span class="placeholder-badge">Placeholder</span>'
        : '';

      return `
        <article class="project-card reveal reveal-delay-${(i % 3) + 1}" id="project-${i}">
          <div class="project-card__image">${imageHTML}</div>
          <div class="project-card__body">
            <h3 class="project-card__title">${project.title}${placeholderBadge}</h3>
            <p class="project-card__desc">${project.description}</p>
            <div class="project-card__tech">
              ${project.techStack.map(t => `<span class="project-card__tech-tag">${t}</span>`).join('')}
            </div>
            <div class="project-card__links">
              <a href="${project.github}" class="project-card__link" target="_blank" rel="noopener noreferrer" aria-label="View ${project.title} on GitHub">
                ${icon('github')} GitHub
              </a>
              ${project.liveDemo && project.liveDemo !== '#' ? `
                <a href="${project.liveDemo}" class="project-card__link" target="_blank" rel="noopener noreferrer" aria-label="View live demo of ${project.title}">
                  ${icon('externalLink')} Live Demo
                </a>
              ` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ── Populate Skills ──────────────────────────────────── */
  function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    grid.innerHTML = D.skills.map((group, i) => `
      <div class="skill-group reveal reveal-delay-${(i % 4) + 1}" id="skill-group-${i}">
        <div class="skill-group__header">
          <div class="skill-group__icon">${icon(group.icon)}</div>
          <h3 class="skill-group__title">${group.category}</h3>
        </div>
        <div class="skill-group__items">
          ${group.items.map(item => `<span class="skill-tag">${item}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  /* ── Populate Coding Profiles ─────────────────────────── */
  function renderProfiles() {
    const grid = document.getElementById('profilesGrid');
    grid.innerHTML = D.profiles.map((profile, i) => `
      <a href="${profile.url}" class="profile-card reveal reveal-delay-${(i % 4) + 1}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${profile.name} profile" id="profile-${profile.icon}">
        <div class="profile-card__icon">${icon(profile.icon)}</div>
        <span class="profile-card__name">${profile.name}</span>
        <svg class="profile-card__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>
    `).join('');
  }

  /* ── Populate Achievements ────────────────────────────── */
  function renderAchievements() {
    const grid = document.getElementById('achievementsGrid');
    grid.innerHTML = D.achievements.map((item, i) => {
      const categoryIcon = icon(item.category) || icon('award');
      const placeholderBadge = item.placeholder
        ? '<span class="placeholder-badge">Placeholder</span>'
        : '';

      return `
        <div class="achievement-card reveal reveal-delay-${(i % 3) + 1}" id="achievement-${i}">
          <div class="achievement-card__category">
            ${categoryIcon}
            ${item.category}
          </div>
          <h3 class="achievement-card__title">${item.title}${placeholderBadge}</h3>
          <p class="achievement-card__desc">${item.description}</p>
          <span class="achievement-card__date">${item.date}</span>
        </div>
      `;
    }).join('');
  }

  /* ── Populate Contact ─────────────────────────────────── */
  function renderContact() {
    const container = document.getElementById('contactLinks');

    const links = [
      {
        label: 'Email',
        value: D.personal.email,
        href: `mailto:${D.personal.email}`,
        iconName: 'email',
      },
      {
        label: 'Based In',
        value: D.personal.location,
        href: null,
        iconName: 'location',
      },
    ];

    // Add GitHub and LinkedIn from profiles
    const gh = D.profiles.find(p => p.icon === 'github');
    const li = D.profiles.find(p => p.icon === 'linkedin');
    if (gh) links.push({ label: 'GitHub', value: gh.url.replace('https://', ''), href: gh.url, iconName: 'github' });
    if (li) links.push({ label: 'LinkedIn', value: li.url.replace('https://', ''), href: li.url, iconName: 'linkedin' });

    container.innerHTML = links.map(link => {
      const tag = link.href ? 'a' : 'div';
      const attrs = link.href ? `href="${link.href}" target="_blank" rel="noopener noreferrer"` : '';
      return `
        <${tag} class="contact__link" ${attrs} id="contact-${link.iconName}">
          <div class="contact__link-icon">${icon(link.iconName)}</div>
          <div>
            <div class="contact__link-label">${link.label}</div>
            <div class="contact__link-value">${link.value}</div>
          </div>
          ${link.href ? `<svg class="contact__link-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>` : ''}
        </${tag}>
      `;
    }).join('');
  }

  /* ── Resume Button ────────────────────────────────────── */
  function renderResume() {
    const btn = document.getElementById('resumeDownloadBtn');
    btn.href = D.personal.resumePath;
  }

  /* ── Footer ───────────────────────────────────────────── */
  function renderFooter() {
    document.getElementById('footerName').textContent = D.personal.name;
  }

  /* ── Navigation: Scroll Spy + Active Link ─────────────── */
  function initNavigation() {
    const nav = document.getElementById('nav');
    const hamburger = document.getElementById('navHamburger');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav__link');
    const sections = document.querySelectorAll('section[id]');

    // Scroll class
    function onScroll() {
      nav.classList.toggle('scrolled', window.scrollY > 50);

      // Active section
      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) {
          current = section.getAttribute('id');
        }
      });

      links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Hamburger toggle
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── Scroll Reveal (IntersectionObserver) ──────────────── */
  function initScrollReveal() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      // Show everything immediately
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  /* ── Parallax (subtle skyline movement) ────────────────── */
  function initParallax() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const layers = document.querySelectorAll('.parallax-layer');
    let ticking = false;

    function updateParallax() {
      const scrollY = window.scrollY;
      layers.forEach(layer => {
        const speed = parseFloat(layer.dataset.parallaxSpeed) || 0.3;
        layer.style.transform = `translateY(${scrollY * speed}px)`;
      });
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── Smooth scroll for anchor links ────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ── Initialize Everything ────────────────────────────── */
  function init() {
    renderHero();
    renderAbout();
    renderProjects();
    renderSkills();
    renderProfiles();
    renderAchievements();
    renderContact();
    renderResume();
    renderFooter();
    initNavigation();
    initScrollReveal();
    initParallax();
    initSmoothScroll();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
