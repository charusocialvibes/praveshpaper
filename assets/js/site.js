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

/* 34 core grades: 21 owner-listed + 5 confirmed + 8 archive grades restored */
window.PP_GRADES = [
  /* Printing & Writing (11) */
  { id: 1, name: "C1S Gloss (Chromo)", cat: "Printing", aliases: "chromo coated 1 side gloss label wrapper", img: "assets/img/grades/woodfree-c1s.jpg", apps: "Labels, covers, FMCG sleeves, packaging wraps" },
  { id: 2, name: "C2S Gloss", cat: "Printing", aliases: "woodfree coated 2 side gloss art paper", img: "assets/img/grades/woodfree-c2s.jpg", apps: "Brochures, catalogs, magazines, commercial print" },
  { id: 3, name: "C2S Matt", cat: "Printing", aliases: "woodfree coated 2 side matt matte art paper", img: "assets/img/grades/cast-coated.jpg", apps: "Annual reports, luxury catalogs, corporate print" },
  { id: 4, name: "Art Paper", cat: "Printing", aliases: "art paper gloss matt coated printing", img: "assets/img/grades/woodfree-c2s.jpg", apps: "High-definition offset print, brochures, books" },
  { id: 5, name: "Cast Coated Hi-Gloss (Mirror Coat)", cat: "Printing", aliases: "mirror coat cast coated hi-gloss luxury label", img: "assets/img/grades/cast-coated.jpg", apps: "Premium labels, invitations, luxury print" },
  { id: 6, name: "LWC Paper", cat: "Printing", aliases: "lightweight coated LWC magazine catalog", img: "assets/img/grades/lwc.jpg", apps: "Magazines, catalogs, retail inserts" },
  { id: 7, name: "Glaze Paper (SCA)", cat: "Printing", aliases: "SCA super calendared glaze paper flyers", img: "assets/img/grades/super-calendared.jpg", apps: "High-volume catalogs, flyers, retail print" },
  { id: 8, name: "Newsprint Paper", cat: "Printing", aliases: "newsprint newspaper flyer bulk publishing", img: "assets/img/grades/newsprint.jpg", apps: "Newspapers, flyers, bulk publishing" },
  { id: 9, name: "Directory Paper", cat: "Printing", aliases: "directory bible thin manual paper", img: "assets/img/grades/directory-paper.jpg", apps: "Directories, manuals, thin-paper books" },
  { id: 10, name: "Book Paper (Cream Shade)", cat: "Printing", aliases: "book paper cream shade bulky publishing novel", img: "assets/img/grades/book-paper.jpg", apps: "Novels, textbooks, publishing houses" },
  { id: 11, name: "Woodfree Uncoated Paper", cat: "Printing", aliases: "WFU maplitho offset writing printing", img: "assets/img/grades/woodfree-uncoated.jpg", apps: "Notebooks, textbooks, stationery, offset print" },

  /* Packaging & Kraft (13) */
  { id: 12, name: "Coated 1 Side Gloss (Packaging)", cat: "Packaging", aliases: "C1S packaging gloss board carton", img: "assets/img/grades/coated-1-side-gloss.jpg", apps: "Cartons, FMCG boxes, sleeves & labels" },
  { id: 13, name: "SBS Board / FBB", cat: "Packaging", aliases: "SBS FBB solid bleached sulphate folding box board ivory", img: "assets/img/grades/sbs.jpg", apps: "Pharma, cosmetics, FMCG & luxury cartons" },
  { id: 14, name: "Uncoated Board", cat: "Packaging", aliases: "uncoated board folding carton industrial", img: "assets/img/grades/fbb.jpg", apps: "Rigid boxes, tags, covers, packaging inserts" },
  { id: 15, name: "Cup Stock", cat: "Packaging", aliases: "cup stock paper cup QSR board", img: "assets/img/grades/cup-stock.jpg", apps: "Paper cups, QSR beverage & food containers" },
  { id: 16, name: "PE Coated Board", cat: "Packaging", aliases: "PE poly coated moisture barrier food board", img: "assets/img/grades/pe-coated-board.jpg", apps: "Moisture-barrier food packaging, cups, trays" },
  { id: 17, name: "MG Bleached Kraft", cat: "Packaging", aliases: "MG machine glazed bleached white kraft wrap", img: "assets/img/grades/bleached-kraft.jpg", apps: "Food wraps, pharmacy pouches, retail bags" },
  { id: 18, name: "Bleached Kraft Paper", cat: "Packaging", aliases: "bleached white kraft paper carry bag", img: "assets/img/grades/bleached-kraft.jpg", apps: "Carry bags, food wraps, retail packaging" },
  { id: 19, name: "Natural Bag Kraft", cat: "Packaging", aliases: "natural brown bag kraft shopping mailer e-commerce", img: "assets/img/grades/sack-kraft.jpg", apps: "Carry bags, e-commerce mailers, food takeaway bags" },
  { id: 20, name: "Sack Kraft", cat: "Packaging", aliases: "sack kraft cement agro heavy duty bag", img: "assets/img/grades/sack-kraft.jpg", apps: "Industrial sacks, cement & agro bags, mailers" },
  { id: 21, name: "Kraft Liner Board (KLB)", cat: "Packaging", aliases: "KLB kraft liner corrugated box shipping", img: "assets/img/grades/kraft-liner-board.jpg", apps: "Corrugated boxes, export shipping cartons" },
  { id: 22, name: "White Top Kraft Liner (WTL)", cat: "Packaging", aliases: "WTL white top kraft liner display box", img: "assets/img/grades/white-top-liner.jpg", apps: "Printed corrugated display & e-commerce boxes" },
  { id: 23, name: "Test Liner (TL)", cat: "Packaging", aliases: "TL test liner corrugated kraft", img: "assets/img/grades/test-liner.jpg", apps: "Corrugated packaging layers & shipping cartons" },
  { id: 24, name: "Fluting (Medium)", cat: "Packaging", aliases: "fluting medium corrugating inner box", img: "assets/img/grades/fluting-medium.jpg", apps: "Inner corrugated box medium" },

  /* Specialty & Industrial (10) */
  { id: 25, name: "Release Base Paper (CCK)", cat: "Specialty", aliases: "CCK clay coated kraft release base liner", img: "assets/img/grades/release-liners.jpg", apps: "Self-adhesive labels, graphic films, industrial liners" },
  { id: 26, name: "Release Base Paper (SCK)", cat: "Specialty", aliases: "SCK super calendared kraft release liner", img: "assets/img/grades/release-liners.jpg", apps: "Tapes, labels, adhesive converting liners" },
  { id: 27, name: "Glassine Paper", cat: "Specialty", aliases: "glassine translucent release liner food barrier", img: "assets/img/grades/tracing-paper.jpg", apps: "Label release liners, protective interleaving, packaging" },
  { id: 28, name: "Tracing Paper", cat: "Specialty", aliases: "tracing translucent drafting overlay architecture", img: "assets/img/grades/tracing-paper.jpg", apps: "Architecture, drafting, luxury print overlays" },
  { id: 29, name: "Decor Paper", cat: "Specialty", aliases: "decor laminate furniture interior base paper", img: "assets/img/grades/decor-paper.jpg", apps: "Laminates, furniture, interior surfaces" },
  { id: 30, name: "Self-Adhesive Paper (Gummed Paper)", cat: "Specialty", aliases: "self adhesive sticker gummed label paper", img: "assets/img/grades/self-adhesive-paper.jpg", apps: "Stickers, logistics & product labels" },
  { id: 31, name: "Medical Paper", cat: "Specialty", aliases: "medical grade sterilization healthcare pouch paper", img: "assets/img/grades/tissue-paper.jpg", apps: "Medical pouches, sterilization wraps, healthcare packs" },
  { id: 32, name: "Thermal Paper", cat: "Specialty", aliases: "thermal POS receipt barcode jumbo roll", img: "assets/img/grades/thermal-paper.jpg", apps: "POS billing rolls, receipts, barcode labels" },
  { id: 33, name: "Greaseproof / Parchment / OGR Paper", cat: "Specialty", aliases: "OGR greaseproof parchment oil resistant bakery butter", img: "assets/img/grades/greaseproof-ogr.jpg", apps: "Bakery, QSR food wrap, oil-resistant packs" },
  { id: 34, name: "Chapati Wrapper Paper", cat: "Specialty", aliases: "chapati roti food wrap moisture oil resistant", img: "assets/img/grades/chapati-wrapper.jpg", apps: "Food-grade chapati/roti wrapping, oil & moisture-resistant wrap" }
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

  /* 1. Mobile navigation drawer */
  var menuBtn = document.getElementById("mobileMenuBtn");
  var navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* 2. Global header search autocomplete */
  var headerInput = document.getElementById("globalSearch");
  var headerDrop = document.getElementById("globalSearchDrop");
  if (headerInput && headerDrop) {
    function renderDrop(q) {
      var term = q.trim().toLowerCase();
      if (!term) {
        headerDrop.classList.remove("open");
        headerDrop.innerHTML = "";
        return;
      }
      var hits = window.PP_GRADES.filter(function (g) {
        return (g.name + " " + g.cat + " " + g.aliases + " " + g.apps).toLowerCase().indexOf(term) !== -1;
      }).slice(0, 8);

      if (!hits.length) {
        headerDrop.innerHTML = '<div class="search-result" style="cursor:default;color:var(--text-muted)">No matching grade found &mdash; try SBS, C2S, KLB, CCK, OGR, or Medical</div>';
      } else {
        headerDrop.innerHTML = hits.map(function (g) {
          return '<button type="button" class="search-result" data-grade="' + escapeHtml(g.name) + '">' +
            '<span>' + escapeHtml(g.name) + '</span>' +
            '<span class="search-result-cat">' + escapeHtml(g.cat) + '</span>' +
            '</button>';
        }).join("");
      }
      headerDrop.classList.add("open");
    }

    headerInput.addEventListener("input", function () { renderDrop(headerInput.value); });
    headerInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { headerDrop.classList.remove("open"); }
      if (e.key === "Enter" && headerInput.value.trim()) {
        window.location.href = "products.html?q=" + encodeURIComponent(headerInput.value.trim());
      }
    });
    headerDrop.addEventListener("click", function (e) {
      var btn = e.target.closest(".search-result[data-grade]");
      if (!btn) return;
      var gName = btn.getAttribute("data-grade");
      window.location.href = "enquiry.html?grade=" + encodeURIComponent(gName);
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".header-search")) headerDrop.classList.remove("open");
    });
  }

  /* 3. Render grade card HTML */
  function buildGradeCard(g) {
    var msg = "Hello Pravesh Paper, I would like a quote for " + g.name + ". Please share GSM options and availability.";
    return '<article class="grade-card tilt-3d">' +
      '<img class="grade-thumb" src="' + escapeHtml(g.img) + '" alt="' + escapeHtml(g.name) + '" loading="lazy" width="252" height="156" />' +
      '<div class="grade-body">' +
        '<div>' +
          '<span class="grade-chip chip-' + escapeHtml(g.cat) + '">' + escapeHtml(g.cat) + '</span>' +
          '<h3 class="grade-title">' + escapeHtml(g.name) + '</h3>' +
          '<div class="grade-specs">' +
            '<span><strong>Applications:</strong> ' + escapeHtml(g.apps) + '</span>' +
            '<span><strong>Supply:</strong> Prime &amp; Stocklot &middot; Reel / Sheet</span>' +
          '</div>' +
        '</div>' +
        '<div class="grade-footer">' +
          '<a class="grade-enquire" href="enquiry.html?grade=' + encodeURIComponent(g.name) + '">Request quote &rarr;</a>' +
          '<a class="grade-status" style="color:var(--action-whatsapp);font-weight:700;" href="' + escapeHtml(waUrl(msg)) + '" target="_blank" rel="noopener">WhatsApp</a>' +
        '</div>' +
      '</div>' +
    '</article>';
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
        list = list.slice(0, 9);
      }
      if (!list.length) {
        catalogGrid.innerHTML = '<div class="info-card" style="grid-column:1/-1"><h3>No grades matched your filter</h3><p>Try clearing the search box or switching category to All grades.</p></div>';
      } else {
        catalogGrid.innerHTML = list.map(buildGradeCard).join("");
      }
      if (countEl) {
        countEl.textContent = mode === "featured" && !searchQuery.trim() && activeCat === "All"
          ? "Showing 9 featured of " + totalCount + " grades"
          : "Showing " + list.length + " of " + totalCount + " grades";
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

  /* 6. Enquiry form pre-fill & live WhatsApp + sales@praveshpaper.com dispatch */
  var gradeSelect = document.getElementById("rfqGrade");
  if (gradeSelect) {
    window.PP_GRADES.forEach(function (g) {
      var opt = document.createElement("option");
      opt.value = g.name;
      opt.textContent = g.name + " (" + g.cat + ")";
      gradeSelect.appendChild(opt);
    });
    var preGrade = new URLSearchParams(window.location.search).get("grade");
    if (preGrade) {
      for (var i = 0; i < gradeSelect.options.length; i++) {
        if (gradeSelect.options[i].value.toLowerCase() === preGrade.toLowerCase()) {
          gradeSelect.selectedIndex = i;
          break;
        }
      }
    }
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

      var waLink = waUrl(summary);
      var mailLink = "mailto:" + window.PP_CONFIG.salesAlertEmail +
        "?cc=" + encodeURIComponent(window.PP_CONFIG.email) +
        "&subject=" + encodeURIComponent("Paper Quote Request: " + (grade || "General")) +
        "&body=" + encodeURIComponent(summary);

      rfqNotice.innerHTML = '<strong>Quote request ready!</strong> Send directly via ' +
        '<a href="' + escapeHtml(waLink) + '" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;color:var(--action-whatsapp)">WhatsApp (+91 95990 82338) &rarr;</a>' +
        ' or <a href="' + escapeHtml(mailLink) + '" style="text-decoration:underline;font-weight:700;color:var(--blue-link)">Email (' + escapeHtml(window.PP_CONFIG.salesAlertEmail) + ') &rarr;</a>';
      rfqNotice.classList.add("open");
    });
  }

  /* 7. Footer stocklot alert signup */
  document.querySelectorAll(".footer-alert-form").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = f.querySelector('input[type="email"]');
      var emailVal = input ? input.value.trim() : "";
      var msg = f.parentElement.querySelector(".alert-msg");
      if (msg) {
        var mLink = "mailto:" + window.PP_CONFIG.salesAlertEmail + "?subject=" + encodeURIComponent("Stocklot Alert Signup") + "&body=" + encodeURIComponent("Please add my email for stocklot alerts: " + emailVal);
        msg.innerHTML = 'Thank you! <a href="' + escapeHtml(mLink) + '" style="text-decoration:underline;color:#ffe08a;">Confirm via email</a> or message us on WhatsApp.';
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
})();
