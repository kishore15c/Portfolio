/* ==========================================================================
   KISHORE C — PORTFOLIO SCRIPT
   Vanilla JS only. Organized by feature for readability.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCustomCursor();
  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initThemeToggle();
  initTypingAnimation();
  initScrollReveal();
  initStatCounters();
  initSkillBars();
  initTiltCard();
  initParticles();
  initButtonRipple();
  initBackToTop();
  initContactForm();
  initFooterYear();
});

/* --------------------------------------------------------------------------
   PAGE LOADER
   -------------------------------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById('loader');
  const progressBar = document.getElementById('loaderProgress');
  if (!loader || !progressBar) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('is-hidden');
        document.body.style.overflow = '';
      }, 300);
    }
    progressBar.style.width = progress + '%';
  }, 140);

  document.body.style.overflow = 'hidden';
  window.addEventListener('load', () => {
    // safety net in case interval stalls
    setTimeout(() => loader.classList.add('is-hidden'), 2200);
  });
}

/* --------------------------------------------------------------------------
   CUSTOM CURSOR + CURSOR TRAIL / GLOW
   -------------------------------------------------------------------------- */
function initCustomCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const interactive = document.querySelectorAll('a, button, .skill-bar, .project-card, .cert-card, .stat-card');
  interactive.forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('is-active'));
  });
}

/* --------------------------------------------------------------------------
   SCROLL PROGRESS BAR
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = percent + '%';
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   NAVBAR: scroll state + active link + smooth scroll
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('[data-link]');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 30);
  }, { passive: true });

  // Smooth scroll (native CSS scroll-behavior handles it, this closes mobile menu)
  links.forEach((link) => {
    link.addEventListener('click', () => {
      document.getElementById('mobileMenu')?.classList.remove('is-open');
      document.getElementById('hamburger')?.classList.remove('is-open');
    });
  });

  // Active link highlight on scroll
  const navLinks = document.querySelectorAll('.navbar__link');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   MOBILE HAMBURGER MENU
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!hamburger || !menu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });
}

/* --------------------------------------------------------------------------
   DARK / LIGHT THEME TOGGLE
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;
  const icon = toggle.querySelector('i');

  const saved = localStorageSafeGet('kishore-theme');
  if (saved === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    icon.className = 'fa-solid fa-sun';
  }

  toggle.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
      document.documentElement.removeAttribute('data-theme');
      icon.className = 'fa-solid fa-moon';
      localStorageSafeSet('kishore-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      icon.className = 'fa-solid fa-sun';
      localStorageSafeSet('kishore-theme', 'light');
    }
  });
}

// Guarded localStorage helpers (sandboxed environments may block storage)
function localStorageSafeGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function localStorageSafeSet(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* no-op */ }
}

/* --------------------------------------------------------------------------
   TYPING ANIMATION (Hero role rotator)
   -------------------------------------------------------------------------- */
function initTypingAnimation() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const words = ['Java Developer', 'Full Stack Developer', 'Backend Developer', 'Problem Solver'];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = words[wordIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? 40 : 85);
  }
  tick();
}

/* --------------------------------------------------------------------------
   SCROLL REVEAL (IntersectionObserver based fade/slide-in)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-reveal-delay');
        if (delay) entry.target.style.setProperty('--reveal-delay', `${delay}ms`);
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach((item) => observer.observe(item));
}

/* --------------------------------------------------------------------------
   ANIMATED STAT COUNTERS
   -------------------------------------------------------------------------- */
function initStatCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      let current = 0;
      const duration = 900;
      const stepTime = 40;
      const steps = duration / stepTime;
      const increment = target / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current) + suffix;
      }, stepTime);

      observer.unobserve(el);
    });
  }, { threshold: 0.6 });

  counters.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   SKILL PROGRESS BAR ANIMATION
   -------------------------------------------------------------------------- */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const bar = entry.target;
      const percent = parseInt(bar.getAttribute('data-percent'), 10) || 0;
      const fill = bar.querySelector('.skill-bar__fill');
      const label = bar.querySelector('.skill-bar__percent');

      requestAnimationFrame(() => {
        fill.style.width = percent + '%';
      });

      // animate the number alongside the bar
      let current = 0;
      const timer = setInterval(() => {
        current += 2;
        if (current >= percent) {
          current = percent;
          clearInterval(timer);
        }
        label.textContent = current + '%';
      }, 16);

      observer.unobserve(bar);
    });
  }, { threshold: 0.4 });

  bars.forEach((bar) => observer.observe(bar));
}

/* --------------------------------------------------------------------------
   3D TILT EFFECT (Hero code window)
   -------------------------------------------------------------------------- */
function initTiltCard() {
  const card = document.getElementById('tiltCard');
  if (!card) return;
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) scale(1)';
  });
}

/* --------------------------------------------------------------------------
   FLOATING PARTICLES (canvas background, ambient glow dots)
   -------------------------------------------------------------------------- */
function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let width, height;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const colors = ['rgba(59,130,246,', 'rgba(139,92,246,', 'rgba(6,182,212,'];
  const count = Math.min(60, Math.floor((width * height) / 26000));

  function createParticles() {
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.15,
      });
    }
  }
  createParticles();

  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 1.8, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.shadowBlur = 6;
      ctx.shadowColor = p.color + '0.6)';
      ctx.fill();
    });
    if (!reduceMotion) requestAnimationFrame(draw);
  }
  draw();
}

/* --------------------------------------------------------------------------
   BUTTON RIPPLE EFFECT
   -------------------------------------------------------------------------- */
function initButtonRipple() {
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.add('rippling');
      setTimeout(() => btn.classList.remove('rippling'), 650);
    });
  });
}

/* --------------------------------------------------------------------------
   BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('is-visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   CONTACT FORM (client-side only — replace action with a real endpoint
   or emailjs/formspree integration when deploying)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const sendBtn = document.getElementById('sendBtn');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      status.textContent = 'Please fill in every field before sending.';
      status.style.color = '#F87171';
      return;
    }

    sendBtn.classList.add('is-sending');
    sendBtn.disabled = true;
    status.style.color = 'var(--accent)';
    status.textContent = 'Sending your message...';

    // Simulated send — swap this block for a real API call (e.g. fetch to
    // Formspree / EmailJS / your backend) when this site goes live.
    setTimeout(() => {
      sendBtn.classList.remove('is-sending');
      sendBtn.disabled = false;
      status.textContent = `Thanks ${name.split(' ')[0]}, your message has been noted. I'll reply to ${email} soon.`;
      form.reset();
    }, 1200);
  });
}

/* --------------------------------------------------------------------------
   FOOTER YEAR
   -------------------------------------------------------------------------- */
function initFooterYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
}