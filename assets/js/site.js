/* ==========================================================================
   Pravesh Paper Pvt. Ltd. — Site Data & Interactive Controls
   Updated with confirmed Owner Website Requirements Form responses (2026-12-24).
   ========================================================================== */

window.PP_CONFIG = {
  legalName: "PRAVESH PAPER PRIVATE LIMITED",
  tradeName: "Pravesh Paper Pvt. Ltd.",
  tagline: "Complete Paper Solutions",
  foundedYear: 2002,
  email: "info@praveshpaper.com",
  salesAlertEmail: "sales@praveshpaper.com",
  salesPhone: "+91 95990 82338",
  salesPhoneHref: "tel:+919599082338",
  whatsappNumber: "+91 95990 82338",
  whatsappDigits: "919599082338",
  businessHours: "Mon–Sat: 10:30 AM – 7:00 PM | Sun: Closed",
  address: "V/2389, Room No. 105 (Mezzanine Floor), Chatta Shahji, Chawri Bazar, Delhi – 110006, India",
  gbpUrl: "https://share.google/swHBVy9iUft95Nh8O",
  sourcingRegions: "USA, Europe, Australia, Indonesia & China"
};

/* Core paper & board catalog — top-selling grades listed first (IDs preserved) */
window.PP_GRADES = [
  /* Priority / Top-Selling Sequence */
  { id: 1, name: "C1S Gloss (Chromo)", cat: "Printing", aliases: "chromo coated 1 side gloss label wrapper", img: "assets/img/grades/woodfree-c1s.jpg", apps: "Labels, covers, FMCG sleeves, packaging wraps" },
  { id: 34, name: "Chapati Wrapper Paper", cat: "Specialty", aliases: "chapati roti food wrap moisture oil resistant", img: "assets/img/grades/chapati-wrapper.jpg", apps: "Food-grade chapati/roti wrapping, oil & moisture-resistant wrap" },
  { id: 13, name: "SBS Board / FBB", cat: "Packaging", aliases: "SBS FBB solid bleached sulphate folding box board ivory", img: "assets/img/grades/sbs.jpg", apps: "Pharma, cosmetics, FMCG & luxury cartons" },
  { id: 6, name: "LWC Paper", cat: "Printing", aliases: "lightweight coated LWC magazine catalog", img: "assets/img/grades/lwc.jpg", apps: "Magazines, catalogs, retail inserts" },
  { id: 17, name: "MG Bleached Kraft", cat: "Packaging", aliases: "MG machine glazed bleached white kraft wrap", img: "assets/img/grades/mg-bleached-kraft.jpg", apps: "Food wraps, pharmacy pouches, retail bags" },

  /* Printing & Writing */
  { id: 2, name: "C2S Gloss", cat: "Printing", aliases: "woodfree coated 2 side gloss art paper", img: "assets/img/grades/woodfree-c2s.jpg", apps: "Brochures, catalogs, magazines, commercial print" },
  { id: 3, name: "C2S Matt", cat: "Printing", aliases: "woodfree coated 2 side matt matte art paper", img: "assets/img/grades/c2s-matt.jpg", apps: "Annual reports, luxury catalogs, corporate print" },
  { id: 4, name: "Art Paper", cat: "Printing", aliases: "art paper gloss matt coated printing", img: "assets/img/grades/art-paper.jpg", apps: "High-definition offset print, brochures, books" },
  { id: 5, name: "Cast Coated Hi-Gloss (Mirror Coat)", cat: "Printing", aliases: "mirror coat cast coated hi-gloss luxury label", img: "assets/img/grades/cast-coated.jpg", apps: "Premium labels, invitations, luxury print" },
  { id: 7, name: "Glaze Paper (SCA)", cat: "Printing", aliases: "SCA super calendared glaze paper flyers", img: "assets/img/grades/super-calendared.jpg", apps: "High-volume catalogs, flyers, retail print" },
  { id: 8, name: "Newsprint Paper", cat: "Printing", aliases: "newsprint newspaper flyer bulk publishing", img: "assets/img/grades/newsprint.jpg", apps: "Newspapers, flyers, bulk publishing" },
  { id: 9, name: "Directory Paper", cat: "Printing", aliases: "directory bible thin manual paper", img: "assets/img/grades/directory-paper.jpg", apps: "Directories, manuals, thin-paper books" },
  { id: 10, name: "Book Paper (Cream Shade)", cat: "Printing", aliases: "book paper cream shade bulky publishing novel", img: "assets/img/grades/book-paper.jpg", apps: "Novels, textbooks, publishing houses" },
  { id: 11, name: "Woodfree Uncoated Paper", cat: "Printing", aliases: "WFU maplitho offset writing printing", img: "assets/img/grades/woodfree-uncoated.jpg", apps: "Notebooks, textbooks, stationery, offset print" },

  /* Packaging & Kraft */
  { id: 12, name: "Coated 1 Side Gloss (Packaging)", cat: "Packaging", aliases: "C1S packaging gloss board carton", img: "assets/img/grades/coated-1-side-gloss.jpg", apps: "Cartons, FMCG boxes, sleeves & labels" },
  { id: 14, name: "Uncoated Board", cat: "Packaging", aliases: "uncoated board folding carton industrial", img: "assets/img/grades/fbb.jpg", apps: "Rigid boxes, tags, covers, packaging inserts" },
  { id: 15, name: "Cup Stock", cat: "Packaging", aliases: "cup stock paper cup QSR board", img: "assets/img/grades/cup-stock.jpg", apps: "Paper cups, QSR beverage & food containers" },
  { id: 16, name: "PE Coated Board", cat: "Packaging", aliases: "PE poly coated moisture barrier food board", img: "assets/img/grades/pe-coated-board.jpg", apps: "Moisture-barrier food packaging, cups, trays" },
  { id: 18, name: "Bleached Kraft Paper", cat: "Packaging", aliases: "bleached white kraft paper carry bag", img: "assets/img/grades/bleached-kraft.jpg", apps: "Carry bags, food wraps, retail packaging" },
  { id: 19, name: "Natural Bag Kraft", cat: "Packaging", aliases: "natural brown bag kraft shopping mailer e-commerce", img: "assets/img/grades/natural-bag-kraft.jpg", apps: "Carry bags, e-commerce mailers, food takeaway bags" },
  { id: 20, name: "Sack Kraft", cat: "Packaging", aliases: "sack kraft cement agro heavy duty bag", img: "assets/img/grades/sack-kraft.jpg", apps: "Industrial sacks, cement & agro bags, mailers" },
  { id: 21, name: "Kraft Liner Board (KLB)", cat: "Packaging", aliases: "KLB kraft liner corrugated box shipping", img: "assets/img/grades/kraft-liner-board.jpg", apps: "Corrugated boxes, export shipping cartons" },
  { id: 22, name: "White Top Kraft Liner (WTL)", cat: "Packaging", aliases: "WTL white top kraft liner display box", img: "assets/img/grades/white-top-liner.jpg", apps: "Printed corrugated display & e-commerce boxes" },
  { id: 23, name: "Test Liner (TL)", cat: "Packaging", aliases: "TL test liner corrugated kraft", img: "assets/img/grades/test-liner.jpg", apps: "Corrugated packaging layers & shipping cartons" },
  { id: 24, name: "Fluting (Medium)", cat: "Packaging", aliases: "fluting medium corrugating inner box", img: "assets/img/grades/fluting-medium.jpg", apps: "Inner corrugated box medium" },

  /* Specialty & Industrial */
  { id: 25, name: "Release Base Paper (CCK)", cat: "Specialty", aliases: "CCK clay coated kraft release base liner", img: "assets/img/grades/release-base-cck.jpg", apps: "Self-adhesive labels, graphic films, industrial liners" },
  { id: 26, name: "Release Base Paper (SCK)", cat: "Specialty", aliases: "SCK super calendared kraft release liner", img: "assets/img/grades/release-base-sck.jpg", apps: "Tapes, labels, adhesive converting liners" },
  { id: 27, name: "Glassine Paper", cat: "Specialty", aliases: "glassine translucent release liner food barrier", img: "assets/img/grades/glassine-paper.jpg", apps: "Label release liners, protective interleaving, packaging" },
  { id: 28, name: "Tracing Paper", cat: "Specialty", aliases: "tracing translucent drafting overlay architecture", img: "assets/img/grades/tracing-paper.jpg", apps: "Architecture, drafting, luxury print overlays" },
  { id: 29, name: "Decor Paper", cat: "Specialty", aliases: "decor laminate furniture interior base paper", img: "assets/img/grades/decor-paper.jpg", apps: "Laminates, furniture, interior surfaces" },
  { id: 30, name: "Self-Adhesive Paper (Gummed Paper)", cat: "Specialty", aliases: "self adhesive sticker gummed label paper", img: "assets/img/grades/self-adhesive-paper.jpg", apps: "Stickers, logistics & product labels" },
  { id: 31, name: "Medical Paper", cat: "Specialty", aliases: "medical grade sterilization healthcare pouch paper", img: "assets/img/grades/tissue-paper.jpg", apps: "Medical pouches, sterilization wraps, healthcare packs" },
  { id: 32, name: "Thermal Paper", cat: "Specialty", aliases: "thermal POS receipt barcode jumbo roll", img: "assets/img/grades/thermal-paper.jpg", apps: "POS billing rolls, receipts, barcode labels" },
  { id: 33, name: "Greaseproof / Parchment / OGR Paper", cat: "Specialty", aliases: "OGR greaseproof parchment oil resistant bakery butter", img: "assets/img/grades/greaseproof-ogr.jpg", apps: "Bakery, QSR food wrap, oil-resistant packs" }
];

