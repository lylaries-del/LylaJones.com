/* ============================================================
   LYLA JONES — RESUME WEBSITE
   script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- PAGE LOAD FADE-IN ---- */
  requestAnimationFrame(() => document.body.classList.add('loaded'));

  /* Stagger hero elements */
  document.querySelectorAll('.hero-animate').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 80 + i * 115);
  });

  /* ---- SCROLL FADE-IN ---- */
  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
  );

  document.querySelectorAll('.fade-in-target').forEach(el => observer.observe(el));

  /* ---- MOBILE HAMBURGER ---- */
  const hamburger  = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', open);
      hamburger.textContent = open ? '✕' : '☰';
    });
  }

  /* ---- MODAL SYSTEM ---- */
  const overlay   = document.querySelector('.modal-overlay');
  if (!overlay) return;

  const elCompany = overlay.querySelector('.modal-company');
  const elTitle   = overlay.querySelector('.modal-title');
  const elBullets = overlay.querySelector('.modal-bullets');
  const elLink    = overlay.querySelector('.modal-link');
  const closeBtn  = overlay.querySelector('.modal-close');

  function openModal(data) {
    /* Toggle lavender creative variant */
    overlay.classList.toggle('creative-modal', data.type === 'creative');

    if (elCompany) elCompany.textContent = data.company || '';
    if (elTitle)   elTitle.textContent   = data.title   || '';

    if (elBullets) {
      elBullets.innerHTML = '';
      (data.bullets || []).forEach(text => {
        const li = document.createElement('li');
        li.textContent = text;
        elBullets.appendChild(li);
      });
    }

    if (elLink) {
      if (data.link) {
        elLink.href = data.link;
        elLink.textContent = data.linkText || data.link;
        elLink.style.display = 'inline-block';
      } else {
        elLink.style.display = 'none';
      }
    }

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open', 'creative-modal');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  document.querySelectorAll('.card[data-modal]').forEach(card => {
    card.addEventListener('click', () => {
      const id   = card.dataset.modal;
      const data = window.modalData && window.modalData[id];
      if (data) openModal(data);
    });
  });

});
