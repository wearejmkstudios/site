/* JMK Studios — shared site data
 *
 * Single source of truth for navigation and Our Work content. The homepage
 * grid, the Our Work index and the eight category pages all read from here, so
 * a category renamed in this file is renamed everywhere.
 *
 * Loaded as a plain script; exposes window.JMK_DATA.
 */
(function () {
  "use strict";

  // Work categories, in menu order. `slug` is also the directory name under
  // /our-work/, so changing one means moving a directory.
  //
  // `tagline` is the one-liner on the Our Work index card. The longer intro
  // for each category lives in that category's own page, not here — one place
  // per piece of copy.
  var CATEGORIES = [
    {
      slug: "web-design",
      name: "Web Design",
      tagline: "Sites that carry the brand, not just the content."
    },
    {
      slug: "music-videos",
      name: "Music Videos",
      tagline: "The record, made visible."
    },
    {
      slug: "commercial",
      name: "Commercial",
      tagline: "Work that has to sell something."
    },
    {
      slug: "editorial",
      name: "Editorial",
      tagline: "Styled, considered, contrast-driven."
    },
    {
      slug: "lifestyle-fashion",
      name: "Lifestyle & Fashion",
      tagline: "Culturally observed, never staged."
    },
    {
      slug: "documentary-bts",
      name: "Documentary & BTS",
      tagline: "What happened, while it happened."
    },
    {
      slug: "corporate-live-events",
      name: "Corporate & Live Events",
      tagline: "From set-up to last dance."
    },
    {
      slug: "personal-life-events",
      name: "Personal & Life Events",
      tagline: "The ones you only get to shoot once."
    }
  ];

  // Project covers resolve to assets/photography/<file>. Nothing here is
  // final — titles and services carry over from the design system; excerpts
  // and years still need confirming against the studio's own records.
  var PROJECTS = [
    {
      title: 'Simba & KSI "Loose" Activation Campaign',
      category: "commercial",
      year: "2023",
      excerpt:
        "A high-energy retail activation built to launch Simba & KSI's Loose drink.",
      cover: "assets/photography/photo-work-01.jpg"
    },
    {
      title: "Kickers Campaign",
      category: "commercial",
      year: "2022",
      excerpt:
        "Product-led commercial work spotlighting the brand's heritage silhouette.",
      cover: "assets/photography/photo-work-commercial.jpg"
    },
    {
      title: "St. Luce Brothers",
      category: "music-videos",
      year: "2022",
      excerpt: "A music video production capturing raw performance and energy.",
      cover: "assets/photography/work-music-videos.jpg"
    },
    {
      title: "OG Emmy — Editorial Shoot",
      category: "editorial",
      year: "2021",
      excerpt:
        "Styled editorial photography built around bold, contrast-driven visuals.",
      cover: "assets/photography/work-editorial.jpg"
    },
    {
      title: "Behind the Scenes — Mercy Worldwide 2018",
      category: "lifestyle-fashion",
      year: "2018",
      excerpt: "Lifestyle storytelling shot on the road with Mercy Worldwide.",
      cover: "assets/photography/work-lifestyle-fashion.jpg"
    },
    {
      title: "Behind the Scenes — Tom Bryan",
      category: "documentary-bts",
      year: "2020",
      excerpt:
        "On-location behind-the-scenes coverage of Tom Bryan's creative process.",
      cover: "assets/photography/work-documentary-bts.jpg"
    },
    {
      title: "SALT — Halloween Party 2022",
      category: "corporate-live-events",
      year: "2022",
      excerpt: "Full event coverage from set-up through to last dance.",
      cover: "assets/photography/work-corporate-events.jpg"
    },
    {
      title: "Wedding Photography",
      category: "personal-life-events",
      year: "2023",
      excerpt: "Candid, unscripted moments from a real celebration day.",
      cover: "assets/photography/work-personal-life-events.jpg"
    }
  ];

  // Top-level menu. `children` renders as a submenu.
  var NAV = [
    { label: "Home", href: "" },
    { label: "Our Story", href: "our-story/" },
    {
      label: "Our Work",
      href: "our-work/",
      children: CATEGORIES.map(function (c) {
        return { label: c.name, href: "our-work/" + c.slug + "/" };
      })
    },
    { label: "Our Expertise", href: "our-expertise/" },
    { label: "Our Originals", href: "our-originals/" },
    { label: "Our Awards", href: "#our-awards" },
    { label: "Contact Us", href: "#contact-us" }
  ];

  window.JMK_DATA = {
    categories: CATEGORIES,
    projects: PROJECTS,
    nav: NAV,

    category: function (slug) {
      return CATEGORIES.filter(function (c) {
        return c.slug === slug;
      })[0];
    },

    projectsIn: function (slug) {
      return PROJECTS.filter(function (p) {
        return p.category === slug;
      });
    }
  };
})();
