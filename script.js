// ===== NAV SCROLL & HAMBURGER =====
const siteHeader = document.querySelector('.site-header');
const hamburger = document.getElementById('hamburger');
const navMobile  = document.getElementById('navMobile');

if (siteHeader) {
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 40);
  });
}

if (hamburger && navMobile) {
  hamburger.addEventListener('click', () => {
    const open = navMobile.classList.toggle('open');
    hamburger.classList.toggle('open', open);
  });

  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMobile.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  document.addEventListener('click', e => {
    if (siteHeader && !siteHeader.contains(e.target)) {
      navMobile.classList.remove('open');
      hamburger.classList.remove('open');
    }
  });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  '.pillar-card, .feat-card, .step, .screen-row-text, .screen-row-phone, .lock-card, .download-inner, .hero-content, .hero-phones'
);
revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
});

const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

// ===== HEATMAP GENERATOR =====
(function () {
  const colors  = ['#ede8dc', '#f7c948', '#d4a017', '#a37800', '#6b4f00'];
  document.querySelectorAll('.hm-row').forEach(row => {
    for (let i = 0; i < 26; i++) {
      const cell = document.createElement('div');
      const lvl  = Math.random() < 0.35 ? 0 : Math.floor(Math.random() * 4) + 1;
      cell.style.cssText = `width:10px;height:10px;border-radius:2px;background:${colors[lvl]};flex-shrink:0`;
      row.appendChild(cell);
    }
    row.style.display = 'flex';
    row.style.gap = '3px';
  });
})();
