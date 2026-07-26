/* JMK Studios — shared site chrome
 *
 * Builds the nav, full-screen menu (with the Our Work submenu), AI search,
 * splash, custom cursor, back-to-top and footer, then wires their behaviour.
 * Every page loads this, so the chrome is defined once.
 *
 * The homepage renders its content sections from _ds_bundle.js but switches
 * that bundle's own nav/footer/splash/cursor off — see site/home.js.
 *
 * Requires site/data.js.
 */
(function () {
  "use strict";

  /* --- Where are we? ---------------------------------------------------
   * Pages sit at different depths (/, /our-story/, /our-work/commercial/),
   * so every generated link needs a prefix back to the site root. Derive it
   * from this script's own src, which each page already has to get right.
   */
  var script = document.currentScript;
  var BASE = script ? script.src.replace(/site\/chrome\.js.*$/, "") : "";

  function url(href) {
    if (!href) return BASE || "./";
    if (href.charAt(0) === "#") return BASE + href;
    return BASE + href;
  }

  // Path of the current page relative to the site root, e.g. "our-work/commercial/".
  var HERE = (function () {
    try {
      var here = new URL(window.location.href);
      var root = new URL(BASE || "./", window.location.href);
      var rel = here.pathname.slice(root.pathname.length);
      return rel.replace(/index\.html$/, "");
    } catch (e) {
      return "";
    }
  })();

  var CONTACT = {
    phone: "+44 7784 859286",
    phoneHref: "tel:+447784859286",
    email: "contact@wearejmkstudios.io",
    studio: "London, UK",
    handle: "@wearejmkstudios",
    socials: [
      ["Instagram", "https://instagram.com/wearejmkstudios"],
      ["Facebook", "https://facebook.com/wearejmkstudios"],
      ["Youtube", "https://youtube.com/@wearejmkstudios"],
      ["Twitter", "https://twitter.com/wearejmkstudios"],
      ["LinkedIn", "https://linkedin.com/company/wearejmkstudios"],
      ["TikTok", "https://tiktok.com/@wearejmkstudios"]
    ]
  };

  /* --- Tiny DOM helper -------------------------------------------------- */

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === "class") node.className = attrs[key];
      else if (key === "html") node.innerHTML = attrs[key];
      else if (key === "text") node.textContent = attrs[key];
      else if (attrs[key] != null) node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) {
      if (child) node.appendChild(child);
    });
    return node;
  }

  var ICONS = {
    search:
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<circle cx="8.5" cy="8.5" r="6" stroke="currentColor" stroke-width="1.8"/>' +
      '<path d="M13 13L17 17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    arrow:
      '<svg width="26" height="26" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close:
      '<svg width="24" height="24" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<path d="M5 5L15 15M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    up:
      '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<path d="M10 15V4M10 4L4.5 9.5M10 4L15.5 9.5" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevron:
      '<svg width="22" height="22" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<path d="M5 8L10 13L15 8" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  // Hand-drawn hamburger: wobbly beziers plus a turbulence filter for a
  // sketched line quality. Matches the design system's menu mark.
  function menuIcon() {
    return (
      '<svg width="30" height="30" viewBox="0 0 30 30" style="display:block" aria-hidden="true">' +
      '<defs><filter id="jmk-sketch" x="-20%" y="-20%" width="140%" height="140%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="noise"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>' +
      "</filter></defs>" +
      '<g filter="url(#jmk-sketch)" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">' +
      '<path class="jmk-burger__line" d="M4.5 8.2 C10 7.4, 20 7.6, 25.3 8.6"/>' +
      '<path class="jmk-burger__line" d="M4.8 15.1 C12 14.6, 18 15.4, 25.1 14.7"/>' +
      '<path class="jmk-burger__line" d="M4.6 21.8 C11 22.6, 19 21.5, 25.4 22.3"/>' +
      '<path class="jmk-burger__x" d="M6 7 L24 23.5"/>' +
      '<path class="jmk-burger__x" d="M24 6.5 L6.3 23"/>' +
      "</g></svg>"
    );
  }

  /* --- Splash ------------------------------------------------------------ */

  function buildSplash() {
    var splash = el("div", { class: "jmk-splash", "aria-hidden": "true" }, [
      el("img", { src: url("assets/logo-full-colour.png"), alt: "" })
    ]);
    document.body.appendChild(splash);

    var MIN_MS = 1100;
    var start = Date.now();

    function finish() {
      window.setTimeout(function () {
        splash.classList.add("is-fading");
        window.setTimeout(function () {
          if (splash.parentNode) splash.parentNode.removeChild(splash);
        }, 480);
      }, Math.max(0, MIN_MS - (Date.now() - start)));
    }

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
  }

  /* --- Custom cursor ------------------------------------------------------ */

  function buildCursor() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    var ring = el("div", { class: "jmk-cursor__ring", "aria-hidden": "true" });
    var dot = el("div", { class: "jmk-cursor__dot", "aria-hidden": "true" });
    document.body.appendChild(ring);
    document.body.appendChild(dot);

    var pos = { x: 0, y: 0 };
    var trail = { x: 0, y: 0 };

    window.addEventListener("mousemove", function (event) {
      pos.x = event.clientX;
      pos.y = event.clientY;
      dot.style.transform =
        "translate3d(" + (pos.x - 3) + "px," + (pos.y - 3) + "px,0)";

      var over =
        event.target.closest &&
        event.target.closest('a, button, input, [data-cursor="link"]');
      ring.classList.toggle("is-big", !!over);
    });

    (function tick() {
      trail.x += (pos.x - trail.x) * 0.18;
      trail.y += (pos.y - trail.y) * 0.18;
      ring.style.transform =
        "translate3d(" + (trail.x - 20) + "px," + (trail.y - 20) + "px,0)";
      requestAnimationFrame(tick);
    })();
  }

  /* --- Nav + menu --------------------------------------------------------- */

  function isCurrent(href) {
    if (!href || href.charAt(0) === "#") return false;
    return HERE === href;
  }

  function buildNav() {
    var data = window.JMK_DATA;

    var searchBtn = el("button", {
      class: "jmk-iconbtn",
      type: "button",
      "aria-label": "Search",
      html: ICONS.search
    });

    var menuBtn = el("button", {
      class: "jmk-iconbtn jmk-burger",
      type: "button",
      "aria-label": "Menu",
      "aria-expanded": "false",
      "aria-controls": "jmk-menu",
      html: menuIcon()
    });

    var nav = el(
      "header",
      {
        class: "jmk-nav",
        "data-nav": document.body.getAttribute("data-nav") || "dark"
      },
      [
        el("a", { class: "jmk-nav__logo", href: url(""), "aria-label": "JMK Studios — home" }, [
          el("img", {
            class: "jmk-nav__logo--dark",
            src: url("assets/logo-white.png"),
            alt: "JMK Studios"
          }),
          el("img", {
            class: "jmk-nav__logo--light",
            src: url("assets/logo-full-colour.png"),
            alt: "JMK Studios"
          })
        ]),
        el("div", { class: "jmk-nav__actions" }, [searchBtn, menuBtn])
      ]
    );

    /* --- menu panel --- */
    var list = el("ul", { class: "jmk-menu__list" });

    data.nav.forEach(function (item, i) {
      var link = el("a", {
        class: "jmk-menu__link",
        href: url(item.href),
        text: item.label
      });
      if (isCurrent(item.href)) link.setAttribute("aria-current", "page");

      var row = el("div", { class: "jmk-menu__row" }, [link]);
      var li = el("li", { class: "jmk-menu__item" }, [row]);
      // Rows slide in one after another once the panel opens.
      li.style.transitionDelay = i * 45 + "ms";

      if (item.children && item.children.length) {
        var sub = el("ul", { class: "jmk-submenu", id: "jmk-submenu-" + i });

        var childIsCurrent = false;
        item.children.forEach(function (child) {
          var childLink = el("a", {
            class: "jmk-submenu__link",
            href: url(child.href),
            text: child.label
          });
          if (isCurrent(child.href)) {
            childLink.setAttribute("aria-current", "page");
            childIsCurrent = true;
          }
          sub.appendChild(el("li", null, [childLink]));
        });

        var toggle = el("button", {
          class: "jmk-menu__toggle",
          type: "button",
          "aria-expanded": "false",
          "aria-controls": sub.id,
          "aria-label": "Show " + item.label + " categories",
          html: ICONS.chevron
        });

        toggle.addEventListener("click", function () {
          var open = toggle.getAttribute("aria-expanded") === "true";
          toggle.setAttribute("aria-expanded", String(!open));
          sub.classList.toggle("is-open", !open);
        });

        row.appendChild(toggle);
        li.appendChild(sub);

        // Land on a category page and the submenu is already open on it.
        if (childIsCurrent || HERE.indexOf(item.href) === 0) {
          toggle.setAttribute("aria-expanded", "true");
          sub.classList.add("is-open");
        }
      }

      list.appendChild(li);
    });

    var meta = el("div", { class: "jmk-menu__meta" }, [
      el("a", { href: CONTACT.phoneHref, text: CONTACT.phone }),
      el("a", { href: "mailto:" + CONTACT.email, text: CONTACT.email }),
      el("span", { text: CONTACT.studio })
    ]);

    var menu = el("nav", {
      class: "jmk-menu",
      id: "jmk-menu",
      "aria-label": "Main"
    });
    menu.appendChild(list);
    menu.appendChild(meta);

    document.body.appendChild(nav);
    document.body.appendChild(menu);

    /* --- open/close --- */
    function setMenu(open) {
      menu.classList.toggle("is-open", open);
      nav.classList.toggle("is-menu-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }

    menuBtn.addEventListener("click", function () {
      setMenu(menu.classList.contains("is-open") === false);
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    /* --- scroll state --- */
    var lastY = window.scrollY;
    var ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        nav.classList.toggle("is-solid", y > 40);
        nav.classList.toggle("is-hidden", y > lastY && y > 120);
        lastY = y;
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return { search: searchBtn };
  }

  /* --- AI search ---------------------------------------------------------- */

  function buildSearch(trigger) {
    var input = el("input", {
      class: "jmk-search__input",
      type: "search",
      "aria-label": "Ask JMK anything",
      placeholder: "Ask JMK anything — our work, our story, our approach…"
    });

    var hint = el("div", {
      class: "jmk-search__hint",
      text: "Try “show me your paid media work” or “who founded JMK Studios”"
    });

    var form = el("form", { class: "jmk-search__form" }, [
      input,
      el("button", {
        class: "jmk-search__submit",
        type: "submit",
        "aria-label": "Search",
        html: ICONS.arrow
      })
    ]);

    var close = el("button", {
      class: "jmk-search__close",
      type: "button",
      "aria-label": "Close search",
      html: ICONS.close
    });

    var overlay = el("div", { class: "jmk-search", role: "dialog", "aria-modal": "true", "aria-label": "AI search" }, [
      el("div", { class: "jmk-search__inner" }, [
        el("div", { class: "jmk-search__eyebrow", text: "AI Search" }),
        form,
        hint
      ]),
      close
    ]);

    document.body.appendChild(overlay);

    function setOpen(open) {
      overlay.classList.toggle("is-open", open);
      if (open) input.focus();
      else trigger.focus();
    }

    trigger.addEventListener("click", function () {
      setOpen(true);
    });
    close.addEventListener("click", function () {
      setOpen(false);
    });
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && overlay.classList.contains("is-open")) setOpen(false);
    });

    // Not wired to anything yet — the overlay is a front end without a back end.
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!input.value.trim()) return;
      hint.textContent = "Thinking outside the box…";
      window.setTimeout(function () {
        hint.textContent = "Search isn’t connected yet — email " + CONTACT.email + " and a human will answer.";
      }, 900);
    });
  }

  /* --- Back to top --------------------------------------------------------- */

  function buildBackToTop() {
    var btn = el("button", {
      class: "jmk-totop",
      type: "button",
      "aria-label": "Back to top",
      html: ICONS.up
    });

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.body.appendChild(btn);

    window.addEventListener(
      "scroll",
      function () {
        btn.classList.toggle("is-visible", window.scrollY > 480);
      },
      { passive: true }
    );
  }

  /* --- Footer --------------------------------------------------------------- */

  function buildFooter() {
    var data = window.JMK_DATA;

    function column(label, children) {
      return el("div", { class: "jmk-footer__col" }, [
        el("span", { class: "jmk-footer__label", text: label })
      ].concat(children));
    }

    var socials = el(
      "div",
      { class: "jmk-footer__col" },
      CONTACT.socials.map(function (pair) {
        return el("a", {
          href: pair[1],
          target: "_blank",
          rel: "noreferrer",
          text: pair[0]
        });
      })
    );
    socials.appendChild(el("span", { class: "jmk-footer__handle", text: CONTACT.handle }));

    var footer = el("footer", { class: "jmk-footer" }, [
      el("div", { class: "jmk-footer__top" }, [
        el("img", {
          class: "jmk-footer__logo",
          src: url("assets/logo-full-colour.png"),
          alt: "JMK Studios"
        }),
        column("Phone & WhatsApp", [
          el("a", { href: CONTACT.phoneHref, text: CONTACT.phone })
        ]),
        column("Email", [
          el("a", { href: "mailto:" + CONTACT.email, text: CONTACT.email })
        ]),
        el("div", { class: "jmk-footer__col" }, [
          el("span", { class: "jmk-footer__label", text: "Socials" }),
          socials
        ]),
        column("Studio", [el("span", { class: "jmk-footer__value", text: CONTACT.studio })])
      ]),
      el("div", { class: "jmk-footer__bottom" }, [
        el(
          "nav",
          { class: "jmk-footer__nav", "aria-label": "Footer" },
          data.nav.map(function (item) {
            return el("a", { href: url(item.href), text: item.label });
          })
        ),
        el("div", { class: "jmk-footer__legal" }, [
          el("a", { href: url("cookie-policy/"), text: "Cookie Policy" }),
          el("a", { href: url("privacy-policy/"), text: "Privacy Policy" }),
          el("span", { text: "© JMK Studios. All Rights Reserved." })
        ])
      ])
    ]);

    document.body.appendChild(footer);
  }

  /* --- Reveal on scroll ------------------------------------------------------ */

  function buildReveal() {
    var targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    Array.prototype.forEach.call(targets, function (target, i) {
      // Stagger siblings slightly so a grid arrives in sequence, not as a block.
      target.style.transitionDelay = (i % 6) * 60 + "ms";
      observer.observe(target);
    });
  }

  /* --- Boot -------------------------------------------------------------------- */

  function boot() {
    if (!window.JMK_DATA) {
      console.error("[JMK] site/data.js must load before site/chrome.js");
      return;
    }
    buildSplash();
    buildCursor();
    var nav = buildNav();
    buildSearch(nav.search);
    buildBackToTop();
    if (!document.body.hasAttribute("data-no-footer")) buildFooter();
    buildReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
