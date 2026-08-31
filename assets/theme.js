/**
 * Onedown Fab / FabPro theme — shared front-end behaviour.
 * Ported from the ODFab design system's Homepage.dc.html component logic:
 * the hero auto-rotates through its slides every 6s (data-auto-rotate can
 * turn this off), and the FAQ accordion opens one question at a time with
 * the first item open by default.
 */
(function () {
  'use strict';

  function initHeroSlider(root) {
    var slides = root.querySelectorAll('[data-hero-slide]');
    // Dots are duplicated inside every slide (so each slide's own centered
    // content lays them out identically to the design), so they're matched
    // by an explicit index rather than by their position in the NodeList.
    var dots = root.querySelectorAll('[data-hero-dot]');
    if (!slides.length) return;

    var autoRotate = root.getAttribute('data-auto-rotate') !== 'false';
    var interval = parseInt(root.getAttribute('data-interval'), 10) || 6000;
    var idx = 0;
    var timer = null;

    function show(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (slide, n) {
        var active = n === idx;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      dots.forEach(function (dot) {
        var dotIndex = parseInt(dot.getAttribute('data-hero-dot-index'), 10);
        dot.classList.toggle('is-active', dotIndex === idx);
      });
    }

    function start() {
      if (!autoRotate || slides.length < 2) return;
      stop();
      timer = setInterval(function () {
        show(idx + 1);
      }, interval);
    }

    function stop() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        show(parseInt(dot.getAttribute('data-hero-dot-index'), 10));
        start();
      });
    });

    show(0);
    start();
  }

  function initFaqAccordion(root) {
    var items = root.querySelectorAll('[data-faq-item]');
    items.forEach(function (item) {
      var trigger = item.querySelector('[data-faq-trigger]');
      var glyph = item.querySelector('[data-faq-glyph]');
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');
        items.forEach(function (other) {
          other.classList.remove('is-open');
          var otherGlyph = other.querySelector('[data-faq-glyph]');
          if (otherGlyph) otherGlyph.textContent = '+';
        });
        if (!isOpen) {
          item.classList.add('is-open');
          if (glyph) glyph.textContent = '−';
        }
      });
    });
  }

  function initAnnouncementBar(root) {
    var slides = root.querySelectorAll('[data-announcement-slide]');
    if (slides.length < 2) return;
    var idx = 0;
    setInterval(function () {
      slides[idx].classList.remove('is-active');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('is-active');
    }, 4000);
  }

  function initHeaderBurger(root) {
    var burger = root.querySelector('[data-header-burger]');
    var links = root.querySelector('[data-header-links]');
    if (!burger || !links) return;
    burger.addEventListener('click', function () {
      var isOpen = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  function init() {
    document.querySelectorAll('[data-hero]').forEach(initHeroSlider);
    document.querySelectorAll('[data-faq]').forEach(initFaqAccordion);
    document.querySelectorAll('[data-announcement]').forEach(initAnnouncementBar);
    document.querySelectorAll('[data-header]').forEach(initHeaderBurger);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
