/* JMK Studios — Our Work rendering
 *
 * Fills two containers, wherever they appear:
 *   [data-work="categories"]  the eight category cards on the Our Work index
 *   [data-work="projects"]    a project grid; add data-category="<slug>" to
 *                             limit it to one category
 *
 * Both read site/data.js, so the index, the category pages and the homepage
 * grid can never disagree about what exists.
 */
(function () {
  "use strict";

  var BADGE_TONES = ["", " work-card__badge--blue", " work-card__badge--dark"];

  function base() {
    var script = document.currentScript;
    return script ? script.src.replace(/site\/work\.js.*$/, "") : "";
  }

  var BASE = base();

  function esc(text) {
    return String(text).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
    });
  }

  function renderCategories(host) {
    var data = window.JMK_DATA;

    host.innerHTML = data.categories
      .map(function (category, i) {
        var count = data.projectsIn(category.slug).length;
        return (
          '<a class="cat-card" data-reveal href="' +
          BASE +
          "our-work/" +
          category.slug +
          '/">' +
          '<div><span class="cat-card__num">' +
          (i < 9 ? "0" : "") +
          (i + 1) +
          "</span>" +
          '<h2 class="cat-card__name">' +
          esc(category.name) +
          "</h2>" +
          '<p class="cat-card__tag">' +
          esc(category.tagline) +
          "</p></div>" +
          '<span class="cat-card__count">' +
          (count === 0
            ? "Coming soon"
            : count + (count === 1 ? " project" : " projects")) +
          "</span></a>"
        );
      })
      .join("");
  }

  function renderProjects(host) {
    var data = window.JMK_DATA;
    var slug = host.getAttribute("data-category");
    var items = slug ? data.projectsIn(slug) : data.projects;

    if (!items.length) {
      host.classList.remove("work-grid");
      host.innerHTML =
        '<div class="empty" data-reveal>' +
        '<p style="margin:0 0 8px;color:var(--ink-900)">Nothing published in this category yet.</p>' +
        '<p style="margin:0;font-size:var(--text-sm)">' +
        "We've shot plenty of it — it just hasn't been written up here. " +
        '<a href="' +
        BASE +
        '#contact-us" style="color:var(--color-primary)">Ask us for examples</a>.</p>' +
        "</div>";
      return;
    }

    host.innerHTML = items
      .map(function (item, i) {
        var category = data.category(item.category);
        // On a single-category page the badge would repeat the page title.
        var badge = slug
          ? item.year
            ? '<span class="work-card__meta">' + esc(item.year) + "</span>"
            : ""
          : '<span class="work-card__badge' +
            BADGE_TONES[i % BADGE_TONES.length] +
            '">' +
            esc(category.name) +
            "</span>";

        return (
          '<a class="work-card" data-reveal href="' +
          BASE +
          "our-work/" +
          category.slug +
          '/">' +
          '<div class="work-card__media"><img src="' +
          BASE +
          esc(item.cover) +
          '" alt="' +
          esc(item.title) +
          '" loading="lazy"></div>' +
          (slug ? "" : badge) +
          '<h3 class="work-card__title">' +
          esc(item.title) +
          "</h3>" +
          '<p class="work-card__excerpt">' +
          esc(item.excerpt) +
          "</p>" +
          (slug ? badge : "") +
          "</a>"
        );
      })
      .join("");
  }

  function boot() {
    if (!window.JMK_DATA) {
      console.error("[JMK] site/data.js must load before site/work.js");
      return;
    }

    Array.prototype.forEach.call(
      document.querySelectorAll('[data-work="categories"]'),
      renderCategories
    );
    Array.prototype.forEach.call(
      document.querySelectorAll('[data-work="projects"]'),
      renderProjects
    );
  }

  // Runs before chrome.js boots, so the cards it creates are picked up by the
  // reveal observer along with everything else on the page.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
