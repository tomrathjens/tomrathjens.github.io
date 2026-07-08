// ══════════════════════════════════════════
//  NAV — scroll shadow + back-to-top
// ══════════════════════════════════════════
const nav       = document.getElementById('nav');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 20);
  backToTop.classList.toggle('visible', y > 500);
}, { passive: true });

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ══════════════════════════════════════════
//  WECHAT CARD — click to copy ID
// ══════════════════════════════════════════
const wechatCard = document.getElementById('wechatCard');
if (wechatCard) {
  wechatCard.addEventListener('click', async () => {
    const id = wechatCard.querySelector('.contact-val').textContent.trim();
    try {
      await navigator.clipboard.writeText(id);
    } catch (e) {
      /* clipboard unavailable, ignore */
    }
    wechatCard.classList.add('copied');
    setTimeout(() => wechatCard.classList.remove('copied'), 1600);
  });
}

// ══════════════════════════════════════════
//  BURGER MENU
// ══════════════════════════════════════════
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  const open = burger.classList.toggle('open');
  mobileMenu.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ══════════════════════════════════════════
//  ACTIVE NAV LINK (highlights as you scroll)
// ══════════════════════════════════════════
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

const sectionWatcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === entry.target.id));
    }
  });
}, { rootMargin: '-40% 0px -40% 0px' });

sections.forEach(s => sectionWatcher.observe(s));

// ══════════════════════════════════════════
//  SCROLL ANIMATIONS (fade-in on scroll)
// ══════════════════════════════════════════
const aosWatcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      aosWatcher.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('[data-aos]').forEach(el => aosWatcher.observe(el));

// ══════════════════════════════════════════
//  SKILL BARS — animate when visible
// ══════════════════════════════════════════
const barWatcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('bars-animated', 'in-view');
      barWatcher.unobserve(entry.target);
    }
  });
}, { threshold: 0.25 });

document.querySelectorAll('.skill-category').forEach(el => barWatcher.observe(el));

// ══════════════════════════════════════════
//  PROJECT FILTERS
// ══════════════════════════════════════════
const filterBtns  = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const emptyMsg    = document.querySelector('.proj-empty');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    let visible = 0;

    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hide', !match);
      if (match) visible++;
    });

    if (emptyMsg) emptyMsg.hidden = visible !== 0;
  });
});

// ══════════════════════════════════════════
//  PROJECT MODAL
// ══════════════════════════════════════════
const modal        = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');

function openModal(html) {
  modalContent.innerHTML = html;
  modalContent.scrollTop = 0;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Open when a card's Details button is clicked
projectCards.forEach(card => {
  const btn  = card.querySelector('[data-modal]');
  const tmpl = card.querySelector('.proj-detail');
  if (btn && tmpl) {
    btn.addEventListener('click', () => openModal(tmpl.innerHTML));
  }
});

// Close on backdrop, close button, or Escape
modal.querySelectorAll('[data-close]').forEach(el =>
  el.addEventListener('click', closeModal)
);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

// ══════════════════════════════════════════
//  IMAGE LIGHTBOX (click a modal picture to enlarge)
// ══════════════════════════════════════════
const lightbox    = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}

// Delegated: works for images injected into the modal from templates
document.addEventListener('click', e => {
  const img = e.target.closest('.pd-media img');
  if (img) openLightbox(img.currentSrc || img.src);
});
lightbox.addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});
