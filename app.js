/* قصر البهجة للأثاث — Demo by ARO Solutions
   No dependencies. transform/opacity only. Degrades to a fully visible,
   fully readable page with JS off (the .reveal styles are scoped to .js). */
(function () {
  'use strict';

  var reduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- scroll reveal ------------------------------------------- */
  var revealables = document.querySelectorAll('.reveal');

  function showAll() {
    for (var i = 0; i < revealables.length; i++) revealables[i].classList.add('in');
  }

  if (reduced || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('in');
          io.unobserve(entries[i].target);
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    for (var j = 0; j < revealables.length; j++) io.observe(revealables[j]);

    /* hero entrance: reveal above-the-fold content on the next frame so it
       animates in rather than waiting on an observer callback */
    requestAnimationFrame(function () {
      var hero = document.querySelectorAll('.hero .reveal');
      for (var k = 0; k < hero.length; k++) {
        (function (el, delay) {
          setTimeout(function () { el.classList.add('in'); }, delay);
        })(hero[k], k * 90);
      }
    });

    /* belt and braces: if anything never got observed (an observer that never
       fires, a print/offscreen edge case), un-hide everything after 3s */
    setTimeout(showAll, 3000);
  }

  /* ---------- sticky header condense ---------------------------------- */
  var hdr = document.querySelector('.hdr');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      if (hdr) hdr.classList.toggle('is-stuck', window.pageYOffset > 12);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav ---------------------------------------------- */
  var burger = document.getElementById('burger');
  var mobnav = document.getElementById('mobnav');

  function setNav(open) {
    if (!burger || !mobnav) return;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    if (open) mobnav.removeAttribute('hidden');
    else mobnav.setAttribute('hidden', '');
  }

  if (burger && mobnav) {
    setNav(false); // never let the panel paint open on first load

    burger.addEventListener('click', function () {
      setNav(burger.getAttribute('aria-expanded') !== 'true');
    });

    mobnav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setNav(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900) setNav(false);
    });
  }
})();
