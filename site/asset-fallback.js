/* Placeholder for artwork that is not in assets/ yet.
 *
 * Swaps a broken <img> for a labelled grey block, so a missing file reads as a
 * gap in the content rather than a bug in the page. Loaded from <head> on every
 * page because the error event fires as images load — registering later misses
 * anything above the script.
 *
 * Delete this file and its <script> tags once assets/ is complete.
 */
(function () {
  "use strict";

  document.addEventListener(
    "error",
    function (event) {
      var img = event.target;
      if (!img || img.tagName !== "IMG" || img.dataset.assetMissing) return;

      var name = (img.getAttribute("src") || "").split("/").pop() || "image";
      img.dataset.assetMissing = name;

      var svg =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">' +
        '<rect width="640" height="480" fill="#f5f4f2"/>' +
        '<rect x="0.5" y="0.5" width="639" height="479" fill="none" stroke="#e6e6e6"/>' +
        '<text x="320" y="248" text-anchor="middle" fill="#a3a3a3" ' +
        'font-family="Inter, sans-serif" font-size="20">' +
        name.replace(/[<>&"]/g, "") +
        "</text></svg>";

      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    },
    true
  );
})();
