(function () {
  "use strict";
  var LABELS = [
    "Clickable organelle, resting cell. Activate to grow the bank.",
    "Clickable organelle, bank with robot arms holding one bill. Activate to grow the caduceus.",
    "Clickable organelle, bank and caduceus catching signal. Activate to grow the rocket launch pad.",
    "Clickable organelle, bank, caduceus, and rocket launch pad. Activate to dissolve the organs and return to rest.",
    "Clickable organelle, organs dissolving into vesicles. Returning to the resting cell."
  ];
  var reduced = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var roots = document.querySelectorAll("[data-organelle]");
  for (var i = 0; i < roots.length; i++) {
    (function (root) {
      var btn = root.querySelector(".organelle-hit");
      if (!btn) return;
      var stage = 0;
      var timer = null;
      function show(next) {
        stage = next;
        root.setAttribute("data-stage", String(stage));
        btn.setAttribute("aria-label", LABELS[stage]);
      }
      function finishDissolve() {
        clearTimeout(timer);
        timer = null;
        show(0);
      }
      btn.addEventListener("click", function () {
        if (stage === 4) return;
        if (stage < 3) {
          show(stage + 1);
        } else if (reduced && reduced.matches) {
          show(0);
        } else {
          show(4);
          timer = setTimeout(finishDissolve, 1200);
        }
      });
      if (reduced) {
        var onChange = function () {
          if (reduced.matches && stage === 4) finishDissolve();
        };
        if (reduced.addEventListener) reduced.addEventListener("change", onChange);
      }
    })(roots[i]);
  }
})();
