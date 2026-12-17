/* ============================================================
   Yousef Ammar — Portfolio
   Project detail disclosures.

   The project details use native <details> elements, so they
   work without JavaScript. This enhancement keeps the gallery
   compact by closing other open project panels.
   ============================================================ */

(function () {
  'use strict';

  var projectDetails = Array.prototype.slice.call(
    document.querySelectorAll('.project__details')
  );

  if (!projectDetails.length) {
    return;
  }

  projectDetails.forEach(function (details) {
    details.addEventListener('toggle', function () {
      if (!details.open) {
        return;
      }

      projectDetails.forEach(function (otherDetails) {
        if (otherDetails !== details && otherDetails.open) {
          otherDetails.open = false;
        }
      });
    });
  });
})();
