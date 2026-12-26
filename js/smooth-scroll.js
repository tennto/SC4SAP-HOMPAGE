/* ============================================================
   smooth-scroll.js: inertial scrolling with Lenis 1.1.20
   (js/vendor/), the library lemma.studio uses.

   Off under prefers-reduced-motion and when Lenis did not load; the
   page then scrolls natively. In-page anchor links glide too, offset
   so their target clears the floating nav. Load it after every other
   script that handles the wheel (see virtualScroll below).
   ============================================================ */
(function () {
  'use strict';
  if (typeof window.Lenis !== 'function') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // ---- Tunables ----
  var LERP = 0.09;   // lower = longer glide (Lenis default 0.1)
  var WHEEL = 1;     // wheel distance multiplier

  var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

  var lenis = new window.Lenis({
    lerp: LERP,
    wheelMultiplier: WHEEL,
    smoothWheel: true,
    anchors: { offset: -6 * rem },
    /* A wheel another script already took is left alone: the film plays
       itself on a pull down, and the launch panel holds the page still.
       This script loads last, so their listeners have run by now. */
    virtualScroll: function (data) { return !(data.event && data.event.defaultPrevented); },
    /* Lists that scroll inside the page keep their own wheel. */
    prevent: function (node) { return node.matches && node.matches('.nav-panel-in, dialog'); }
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
  window.sc4Lenis = lenis;
})();
