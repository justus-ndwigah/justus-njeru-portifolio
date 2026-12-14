/* ==========================================================
   Justus Ndwiga Njeru — Portfolio scripts
   ========================================================== */

/* ---------- Code toggle, lightbox & scroll reveal ---------- */
let prismPromise;
function loadPrism() {
  if (window.Prism) return Promise.resolve(window.Prism);
  if (prismPromise) return prismPromise;
  prismPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js";
    script.defer = true;
    script.onload = () => resolve(window.Prism);
    script.onerror = reject;
    document.head.appendChild(script);
  });
  return prismPromise;
}
function toggleCode(id, button) {
  const codeBlock = document.getElementById(id);
  if (!codeBlock) return;
  const isOpen = codeBlock.classList.toggle("show");
  const text = button.querySelector("span:first-child");
  const arrow = button.querySelector("span:last-child");
  if (text) text.textContent = isOpen ? "Hide Code Snippet" : "View Code Snippet";
  if (arrow) arrow.textContent = isOpen ? "▲" : "▼";
  if (isOpen) loadPrism().then(() => window.Prism && window.Prism.highlightAllUnder(codeBlock)).catch(() => {});
}
  function openLightbox(id){
    const box = document.getElementById(id);
    // Load the full image / PDF only when the viewer is opened
    box.querySelectorAll('[data-src]').forEach(el => {
      if (!el.getAttribute('src')) el.setAttribute('src', el.dataset.src);
    });
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(el){el.classList.remove('open');document.body.style.overflow=''}
  const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:0.15});
  document.querySelectorAll('.timeline-item').forEach(el=>obs.observe(el));

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('motion-ready');
    const revealGroups = [
      ...document.querySelectorAll('.section-label, .section-title, .stats-bar, .skill-card, .project-card, .design-card, .cert-card, .contact-item, .contact-cta')
    ];

    revealGroups.forEach((element, index) => {
      element.classList.add('reveal');
      element.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`);
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12, rootMargin: '0px 0px -40px'});

    revealGroups.forEach(element => revealObserver.observe(element));
  }


/* ---------- Automatic in-view card glow ---------- */
(function () {
  const glowCards = document.querySelectorAll(
    '.skill-card, .project-card, .design-card, .cert-card, .edu-card, .contact-item, .contact-cta, .timeline-item'
  );

  if (!glowCards.length || !('IntersectionObserver' in window)) return;

  const glowObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // Glow only while the card is actually within the visible viewport.
      entry.target.classList.toggle('is-active', entry.isIntersecting);
    });
  }, {
    threshold: 0.18,
    rootMargin: '-8% 0px -8% 0px'
  });

  glowCards.forEach((card) => glowObserver.observe(card));
})();

/* ---------- Animated stat counters ---------- */
document.addEventListener("DOMContentLoaded", function () {

  const stats = document.querySelectorAll(".stat-number");

  const observer = new IntersectionObserver(function (entries, observer) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {

        stats.forEach(function (stat, index) {

          const target = parseInt(stat.dataset.target);
          const original = stat.textContent;
          const suffix = original.includes("%") ? "%" : "+";

          let current = 0;

          setTimeout(function () {

            const duration = 1200;
            const start = performance.now();

            function countUp(time) {

              const progress = Math.min(
                (time - start) / duration,
                1
              );

              const value = Math.floor(
                progress * target
              );

              stat.textContent = value + suffix;

              if (progress < 1) {
                requestAnimationFrame(countUp);
              } else {

                stat.textContent = target + suffix;

                // Small final pop
                stat.classList.remove("pop");

                void stat.offsetWidth;

                stat.classList.add("pop");
              }
            }

            requestAnimationFrame(countUp);

          }, index * 200);

        });

        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.5
  });

  const statsBar = document.querySelector(".stats-bar");

  if (statsBar) {
    observer.observe(statsBar);
  }

});

/* ---------- Mobile header menu (hamburger) ---------- */
(function () {
  const nav = document.querySelector('nav');
  const links = nav && nav.querySelector('.nav-links');
  if (!nav || !links) return;

  // Build the button and the dropdown from the existing desktop links
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-label', 'Open menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'mobile-menu');
  btn.innerHTML = '<span></span><span></span><span></span>';

  const menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.id = 'mobile-menu';
  links.querySelectorAll('a').forEach(function (a) {
    const item = document.createElement('a');
    item.href = a.getAttribute('href');
    item.textContent = a.textContent;
    menu.appendChild(item);
  });
  const cta = document.createElement('a');
  cta.className = 'menu-cta';
  cta.href = 'mailto:justusndwigah@gmail.com';
  cta.textContent = 'Get in touch';
  menu.appendChild(cta);

  nav.appendChild(btn);
  nav.appendChild(menu);

  function setOpen(open) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open);
  }

  btn.addEventListener('click', function () {
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);               // close after choosing a link
  });
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target)) setOpen(false);              // tap outside to close
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setOpen(false); btn.focus(); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) setOpen(false);              // reset when rotated / resized to desktop
  });
})();
