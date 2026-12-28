(function () {
  "use strict";
  var LABELS = [
    "Clickable organelle, resting cell. Activate to grow the bank.",
    "Clickable organelle, bank with robot arms holding one bill. Activate to grow the caduceus.",
    "Clickable organelle, bank and caduceus catching signal. Activate to grow the rocket launch pad.",
    "Clickable organelle, bank, caduceus, and rocket launch pad. Activate to dissolve the organs.",
    "Clickable organelle, organs dissolving into vesicles. Activate to return to the resting cell."
  ];
  var roots = document.querySelectorAll("[data-organelle]");
  for (var i = 0; i < roots.length; i++) {
    (function (root) {
      var btn = root.querySelector(".organelle-hit");
      if (!btn) return;
      var stage = 0;
      btn.addEventListener("click", function () {
        stage = (stage + 1) % LABELS.length;
        root.setAttribute("data-stage", String(stage));
        btn.setAttribute("aria-label", LABELS[stage]);
      });
    })(roots[i]);
  }
})();
