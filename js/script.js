/* ==========================================================
   Justus Ndwiga Njeru — Portfolio scripts
   ========================================================== */

/* ---------- Code toggle, lightbox & scroll reveal ---------- */
function toggleCode(id, button){const codeBlock = document.getElementById(id);if (!codeBlock) {console.error("Code block not found:", id);return;}codeBlock.classList.toggle("show");const text = button.querySelector("span:first-child");const arrow = button.querySelector("span:last-child");if (codeBlock.classList.contains("show")) {text.textContent = "Hide Code Snippet";arrow.textContent = "▲";} else {text.textContent = "View Code Snippet";arrow.textContent = "▼";}}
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

/* ---------- Glow the cards that are on screen while scrolling ---------- */
(function () {
  const cards = document.querySelectorAll(
    '.skill-card,.timeline-item,.project-card,.design-card,.cert-card,.edu-card,.contact-item,.contact-cta'
  );
  if (!cards.length || !('IntersectionObserver' in window)) return;

  // A card is "active" while it overlaps the middle band of the screen,
  // so the glow follows the reader as they scroll (no hover or tap needed).
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      e.target.classList.toggle('is-active', e.isIntersecting);
    });
  }, { rootMargin: '-32% 0px -32% 0px', threshold: 0 });

  cards.forEach(function (c) { io.observe(c); });
})();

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
