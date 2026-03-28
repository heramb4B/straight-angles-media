// =============================================
// STRAIGHT ANGLES MEDIA SOLUTIONS
// Main JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', function () {

  // ---- NAVBAR SCROLL ----
  const navbar = document.getElementById('navbar');
  const scrollTop = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
      scrollTop?.classList.add('visible');
    } else {
      navbar?.classList.remove('scrolled');
      scrollTop?.classList.remove('visible');
    }
  });

  // ---- SCROLL TO TOP ----
  scrollTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---- MOBILE NAV TOGGLE ----
  const navToggle = document.getElementById('navToggle');
  const navRight = document.getElementById('navRight');

  navToggle?.addEventListener('click', () => {
    navRight?.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    spans.forEach(s => s.classList.toggle('active'));
  });

  // Close nav on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navRight?.classList.remove('open');
    });
  });

  // ---- COUNTER ANIMATION ----
  function animateCounter(el, target, suffix) {
    let start = 0;
    const duration = 2000;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }

  // Intersection Observer for counters
  const counters = document.querySelectorAll('.stat-num');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          entry.target.dataset.counted = 'true';
          const target = parseInt(entry.target.dataset.target);
          animateCounter(entry.target, target, '');
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

  // ---- REVEAL ON SCROLL ----
  const revealElements = document.querySelectorAll('.why-card, .service-card, .service-card-lg, .tl-body, .mv-card, .testimonial-card, .portfolio-card, .industry-tag, .value-card, .step');

  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => revealObserver.observe(el));

  // ---- COPYRIGHT ----
  const copyrightEl = document.getElementById('copyright');
  if (copyrightEl) {
    copyrightEl.textContent = `© ${new Date().getFullYear()} Straight Angles Media Solutions Pvt Ltd. All Rights Reserved.`;
  }

  // ---- SUBSCRIBE FORM ----
  const subscribeBtn = document.querySelector('.subscribe-form button');
  const subscribeInput = document.querySelector('.subscribe-form input');
  subscribeBtn?.addEventListener('click', () => {
    const email = subscribeInput?.value.trim();
    if (email && email.includes('@')) {
      subscribeBtn.textContent = 'Subscribed! ✓';
      subscribeBtn.style.background = '#27ae60';
      subscribeInput.value = '';
      setTimeout(() => {
        subscribeBtn.textContent = 'Subscribe';
        subscribeBtn.style.background = '';
      }, 3000);
    } else {
      subscribeInput?.focus();
    }
  });

  // ---- CONTACT FORM ----
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Message Sent! ✓';
    btn.style.background = '#27ae60';
    btn.disabled = true;
    setTimeout(() => {
      contactForm.reset();
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
    }, 4000);
  });

  // ---- PORTFOLIO TABS ----
  const tabs = document.querySelectorAll('.portfolio-tab');
  const portfolioSections = document.querySelectorAll('.portfolio-section');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.target;
      portfolioSections.forEach(section => {
        if (target === 'all' || section.dataset.category === target) {
          section.style.display = 'grid';
        } else {
          section.style.display = 'none';
        }
      });
    });
  });

  // ---- ACTIVE NAV LINK ----
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPath.endsWith(href.split('/').pop())) {
      link.classList.add('active');
    }
  });

  // Home page active link
  if (currentPath === '/' || currentPath.endsWith('index.html')) {
    document.querySelector('.nav-links a[href="index.html"]')?.classList.add('active');
  }

});
