/* JMK Studios — homepage wiring
 *
 * The homepage renders its content sections from _ds_bundle.js, but the site
 * chrome (splash, cursor, nav, footer, back-to-top) is shared with every other
 * page and lives in site/chrome.js. So the bundle's own copies are switched off
 * here rather than maintained twice.
 *
 * This works because the bundle's App reads its section components off
 * window.JMK when it renders, and React 18 schedules that render
 * asynchronously — so this script, which runs immediately after the bundle,
 * still gets in first.
 *
 * Load order: _ds_bundle.js -> site/data.js -> site/home.js -> site/chrome.js
 */
(function () {
  "use strict";

  var JMK = (window.JMK = window.JMK || {});
  var DS = window.JMKStudiosDesignSystem_f6070b || {};
  var data = window.JMK_DATA;
  var h = window.React && window.React.createElement;

  if (!h) {
    console.error("[JMK] React must load before site/home.js");
    return;
  }

  function none() {
    return null;
  }

  // Chrome now comes from site/chrome.js on every page, this one included.
  JMK.Splash = none;
  JMK.Cursor = none;
  JMK.Nav = none;
  JMK.Footer = none;
  JMK.BackToTop = none;

  /* --- Work -------------------------------------------------------------
   * Replaces the bundle's hard-coded version so the homepage reads from the
   * same source as the Our Work pages: real category names in the studio's
   * own order, and cards that link through to their category instead of "#".
   */
  var BADGE_TONES = ["", " work-card__badge--blue", " work-card__badge--dark"];

  function Work() {
    var Reveal = JMK.Reveal;
    var Tag = DS.Tag;
    var React = window.React;

    var filters = ["All"].concat(
      data.categories.map(function (c) {
        return c.name;
      })
    );

    var active = React.useState("All");
    var setActive = active[1];
    active = active[0];

    var items =
      active === "All"
        ? data.projects
        : data.projects.filter(function (p) {
            return data.category(p.category).name === active;
          });

    return h(
      "section",
      {
        id: "our-work",
        style: {
          background: "var(--color-surface-sunken)",
          padding: "140px var(--page-gutter)"
        }
      },
      h(
        Reveal,
        null,
        h(
          "div",
          { style: { marginBottom: 48 } },
          h(
            "h2",
            {
              style: {
                fontFamily: "var(--font-editorial)",
                fontSize: "clamp(36px,5vw,64px)",
                margin: "0 0 32px",
                color: "var(--ink-900)"
              }
            },
            "Our Work"
          ),
          h(
            "div",
            { style: { display: "flex", gap: 8, flexWrap: "wrap" } },
            filters.map(function (f) {
              return h(
                Tag,
                {
                  key: f,
                  active: active === f,
                  onClick: function () {
                    setActive(f);
                  }
                },
                f
              );
            })
          )
        )
      ),
      h(
        "div",
        { className: "work-grid", style: { marginBottom: 96 } },
        items.map(function (item, i) {
          var category = data.category(item.category);
          return h(
            Reveal,
            { key: item.title + i, delay: i * 50 },
            h(
              "a",
              { className: "work-card", href: "our-work/" + category.slug + "/" },
              h(
                "div",
                { className: "work-card__media" },
                h("img", { src: item.cover, alt: item.title, loading: "lazy" })
              ),
              h(
                "span",
                {
                  className:
                    "work-card__badge" + BADGE_TONES[i % BADGE_TONES.length]
                },
                category.name
              ),
              h("div", { className: "work-card__title" }, item.title),
              h("p", { className: "work-card__excerpt" }, item.excerpt)
            )
          );
        })
      ),
      h(
        Reveal,
        null,
        h(
          "div",
          {
            style: {
              borderTop: "1px solid var(--color-border)",
              paddingTop: 56
            }
          },
          h(
            "div",
            {
              style: {
                fontFamily: "var(--font-ui)",
                fontSize: "var(--text-2xs)",
                letterSpacing: "var(--tracking-wider)",
                textTransform: "uppercase",
                color: "var(--ink-500)",
                fontWeight: 600,
                marginBottom: 8
              }
            },
            "Some of Our Clients"
          ),
          h(
            "p",
            {
              style: {
                fontFamily: "var(--font-ui)",
                fontSize: "var(--text-base)",
                color: "var(--ink-500)",
                margin: "0 0 32px"
              }
            },
            "That we've helped turn ideas into magic."
          ),
          h(
            "div",
            {
              style: {
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                marginBottom: 24
              }
            },
            h("img", {
              src: "assets/clients/client-logos-marquee.gif",
              alt: "Client logos",
              style: { display: "block", width: "100%", height: "auto" }
            })
          ),
          h(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 16,
                maxWidth: 420
              }
            },
            [
              { name: "Shopify Partners", src: "assets/clients/shopify-partners.png" },
              { name: "Wix Partner — Creator", src: "assets/clients/wix-partner-creator.png" }
            ].map(function (c) {
              return h(
                "div",
                {
                  key: c.name,
                  style: {
                    aspectRatio: "3/1",
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-md)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 16
                  }
                },
                h("img", {
                  src: c.src,
                  alt: c.name,
                  style: { maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }
                })
              );
            })
          )
        )
      )
    );
  }

  JMK.Work = Work;

  /* --- Deep links from the homepage teasers ------------------------------
   * The Story, Expertise and Originals sections stay on the homepage as
   * summaries; each now needs a way through to its full page. The bundle has
   * no slot for that, so the links are appended after render.
   */
  var MORE = [
    ["our-story", "our-story/", "Read our story"],
    ["our-expertise", "our-expertise/", "All six service lines"],
    ["our-originals", "our-originals/", "Read Our Originals"],
    ["our-work", "our-work/", "Browse all work"]
  ];

  function addDeepLinks() {
    MORE.forEach(function (entry) {
      var section = document.getElementById(entry[0]);
      if (!section || section.querySelector(".jmk-more")) return;

      var link = document.createElement("a");
      link.className = "jmk-more";
      link.href = entry[1];
      link.textContent = entry[2];
      section.appendChild(link);
    });
  }

  // The bundle renders asynchronously, so wait for the sections to exist.
  var tries = 0;
  (function waitForSections() {
    if (document.getElementById("our-work") || tries++ > 40) {
      addDeepLinks();
      return;
    }
    window.setTimeout(waitForSections, 50);
  })();
})();