(function () {
  "use strict";

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function waUrl(message) {
    return "https://wa.me/" + window.PP_CONFIG.whatsappDigits + "?text=" + encodeURIComponent(message);
  }

  /* 1. Mobile navigation drawer + expandable mobile search coordination */
  var menuBtn = document.getElementById("mobileMenuBtn");
  var navLinks = document.getElementById("navLinks");
  var mobSearchBtn = document.getElementById("mobileSearchBtn");
  var mobSearchBar = document.getElementById("mobileSearchBar");
  var mobSearchInput = document.getElementById("mobileSearchInput");

  var menuClosedHtml = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>Menu';
  var menuOpenHtml = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>Close';

  function setMenuState(open) {
    if (!menuBtn || !navLinks) return;
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.innerHTML = open ? menuOpenHtml : menuClosedHtml;
    if (open && mobSearchBar) setMobSearchState(false);
  }
  function setMobSearchState(open) {
    if (!mobSearchBtn || !mobSearchBar) return;
    mobSearchBar.classList.toggle("open", open);
    mobSearchBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      if (navLinks && navLinks.classList.contains("open")) setMenuState(false);
      if (mobSearchInput) setTimeout(function () { mobSearchInput.focus(); }, 60);
    }
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setMenuState(!navLinks.classList.contains("open"));
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenuState(false); });
    });
    document.addEventListener("click", function (e) {
      if (navLinks.classList.contains("open") && !e.target.closest(".sl-navbar")) {
        setMenuState(false);
      }
      if (mobSearchBar && mobSearchBar.classList.contains("open") && !e.target.closest(".sl-header")) {
        setMobSearchState(false);
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (navLinks.classList.contains("open")) { setMenuState(false); menuBtn.focus(); }
        if (mobSearchBar && mobSearchBar.classList.contains("open")) { setMobSearchState(false); mobSearchBtn.focus(); }
      }
    });
  }
  if (mobSearchBtn && mobSearchBar) {
    mobSearchBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setMobSearchState(!mobSearchBar.classList.contains("open"));
    });
  }

  /* 2. Integrated Product Search Autocomplete (Desktop + Mobile) */
  function searchGrades(q) {
    var term = q.trim().toLowerCase();
    if (!term) return [];
    return window.PP_GRADES.filter(function (g) {
      return (g.name + " " + g.cat + " " + g.aliases + " " + g.apps).toLowerCase().indexOf(term) !== -1;
    }).sort(function (a, b) {
      var aName = a.name.toLowerCase().indexOf(term) === 0 ? 0 : (a.name.toLowerCase().indexOf(term) !== -1 ? 1 : 2);
      var bName = b.name.toLowerCase().indexOf(term) === 0 ? 0 : (b.name.toLowerCase().indexOf(term) !== -1 ? 1 : 2);
      return aName - bName;
    }).slice(0, 8);
  }

  function bindSearchWidget(inputId, dropId) {
    var input = document.getElementById(inputId);
    var drop = document.getElementById(dropId);
    if (!input || !drop) return;
    var activeIdx = -1;

    function updateActive() {
      var items = drop.querySelectorAll(".search-result[data-id]");
      items.forEach(function (el, i) { el.classList.toggle("is-active", i === activeIdx); });
      if (activeIdx >= 0 && items[activeIdx]) items[activeIdx].scrollIntoView({ block: "nearest" });
    }

    function renderDrop(q) {
      var term = q.trim();
      activeIdx = -1;
      if (!term) {
        drop.classList.remove("open");
        drop.innerHTML = "";
        input.setAttribute("aria-expanded", "false");
        return;
      }
      var hits = searchGrades(term);
      if (!hits.length) {
        var chips = ["SBS", "C2S", "KLB", "CCK", "OGR"].map(function (t) {
          return '<button type="button" class="search-suggest-chip" data-suggest="' + t + '">' + t + '</button>';
        }).join("");
        drop.innerHTML =
          '<div class="search-empty">' +
            '<strong>No paper grade matched &ldquo;' + escapeHtml(term) + '&rdquo;</strong>' +
            '<span>Try a common abbreviation or browse all paper grades:</span>' +
            '<div class="search-suggest-row">' + chips + '</div>' +
          '</div>';
      } else {
        drop.innerHTML = hits.map(function (g) {
          return '<button type="button" role="option" class="search-result" data-id="' + g.id + '">' +
            '<div class="search-result-main">' +
              '<span class="search-result-name">' + escapeHtml(g.name) + '</span>' +
              '<span class="search-result-apps">' + escapeHtml(g.apps) + '</span>' +
            '</div>' +
            '<span class="grade-chip chip-' + escapeHtml(g.cat) + '">' + escapeHtml(g.cat) + '</span>' +
          '</button>';
        }).join("") +
        '<a class="search-view-all" href="products.html?q=' + encodeURIComponent(term) + '">View all matches for &ldquo;' + escapeHtml(term) + '&rdquo; &rarr;</a>';
      }
      drop.classList.add("open");
      input.setAttribute("aria-expanded", "true");
    }

    input.addEventListener("input", function () { renderDrop(input.value); });
    input.addEventListener("focus", function () { if (input.value.trim()) renderDrop(input.value); });
    input.addEventListener("keydown", function (e) {
      var items = drop.querySelectorAll(".search-result[data-id]");
      if (e.key === "ArrowDown" && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % items.length;
        updateActive();
      } else if (e.key === "ArrowUp" && items.length) {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + items.length) % items.length;
        updateActive();
      } else if (e.key === "Escape") {
        drop.classList.remove("open");
        input.setAttribute("aria-expanded", "false");
      } else if (e.key === "Enter") {
        if (activeIdx >= 0 && items[activeIdx]) {
          e.preventDefault();
          window.location.href = "product.html?id=" + encodeURIComponent(items[activeIdx].getAttribute("data-id"));
        } else if (input.value.trim()) {
          e.preventDefault();
          window.location.href = "products.html?q=" + encodeURIComponent(input.value.trim());
        }
      }
    });
    drop.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-suggest]");
      if (chip) {
        input.value = chip.getAttribute("data-suggest");
        renderDrop(input.value);
        input.focus();
        return;
      }
      var btn = e.target.closest(".search-result[data-id]");
      if (!btn) return;
      window.location.href = "product.html?id=" + encodeURIComponent(btn.getAttribute("data-id"));
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".sl-search-wrap")) {
        drop.classList.remove("open");
        input.setAttribute("aria-expanded", "false");
      }
    });
  }

  bindSearchWidget("globalSearch", "globalSearchDrop");
  bindSearchWidget("mobileSearchInput", "mobileSearchDrop");

  /* 2b. Header Products Dropdown (3-column mega-menu + mobile accordion) */
  var navDropdowns = document.querySelectorAll(".nav-dropdown");
  if (navDropdowns.length) {
    var ddCats = [
      { key: "Printing", label: "Printing & Writing" },
      { key: "Packaging", label: "Packaging & Kraft" },
      { key: "Specialty", label: "Specialty & Industrial" }
    ];
    var desktopColsHtml = ddCats.map(function (c) {
      var items = window.PP_GRADES.filter(function (g) { return g.cat === c.key; });
      return '<div class="nav-dd-col">' +
        '<a class="nav-dd-col-head" href="products.html?cat=' + encodeURIComponent(c.key) + '">' +
          escapeHtml(c.label) +
        '</a>' +
        '<ul class="nav-dd-list">' +
          items.map(function (g) {
            return '<li><a href="product.html?id=' + encodeURIComponent(g.id) + '">' + escapeHtml(g.name) + '</a></li>';
          }).join("") +
        '</ul>' +
      '</div>';
    }).join("");

    var mobileLinksHtml = ddCats.map(function (c) {
      return '<a href="products.html?cat=' + encodeURIComponent(c.key) + '">' + escapeHtml(c.label) + '</a>';
    }).join("") +
      '<a class="nav-dd-mob-all" href="products.html">View All Grades &rarr;</a>';

    navDropdowns.forEach(function (dd) {
      var menu = dd.querySelector(".nav-dd-menu");
      var toggle = dd.querySelector(".nav-dd-toggle");
      var closeTimer = null;

      function setOpen(open) {
        if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
        dd.classList.toggle("is-open", open);
        if (toggle) toggle.setAttribute("aria-expanded", String(open));
      }
      function scheduleClose() {
        if (closeTimer) clearTimeout(closeTimer);
        closeTimer = setTimeout(function () { setOpen(false); }, 180);
      }

      if (menu) {
        menu.innerHTML =
          '<div class="nav-dd-scroll">' +
            '<div class="nav-dd-grid">' + desktopColsHtml + '</div>' +
            '<div class="nav-dd-footer">' +
              '<span><strong>Supply Formats:</strong> Original Reel &bull; Slit Reel &bull; Custom Sheets</span>' +
              '<a class="nav-dd-all" href="products.html">View All Paper &amp; Board Grades &rarr;</a>' +
            '</div>' +
            '<div class="nav-dd-mob-only">' + mobileLinksHtml + '</div>' +
          '</div>';
      }

      /* Desktop hover-intent (smooth cursor movement, zero flicker) */
      dd.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse" || window.innerWidth <= 960) return;
        setOpen(true);
      });
      dd.addEventListener("pointerleave", function (e) {
        if (e.pointerType !== "mouse" || window.innerWidth <= 960) return;
        scheduleClose();
      });

      /* Click toggle works cleanly on both desktop and mobile */
      if (toggle) {
        toggle.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          var next = !dd.classList.contains("is-open");
          setOpen(next);
          if (!next) toggle.blur();
        });
      }
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-dropdown")) {
        navDropdowns.forEach(function (dd) {
          dd.classList.remove("is-open");
          var t = dd.querySelector(".nav-dd-toggle");
          if (t) t.setAttribute("aria-expanded", "false");
        });
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        navDropdowns.forEach(function (dd) {
          dd.classList.remove("is-open");
          var t = dd.querySelector(".nav-dd-toggle");
          if (t) { t.setAttribute("aria-expanded", "false"); t.blur(); }
        });
      }
    });
  }

  /* 3. Render grade card HTML (Single primary action: Request Quote • Links to product.html) */
  function buildGradeCard(g) {
    var detailUrl = "product.html?id=" + encodeURIComponent(g.id);
    return '<article class="grade-card">' +
      '<a class="grade-thumb-link" href="' + detailUrl + '" aria-label="View details for ' + escapeHtml(g.name) + '">' +
        '<img class="grade-thumb" src="' + escapeHtml(g.img) + '" alt="' + escapeHtml(g.name) + '" loading="lazy" width="320" height="200" />' +
      '</a>' +
      '<div class="grade-body">' +
        '<div>' +
          '<span class="grade-chip chip-' + escapeHtml(g.cat) + '">' + escapeHtml(g.cat) + '</span>' +
          '<h3 class="grade-title"><a href="' + detailUrl + '">' + escapeHtml(g.name) + '</a></h3>' +
          '<div class="grade-specs">' +
            '<span><strong>Applications:</strong> ' + escapeHtml(g.apps) + '</span>' +
          '</div>' +
          '<div class="grade-formats" aria-label="Available supply formats">' +
            '<span class="grade-format-pill">Reel / Roll</span>' +
            '<span class="grade-format-pill">Sheet (Custom Size)</span>' +
          '</div>' +
        '</div>' +
        '<div class="grade-footer">' +
          '<a class="btn btn-blue btn-sm grade-quote-btn" href="enquiry.html?grade=' + encodeURIComponent(g.name) + '">Request Quote</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  /* 3b. Dynamic Product Detail Page renderer (product.html) */
  var pdRoot = document.getElementById("productDetailRoot");
  if (pdRoot) {
    var pdParams = new URLSearchParams(window.location.search);
    var pdId = parseInt(pdParams.get("id") || "", 10);
    var pdNameParam = (pdParams.get("grade") || "").trim().toLowerCase();
    var grade = null;
    if (!isNaN(pdId)) {
      grade = window.PP_GRADES.find(function (x) { return x.id === pdId; }) || null;
    } else if (pdNameParam) {
      grade = window.PP_GRADES.find(function (x) { return x.name.toLowerCase() === pdNameParam; }) || null;
    }
    if (!grade) {
      pdRoot.innerHTML =
        '<div class="info-card" style="max-width:620px;margin:0 auto;text-align:center;">' +
          '<h2>Product not found</h2>' +
          '<p>Please browse our complete catalog of paper and board grades or use the header search bar.</p>' +
          '<div style="margin-top:16px;"><a class="btn btn-blue" href="products.html">Browse All Paper Grades</a></div>' +
        '</div>';
    } else {
      document.title = grade.name + " | Pravesh Paper Pvt. Ltd.";
      var bcCat = document.getElementById("pdBreadcrumbCat");
      var bcName = document.getElementById("pdBreadcrumbName");
      var heroTitle = document.getElementById("pdHeroTitle");
      var heroCat = document.getElementById("pdHeroCat");
      if (bcCat) { bcCat.textContent = grade.cat; bcCat.href = "products.html?cat=" + encodeURIComponent(grade.cat); }
      if (bcName) bcName.textContent = grade.name;
      if (heroTitle) heroTitle.textContent = grade.name;
      if (heroCat) heroCat.textContent = grade.cat + " grade sourced through global partner mills and imported via Mundra Port.";

      var catDescMap = {
        Printing: "part of Pravesh Paper's Printing & Writing paper portfolio, supplied for commercial printing, publishing and converting requirements.",
        Packaging: "part of Pravesh Paper's Packaging & Kraft portfolio, supporting carton manufacturers, converters and industrial packaging operations.",
        Specialty: "part of Pravesh Paper's Specialty & Industrial paper portfolio, catering to specialized converting, labeling and food/healthcare packaging applications."
      };

      var related = window.PP_GRADES.filter(function (x) { return x.cat === grade.cat && x.id !== grade.id; }).slice(0, 3);

      pdRoot.innerHTML =
        '<div class="pd-layout">' +
          '<div class="pd-media">' +
            '<img src="' + escapeHtml(grade.img) + '" alt="' + escapeHtml(grade.name) + '" width="640" height="420" />' +
          '</div>' +
          '<div class="pd-info">' +
            '<span class="grade-chip chip-' + escapeHtml(grade.cat) + '">' + escapeHtml(grade.cat) + '</span>' +
            '<h2>' + escapeHtml(grade.name) + '</h2>' +
            '<p class="pd-desc">' + escapeHtml(grade.name) + ' is ' + escapeHtml(catDescMap[grade.cat] || "supplied by Pravesh Paper Pvt. Ltd.") + '</p>' +

            '<div class="pd-block">' +
              '<h3>Typical Applications</h3>' +
              '<p>' + escapeHtml(grade.apps) + '</p>' +
            '</div>' +

            '<div class="pd-block">' +
              '<h3>Available Supply Formats</h3>' +
              '<div class="pd-formats-grid">' +
                '<div class="pd-format-box">' +
                  '<strong>Reel / Roll Form</strong>' +
                  '<span>Original mill reels or custom-slit narrower reels. Available at Mundra &amp; Libaspur.</span>' +
                '</div>' +
                '<div class="pd-format-box">' +
                  '<strong>Sheet Form (Custom Sizes)</strong>' +
                  '<span>Converted to customer dimensions (e.g., 23 &times; 36 in, 20 &times; 30 in) with order-based quantities &amp; bundling. Libaspur, Delhi only.</span>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="pd-specs-card">' +
              '<h3>Supply &amp; Enquiry Information</h3>' +
              '<ul class="pd-spec-list">' +
                '<li><span>Category</span><strong>' + escapeHtml(grade.cat) + '</strong></li>' +
                '<li><span>Import Port</span><strong>Mundra Port, Gujarat</strong></li>' +
                '<li><span>Distribution</span><strong>Direct from Mundra or via Libaspur, Delhi</strong></li>' +
                '<li><span>Mundra Capabilities</span><strong>Original reel supply &amp; slitting only (sheeting not available)</strong></li>' +
                '<li><span>Libaspur Capabilities</span><strong>Slitting, sheeting, rewinding &amp; protective packaging</strong></li>' +
                '<li><span>Packaging</span><strong>Protective reel wrap &amp; edge guards; custom sheet bundles (e.g., 500 sheets where requested)</strong></li>' +
                '<li><span>GSM, Sizes &amp; Terms</span><strong>Confirmed on enquiry</strong></li>' +
              '</ul>' +
            '</div>' +

            '<div class="pd-cta-wrap">' +
              '<a class="btn btn-blue" href="enquiry.html?grade=' + encodeURIComponent(grade.name) + '">Request Quote</a>' +
              '<p class="pd-note">Exact GSM range, reel/sheet dimensions, bundle quantity and current availability are confirmed upon enquiry.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
        (related.length ?
          '<div class="pd-related">' +
            '<div class="section-head"><div><span class="sl-pill">Same Category</span><h2>Related ' + escapeHtml(grade.cat) + ' Grades</h2></div></div>' +
            '<div class="grade-grid">' + related.map(buildGradeCard).join("") + '</div>' +
          '</div>'
          : '');
    }
  }

  /* 4. Interactive catalog renderer */
  var catalogGrid = document.getElementById("catalogGrid");
  if (catalogGrid) {
    var mode = catalogGrid.getAttribute("data-mode") || "all";
    var catButtons = document.querySelectorAll("[data-filter-cat]");
    var sideSearch = document.getElementById("catalogSearch");
    var countEl = document.getElementById("catalogCount");
    var params = new URLSearchParams(window.location.search);
    var activeCat = params.get("cat") || "All";
    var searchQuery = params.get("q") || "";
    var totalCount = window.PP_GRADES.length;

    if (sideSearch && searchQuery) sideSearch.value = searchQuery;

    function syncActiveButtons() {
      catButtons.forEach(function (btn) {
        var match = btn.getAttribute("data-filter-cat") === activeCat;
        btn.classList.toggle("active", match);
        btn.setAttribute("aria-pressed", String(match));
      });
    }

    function renderCatalog() {
      var list = window.PP_GRADES.filter(function (g) {
        var catOk = activeCat === "All" || g.cat === activeCat;
        var q = searchQuery.trim().toLowerCase();
        var qOk = !q || (g.name + " " + g.cat + " " + g.aliases + " " + g.apps).toLowerCase().indexOf(q) !== -1;
        return catOk && qOk;
      });
      if (mode === "featured" && !searchQuery.trim() && activeCat === "All") {
        var maxFeat = window.innerWidth <= 640 ? 6 : 9;
        list = list.slice(0, maxFeat);
      }
      if (!list.length) {
        catalogGrid.innerHTML = '<div class="info-card" style="grid-column:1/-1"><h3>No grades matched your filter</h3><p>Try clearing the search box or switching category to All grades.</p></div>';
      } else {
        catalogGrid.innerHTML = list.map(buildGradeCard).join("");
      }
      if (countEl) {
        if (mode === "featured" && !searchQuery.trim() && activeCat === "All") {
          countEl.textContent = "Featured paper & board grades";
        } else if (searchQuery.trim()) {
          countEl.textContent = "Matching grades for \u201c" + searchQuery.trim() + "\u201d";
        } else if (activeCat !== "All") {
          countEl.textContent = activeCat + " paper & board grades";
        } else {
          countEl.textContent = "All available paper & board grades";
        }
      }
      bindTiltCards();
    }

    catButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-filter-cat");
        syncActiveButtons();
        renderCatalog();
      });
    });
    if (sideSearch) {
      sideSearch.addEventListener("input", function () {
        searchQuery = sideSearch.value;
        renderCatalog();
      });
    }

    syncActiveButtons();
    renderCatalog();
  }

  /* 5. Tactile GPU-only 3D tilt on hero showcase stage */
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function bindTiltCards() {
    if (prefersReduced) return;
    document.querySelectorAll(".tilt-3d").forEach(function (card) {
      if (card.dataset.tiltBound === "1") return;
      card.dataset.tiltBound = "1";
      var maxDeg = card.classList.contains("hero-art-frame") ? 5 : 3.5;
      card.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        var rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width - 0.5;
        var py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = "perspective(1100px) rotateX(" + (-py * maxDeg).toFixed(2) + "deg) rotateY(" + (px * maxDeg).toFixed(2) + "deg)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
  }
  bindTiltCards();

  /* 6. Enquiry form pre-fill (supports grade + calculator GSM/size/qty/weight) */
  var gradeSelect = document.getElementById("rfqGrade");
  var rfqParams = new URLSearchParams(window.location.search);
  if (gradeSelect) {
    window.PP_GRADES.forEach(function (g) {
      var opt = document.createElement("option");
      opt.value = g.name;
      opt.textContent = g.name + " (" + g.cat + ")";
      gradeSelect.appendChild(opt);
    });
    var preGrade = rfqParams.get("grade");
    if (preGrade) {
      for (var i = 0; i < gradeSelect.options.length; i++) {
        if (gradeSelect.options[i].value.toLowerCase() === preGrade.toLowerCase()) {
          gradeSelect.selectedIndex = i;
          break;
        }
      }
    }
  }
  var rfqFormatEl = document.getElementById("rfqFormat");
  var rfqQtyEl = document.getElementById("rfqQty");
  var rfqNotesEl = document.getElementById("rfqNotes");
  var preFormat = rfqParams.get("format");
  var preGsm = rfqParams.get("gsm");
  var preSize = rfqParams.get("size");
  var preQty = rfqParams.get("qty");
  var preWeight = rfqParams.get("weight");
  var preArea = rfqParams.get("area");
  var prePerSheet = rfqParams.get("perSheet");
  if (rfqFormatEl && preFormat) {
    for (var fi = 0; fi < rfqFormatEl.options.length; fi++) {
      if (rfqFormatEl.options[fi].value.toLowerCase() === preFormat.toLowerCase()) {
        rfqFormatEl.selectedIndex = fi;
        break;
      }
    }
  }
  if (rfqQtyEl && (preGsm || preSize || preQty)) {
    var parts = [];
    if (preGsm) parts.push(preGsm + " GSM");
    if (preSize) parts.push(preSize);
    if (preQty) parts.push(preQty);
    rfqQtyEl.value = parts.join(", ");
  }
  if (rfqNotesEl && preWeight) {
    var calcLines = ["Calculated Paper Weight (from Paper Weight Calculator):"];
    calcLines.push("Total Weight: " + preWeight);
    if (prePerSheet) calcLines.push("Weight per Sheet: " + prePerSheet);
    if (preArea) calcLines.push("Total Area: " + preArea);
    rfqNotesEl.value = calcLines.join("\n");
  }

  var rfqForm = document.getElementById("rfqForm");
  var rfqNotice = document.getElementById("rfqNotice");
  if (rfqForm && rfqNotice) {
    rfqForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(rfqForm);
      var name = String(fd.get("name") || "").trim();
      var company = String(fd.get("company") || "").trim();
      var phone = String(fd.get("phone") || "").trim();
      var format = String(fd.get("format") || "").trim();
      var grade = String(fd.get("grade") || "").trim();
      var qty = String(fd.get("qty") || "").trim();
      var notes = String(fd.get("notes") || "").trim();

      var summary = "Hello Pravesh Paper,\n" +
        "Name: " + name + (company ? " (" + company + ")" : "") + "\n" +
        "Mobile: +91 " + phone + "\n" +
        "Grade: " + (grade || "General enquiry") + "\n" +
        "Format: " + format + "\n" +
        (qty ? "Spec / Qty: " + qty + "\n" : "") +
        (notes ? "Notes: " + notes : "");

      var mailLink = "mailto:" + window.PP_CONFIG.salesAlertEmail +
        "?cc=" + encodeURIComponent(window.PP_CONFIG.email) +
        "&subject=" + encodeURIComponent("Paper Quote Request: " + (grade || "General")) +
        "&body=" + encodeURIComponent(summary);

      rfqNotice.innerHTML = '<strong>Quote request ready!</strong> Opening your email app to send to ' +
        '<a href="' + escapeHtml(mailLink) + '" style="text-decoration:underline;font-weight:700;color:var(--color-logo-blue)">' + escapeHtml(window.PP_CONFIG.salesAlertEmail) + '</a>.';
      rfqNotice.classList.add("open");
      window.location.href = mailLink;
    });
  }

  /* 6b. Hero Quick Bulk Quote mini-form (desktop only) & Homepage Contact Form */
  function wireQuickQuoteForm(formId, noticeId, selectId) {
    var sel = selectId ? document.getElementById(selectId) : null;
    if (sel && sel.options.length <= 1) {
      window.PP_GRADES.forEach(function (g) {
        var opt = document.createElement("option");
        opt.value = g.name;
        opt.textContent = g.name;
        sel.appendChild(opt);
      });
    }
    var form = document.getElementById(formId);
    var notice = document.getElementById(noticeId);
    if (!form || !notice) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var name = String(fd.get("name") || "").trim();
      var company = String(fd.get("company") || "").trim();
      var grade = String(fd.get("grade") || "").trim();
      var spec = String(fd.get("spec") || "").trim();
      var qty = String(fd.get("qty") || "").trim();
      var phone = String(fd.get("phone") || "").trim();
      var notes = String(fd.get("notes") || "").trim();

      var summary = "Hello Pravesh Paper,\n" +
        (name ? "Name: " + name + (company ? " (" + company + ")" : "") + "\n" : "") +
        "Grade: " + (grade || "General enquiry") + "\n" +
        (spec ? "GSM / Size: " + spec + "\n" : "") +
        (qty ? "Approx Qty: " + qty + "\n" : "") +
        (phone ? "Mobile: +91 " + phone + "\n" : "") +
        (notes ? "Details: " + notes : "");

      var mailLink = "mailto:" + window.PP_CONFIG.salesAlertEmail +
        "?cc=" + encodeURIComponent(window.PP_CONFIG.email) +
        "&subject=" + encodeURIComponent("Paper Quote Request: " + (grade || "General Enquiry")) +
        "&body=" + encodeURIComponent(summary);

      notice.innerHTML = '<strong>Enquiry ready!</strong> Opening email to ' +
        '<a href="' + escapeHtml(mailLink) + '">' + escapeHtml(window.PP_CONFIG.salesAlertEmail) + '</a>.';
      notice.classList.add("open");
      window.location.href = mailLink;
    });
  }

  wireQuickQuoteForm("heroQuickForm", "heroQuickNotice", "heroQuickGrade");
  wireQuickQuoteForm("homeContactForm", "homeContactNotice", "homeContactGrade");

  /* 7. Footer stocklot alert signup */
  document.querySelectorAll(".footer-alert-form").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = f.querySelector('input[type="email"]');
      var emailVal = input ? input.value.trim() : "";
      var msg = f.parentElement.querySelector(".alert-msg");
      if (msg) {
        var mLink = "mailto:" + window.PP_CONFIG.salesAlertEmail + "?subject=" + encodeURIComponent("Stocklot Alert Signup") + "&body=" + encodeURIComponent("Please add my email for stocklot alerts: " + emailVal);
        msg.innerHTML = 'Thank you! <a href="' + escapeHtml(mLink) + '" style="text-decoration:underline;color:#cfe9ff;">Confirm via email</a>.';
      }
      f.reset();
    });
  });

  /* 8. Dynamic year */
  document.querySelectorAll(".js-year").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* 9. Interactive Hero Paper-Swatch Switcher (solid instant swap, zero fade) */
  var swatchTabs = document.querySelectorAll(".swatch-tab");
  var heroImg = document.getElementById("heroShowcaseImg");
  var heroTitle = document.getElementById("heroShowcaseTitle");
  var heroSub = document.getElementById("heroShowcaseSub");
  var heroLink = document.getElementById("heroShowcaseLink");
  if (swatchTabs.length && heroImg) {
    swatchTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        swatchTabs.forEach(function (t) {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        heroImg.src = tab.getAttribute("data-img");
        if (heroTitle) heroTitle.innerHTML = tab.getAttribute("data-title");
        if (heroSub) heroSub.innerHTML = tab.getAttribute("data-sub");
        if (heroLink) {
          heroLink.href = tab.getAttribute("data-href");
          heroLink.innerHTML = tab.getAttribute("data-link");
        }
        /* Keep crisp framing for white-background rolls shot */
        heroImg.style.objectFit = tab.getAttribute("data-img").indexOf("white-paper-rolls") !== -1 ? "contain" : "cover";
        heroImg.style.background = "#ffffff";
      });
    });
  }
  /* 10. Silky-Smooth GPU Sticky Stacking-Deck Motion (Damped rAF + Opacity Scrim) */
  var stackCards = Array.prototype.slice.call(document.querySelectorAll(".industry-row-card"));
  if (stackCards.length > 1 && !prefersReduced) {
    var stackState = stackCards.map(function () {
      return { curScale: 1, curY: 0, curDim: 0, tgtScale: 1, tgtY: 0, tgtDim: 0 };
    });
    var stackRaf = 0;

    function computeStackTargets() {
      var disabled = window.innerHeight <= 620 || window.innerWidth <= 640;
      for (var i = 0; i < stackCards.length; i++) {
        if (disabled || i === stackCards.length - 1) {
          stackState[i].tgtScale = 1;
          stackState[i].tgtY = 0;
          stackState[i].tgtDim = 0;
          continue;
        }
        var cRect = stackCards[i].getBoundingClientRect();
        var ch = Math.max(1, cRect.height);
        var depth = 0;
        for (var j = i + 1; j < stackCards.length; j++) {
          var nRect = stackCards[j].getBoundingClientRect();
          var ov = Math.max(0, cRect.bottom - nRect.top);
          if (ov <= 0) break;
          depth += Math.min(1, ov / ch);
        }
        /* Smooth ease-out curve capped for tasteful deck recession */
        var norm = Math.min(1, depth / 2.2);
        var eased = 1 - Math.pow(1 - norm, 1.6);
        stackState[i].tgtScale = 1 - Math.min(0.085, eased * 0.085);
        stackState[i].tgtY = -Math.min(8, eased * 8);
        stackState[i].tgtDim = Math.min(0.11, eased * 0.11);
      }
    }

    function stepStackAnimation() {
      var moving = false;
      var k = 0.14; /* exponential damping — glides smoothly between scroll ticks */
      for (var i = 0; i < stackCards.length; i++) {
        var s = stackState[i];
        s.curScale += (s.tgtScale - s.curScale) * k;
        s.curY += (s.tgtY - s.curY) * k;
        s.curDim += (s.tgtDim - s.curDim) * k;

        if (Math.abs(s.tgtScale - s.curScale) > 0.00025 ||
            Math.abs(s.tgtY - s.curY) > 0.05 ||
            Math.abs(s.tgtDim - s.curDim) > 0.0005) {
          moving = true;
        } else {
          s.curScale = s.tgtScale;
          s.curY = s.tgtY;
          s.curDim = s.tgtDim;
        }

        stackCards[i].style.transform =
          "translate3d(0, " + s.curY.toFixed(2) + "px, 0) scale(" + s.curScale.toFixed(4) + ")";
        stackCards[i].style.setProperty("--stack-dim", s.curDim.toFixed(4));
      }
      if (moving) {
        stackRaf = window.requestAnimationFrame(stepStackAnimation);
      } else {
        stackRaf = 0;
      }
    }

    function kickStackAnimation() {
      computeStackTargets();
      if (!stackRaf) {
        stackRaf = window.requestAnimationFrame(stepStackAnimation);
      }
    }

    window.addEventListener("scroll", kickStackAnimation, { passive: true });
    window.addEventListener("resize", kickStackAnimation, { passive: true });
    computeStackTargets();
    stackState.forEach(function (s, idx) {
      s.curScale = s.tgtScale;
      s.curY = s.tgtY;
      s.curDim = s.tgtDim;
      stackCards[idx].style.transform =
        "translate3d(0, " + s.curY.toFixed(2) + "px, 0) scale(" + s.curScale.toFixed(4) + ")";
      stackCards[idx].style.setProperty("--stack-dim", s.curDim.toFixed(4));
    });
  }
  /* 11. Interactive Converting Stage Tabs (Processing & Packaging) */
  var cpTabs = document.querySelectorAll("[data-cap-tab]");
  var cpImg = document.getElementById("cpStageImg");
  var cpNum = document.getElementById("cpStageNum");
  var cpTitle = document.getElementById("cpStageTitle");
  var cpDesc = document.getElementById("cpStageDesc");
  var cpOut = document.getElementById("cpStageOut");
  var cpHub = document.getElementById("cpStageHub");
  if (cpTabs.length && cpImg) {
    cpTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        cpTabs.forEach(function (t) {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        var imgSrc = tab.getAttribute("data-img");
        cpImg.src = imgSrc;
        cpImg.alt = tab.getAttribute("data-alt") || "";
        cpImg.style.objectFit = "cover";
        if (cpNum) cpNum.textContent = tab.getAttribute("data-num") || "";
        if (cpTitle) cpTitle.textContent = tab.getAttribute("data-title") || "";
        if (cpDesc) cpDesc.textContent = tab.getAttribute("data-desc") || "";
        if (cpOut) cpOut.textContent = tab.getAttribute("data-out") || "";
        if (cpHub) cpHub.textContent = tab.getAttribute("data-hub") || "";
      });
    });
  }
})();
