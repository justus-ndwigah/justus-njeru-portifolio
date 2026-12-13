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
