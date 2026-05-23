/* ============================================
   AM DIGITAL PRINTS — SHARED JS (Luxury Build)
   ============================================ */

// ---- PRELOADER ----
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('preloader');
    if (loader) loader.classList.add('hidden');
  }, 350);
});

// ---- NAVBAR SCROLL ----
const navbar = document.querySelector('.navbar');
if (navbar) {
  const onScroll = () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ---- MOBILE MENU ----
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileClose = document.querySelector('.mobile-close');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
}
if (mobileClose) {
  mobileClose.addEventListener('click', () => {
    hamburger && hamburger.classList.remove('open');
    mobileMenu && mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
}
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger && hamburger.classList.remove('open');
    mobileMenu && mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// ---- PAGE TRANSITION ----
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('tel') || href.startsWith('mailto')) return;
  if (link.hasAttribute('target') && link.getAttribute('target') === '_blank') return;
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const overlay = document.querySelector('.page-transition');
    if (overlay) {
      overlay.classList.add('entering');
      setTimeout(() => { window.location.href = href; }, 280);
    } else {
      window.location.href = href;
    }
  });
});

window.addEventListener('pageshow', () => {
  const overlay = document.querySelector('.page-transition');
  if (overlay) setTimeout(() => overlay.classList.add('leaving'), 50);
});

// ---- DYNAMIC YEAR ----
document.querySelectorAll('.current-year').forEach(el => { el.textContent = new Date().getFullYear(); });

// ---- NUMBER COUNTER ----
function animateCounter(el, target, duration = 2000) {
  const startTime = performance.now();
  const suffix = el.dataset.suffix || '';
  function tick(now) {
    const t = Math.min((now - startTime) / duration, 1);
    // ease-out cubic
    const eased = 1 - Math.pow(1 - t, 3);
    const val = Math.floor(eased * target);
    el.textContent = val + suffix;
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = 'true';
      animateCounter(entry.target, parseInt(entry.target.dataset.target), 2000);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('[data-target]').forEach(el => {
  el.textContent = '0' + (el.dataset.suffix || '');
  counterObserver.observe(el);
});

// ---- ACTIVE NAV LINK ----
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const linkPage = link.getAttribute('href');
  if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
    link.classList.add('active');
  }
});

// ---- SUBTLE PARALLAX on elements with [data-parallax] ----
const parallaxEls = document.querySelectorAll('[data-parallax]');
if (parallaxEls.length) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        parallaxEls.forEach(el => {
          const speed = parseFloat(el.dataset.parallax) || 0.15;
          el.style.transform = `translateY(${y * speed}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ---- TILT EFFECT on .tilt cards ----
document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y / r.height) - 0.5) * -8;
    const ry = ((x / r.width) - 0.5) * 8;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
