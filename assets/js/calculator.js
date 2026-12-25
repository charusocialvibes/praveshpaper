/* ==========================================================================
   Pravesh Paper Pvt. Ltd. — Paper Weight & Sheet Calculator
   Indian Paper Trade Defaults: Inches (width/length) + Quantity in KG
   Also supports "By Sheets" mode for reverse weight calculation.
   Clean separation: pure calculation engine (window.PP_CALC) + DOM controller
   ========================================================================== */

(function (root) {
  "use strict";

  var UNIT_TO_METRES = {
    in: 0.0254,
    mm: 0.001,
    cm: 0.01,
    m: 1
  };

  var UNIT_LABELS = {
    in: "inches",
    mm: "mm",
    cm: "cm",
    m: "m"
  };

  function toMetres(value, unit) {
    var factor = UNIT_TO_METRES[unit];
    if (typeof factor !== "number") return NaN;
    return value * factor;
  }

  function convertUnit(value, fromUnit, toUnit) {
    var num = Number(value);
    if (!isFinite(num) || num <= 0) return NaN;
    var metres = toMetres(num, fromUnit);
    var targetFactor = UNIT_TO_METRES[toUnit];
    if (!isFinite(metres) || typeof targetFactor !== "number") return NaN;
    return metres / targetFactor;
  }

  function validateInputs(input) {
    var errors = {};
    var mode = input.mode === "sheets" ? "sheets" : "kg";
    var gsmRaw = input.gsm;
    var widthRaw = input.width;
    var lengthRaw = input.length;
    var qtyRaw = input.quantity;

    var gsm = Number(gsmRaw);
    var width = Number(widthRaw);
    var length = Number(lengthRaw);
    var qty = Number(qtyRaw);

    if (gsmRaw === "" || gsmRaw === null || gsmRaw === undefined) {
      errors.gsm = "Enter paper GSM (e.g., 130).";
    } else if (!isFinite(gsm) || gsm <= 0) {
      errors.gsm = "GSM must be greater than zero.";
    }

    if (widthRaw === "" || widthRaw === null || widthRaw === undefined) {
      errors.width = "Enter sheet width.";
    } else if (!isFinite(width) || width <= 0) {
      errors.width = "Width must be greater than zero.";
    }

    if (lengthRaw === "" || lengthRaw === null || lengthRaw === undefined) {
      errors.length = "Enter sheet length.";
    } else if (!isFinite(length) || length <= 0) {
      errors.length = "Length must be greater than zero.";
    }

    if (qtyRaw === "" || qtyRaw === null || qtyRaw === undefined) {
      errors.quantity = mode === "kg" ? "Enter quantity in kg (e.g., 1000)." : "Enter number of sheets.";
    } else if (!isFinite(qty) || qty <= 0) {
      errors.quantity = mode === "kg" ? "Weight (kg) must be greater than zero." : "Quantity must be greater than zero.";
    } else if (mode === "sheets" && Math.floor(qty) !== qty) {
      errors.quantity = "Enter a whole number of sheets.";
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors,
      parsed: {
        mode: mode,
        gsm: gsm,
        width: width,
        widthUnit: UNIT_TO_METRES[input.widthUnit] ? input.widthUnit : "in",
        length: length,
        lengthUnit: UNIT_TO_METRES[input.lengthUnit] ? input.lengthUnit : "in",
        quantity: qty
      }
    };
  }

  function calculatePaper(input) {
    var check = validateInputs(input);
    if (!check.valid) {
      return { ok: false, errors: check.errors, result: null };
    }
    var p = check.parsed;
    var widthM = toMetres(p.width, p.widthUnit);
    var lengthM = toMetres(p.length, p.lengthUnit);
    var sheetAreaM2 = widthM * lengthM;
    var weightPerSheetKg = (p.gsm * sheetAreaM2) / 1000;
    var weightPerSheetGrams = weightPerSheetKg * 1000;
    var reamWeightKg = weightPerSheetKg * 500;

    var totalSheets;
    var totalWeightKg;
    if (p.mode === "kg") {
      totalWeightKg = p.quantity;
      totalSheets = totalWeightKg / weightPerSheetKg;
    } else {
      totalSheets = p.quantity;
      totalWeightKg = (p.gsm * sheetAreaM2 * totalSheets) / 1000;
    }

    var totalWeightMt = totalWeightKg / 1000;
    var totalAreaM2 = sheetAreaM2 * totalSheets;
    var totalReams = totalSheets / 500;

    return {
      ok: true,
      errors: {},
      result: {
        mode: p.mode,
        gsm: p.gsm,
        width: p.width,
        widthUnit: p.widthUnit,
        length: p.length,
        lengthUnit: p.lengthUnit,
        widthM: widthM,
        lengthM: lengthM,
        sheetAreaM2: sheetAreaM2,
        weightPerSheetGrams: weightPerSheetGrams,
        weightPerSheetKg: weightPerSheetKg,
        reamWeightKg: reamWeightKg,
        totalSheets: totalSheets,
        totalReams: totalReams,
        totalWeightKg: totalWeightKg,
        totalWeightMt: totalWeightMt,
        totalAreaM2: totalAreaM2
      }
    };
  }

  function formatNumber(n, maxDecimals) {
    if (!isFinite(n)) return "0";
    var fixed = Number(n.toFixed(maxDecimals));
    return fixed.toLocaleString("en-IN", {
      minimumFractionDigits: 0,
      maximumFractionDigits: maxDecimals
    });
  }

  function formatInputValue(n) {
    if (!isFinite(n)) return "";
    return String(Number(n.toFixed(4)));
  }

  /* Expose pure engine */
  root.PP_CALC = {
    UNIT_TO_METRES: UNIT_TO_METRES,
    UNIT_LABELS: UNIT_LABELS,
    toMetres: toMetres,
    convertUnit: convertUnit,
    validateInputs: validateInputs,
    calculatePaper: calculatePaper,
    calculateSheetWeight: calculatePaper,
    formatNumber: formatNumber
  };

  if (typeof document === "undefined") return;

  function initCalculatorUI() {
    var form = document.getElementById("calcForm");
    if (!form) return;

    var modeBtns = document.querySelectorAll("[data-calc-mode]");
    var qtyLabel = document.getElementById("calcQtyLabel");
    var gsmEl = document.getElementById("calcGsm");
    var widthEl = document.getElementById("calcWidth");
    var widthUnitEl = document.getElementById("calcWidthUnit");
    var lengthEl = document.getElementById("calcLength");
    var lengthUnitEl = document.getElementById("calcLengthUnit");
    var qtyEl = document.getElementById("calcQty");
    var gradeEl = document.getElementById("calcGrade");
    var sizeChips = document.querySelectorAll("[data-sheet-size]");
    var calcBtn = document.getElementById("calcSubmitBtn");
    var resetBtn = document.getElementById("calcResetBtn");
    var copyBtn = document.getElementById("calcCopyBtn");
    var copyStatus = document.getElementById("calcCopyStatus");
    var quoteLink = document.getElementById("calcQuoteLink");

    var outPrimaryLabel1 = document.getElementById("resPrimaryLabel1");
    var outPrimaryVal1 = document.getElementById("resPrimaryVal1");
    var outPrimaryLabel2 = document.getElementById("resPrimaryLabel2");
    var outPrimaryVal2 = document.getElementById("resPrimaryVal2");
    var outPerSheet = document.getElementById("resPerSheetG");
    var outReamKg = document.getElementById("resReamKg");
    var outArea = document.getElementById("resTotalArea");
    var outSheetArea = document.getElementById("resSheetArea");
    var outSummary = document.getElementById("resSummary");
    var resultPanel = document.getElementById("calcResultPanel");

    var errEls = {
      gsm: document.getElementById("errGsm"),
      width: document.getElementById("errWidth"),
      length: document.getElementById("errLength"),
      quantity: document.getElementById("errQty")
    };
    var fieldEls = {
      gsm: gsmEl,
      width: widthEl,
      length: lengthEl,
      quantity: qtyEl
    };

    var activeMode = "kg";
    var lastWidthUnit = widthUnitEl.value;
    var lastLengthUnit = lengthUnitEl.value;
    var latestResult = null;
    var hasSubmitted = false;

    if (gradeEl && Array.isArray(root.PP_GRADES)) {
      root.PP_GRADES.forEach(function (g) {
        var opt = document.createElement("option");
        opt.value = g.name;
        opt.textContent = g.name + " (" + g.cat + ")";
        gradeEl.appendChild(opt);
      });
    }

    sizeChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var w = chip.getAttribute("data-w");
        var l = chip.getAttribute("data-l");
        widthUnitEl.value = "in";
        lengthUnitEl.value = "in";
        lastWidthUnit = "in";
        lastLengthUnit = "in";
        widthEl.value = w;
        lengthEl.value = l;
        renderCalculation(false);
      });
    });

    function syncModeUI() {
      modeBtns.forEach(function (btn) {
        var isActive = btn.getAttribute("data-calc-mode") === activeMode;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      if (activeMode === "kg") {
        if (qtyLabel) qtyLabel.textContent = "Quantity (in kg) *";
        qtyEl.placeholder = "e.g., 1000";
        qtyEl.step = "any";
        qtyEl.min = "0.01";
        qtyEl.inputMode = "decimal";
        if (calcBtn) calcBtn.textContent = "Calculate Sheets";
      } else {
        if (qtyLabel) qtyLabel.textContent = "Quantity (Number of sheets) *";
        qtyEl.placeholder = "e.g., 1000";
        qtyEl.step = "1";
        qtyEl.min = "1";
        qtyEl.inputMode = "numeric";
        if (calcBtn) calcBtn.textContent = "Calculate Weight";
      }
    }

    function clearErrors() {
      Object.keys(errEls).forEach(function (k) {
        if (errEls[k]) errEls[k].textContent = "";
        if (fieldEls[k]) {
          fieldEls[k].classList.remove("is-invalid");
          fieldEls[k].removeAttribute("aria-invalid");
        }
      });
    }

    function showErrors(errors) {
      clearErrors();
      Object.keys(errors).forEach(function (k) {
        if (errEls[k]) errEls[k].textContent = errors[k];
        if (fieldEls[k]) {
          fieldEls[k].classList.add("is-invalid");
          fieldEls[k].setAttribute("aria-invalid", "true");
        }
      });
    }

    function resetResultsDisplay() {
      latestResult = null;
      if (outPrimaryVal1) outPrimaryVal1.textContent = "—";
      if (outPrimaryVal2) outPrimaryVal2.textContent = "—";
      if (outPerSheet) outPerSheet.textContent = "—";
      if (outReamKg) outReamKg.textContent = "—";
      if (outArea) outArea.textContent = "—";
      if (outSheetArea) outSheetArea.textContent = "—";
      if (outSummary) outSummary.textContent = "Enter GSM, size and quantity to view calculated results.";
      if (resultPanel) resultPanel.classList.add("is-empty");
      if (copyBtn) copyBtn.disabled = true;
      if (quoteLink) quoteLink.href = "enquiry.html";
    }

    function updateQuoteLink(r) {
      if (!quoteLink) return;
      var selectedGrade = gradeEl ? gradeEl.value : "";
      var dimLabel = formatNumber(r.width, 4) + " " + r.widthUnit + " x " + formatNumber(r.length, 4) + " " + r.lengthUnit;
      var qtySummary = formatNumber(r.totalWeightKg, 4) + " kg (" + formatNumber(r.totalWeightMt, 4) + " MT)";
      var params = new URLSearchParams();
      if (selectedGrade) params.set("grade", selectedGrade);
      params.set("format", "Sheet");
      params.set("gsm", formatNumber(r.gsm, 2));
      params.set("size", dimLabel);
      params.set("qty", qtySummary);
      params.set("weight", qtySummary + " | Approx. " + formatNumber(Math.round(r.totalSheets), 0) + " sheets (" + formatNumber(r.totalReams, 2) + " reams)");
      params.set("area", formatNumber(r.totalAreaM2, 2) + " m²");
      params.set("perSheet", formatNumber(r.weightPerSheetGrams, 3) + " g");
      quoteLink.href = "enquiry.html?" + params.toString();
    }

    function renderCalculation(forceShowErrors) {
      var rawMap = {
        gsm: gsmEl.value.trim(),
        width: widthEl.value.trim(),
        length: lengthEl.value.trim(),
        quantity: qtyEl.value.trim()
      };
      var out = calculatePaper({
        mode: activeMode,
        gsm: rawMap.gsm,
        width: rawMap.width,
        widthUnit: widthUnitEl.value,
        length: rawMap.length,
        lengthUnit: lengthUnitEl.value,
        quantity: rawMap.quantity
      });

      if (!out.ok) {
        if (forceShowErrors || hasSubmitted) {
          showErrors(out.errors);
        } else {
          var inlineErrors = {};
          Object.keys(out.errors).forEach(function (k) {
            if (rawMap[k] !== "") inlineErrors[k] = out.errors[k];
          });
          if (Object.keys(inlineErrors).length > 0) showErrors(inlineErrors);
          else clearErrors();
        }
        resetResultsDisplay();
        return false;
      }

      clearErrors();
      var r = out.result;
      latestResult = r;
      if (resultPanel) resultPanel.classList.remove("is-empty");

      if (r.mode === "kg") {
        if (outPrimaryLabel1) outPrimaryLabel1.textContent = "Estimated Total Sheets";
        if (outPrimaryVal1) outPrimaryVal1.textContent = formatNumber(Math.round(r.totalSheets), 0) + " sheets";
        if (outPrimaryLabel2) outPrimaryLabel2.textContent = "Approx. Reams (500 Sheets)";
        if (outPrimaryVal2) outPrimaryVal2.textContent = formatNumber(r.totalReams, 2) + " reams";
      } else {
        if (outPrimaryLabel1) outPrimaryLabel1.textContent = "Total Paper Weight (kg)";
        if (outPrimaryVal1) outPrimaryVal1.textContent = formatNumber(r.totalWeightKg, 4) + " kg";
        if (outPrimaryLabel2) outPrimaryLabel2.textContent = "Total Paper Weight (MT)";
        if (outPrimaryVal2) outPrimaryVal2.textContent = formatNumber(r.totalWeightMt, 6) + " MT";
      }

      if (outPerSheet) outPerSheet.textContent = formatNumber(r.weightPerSheetGrams, 3) + " g";
      if (outReamKg) outReamKg.textContent = formatNumber(r.reamWeightKg, 2) + " kg";
      if (outArea) outArea.textContent = formatNumber(r.totalAreaM2, 2) + " m²";
      if (outSheetArea) outSheetArea.textContent = formatNumber(r.sheetAreaM2, 4) + " m² / sheet";

      var gradeLabel = gradeEl && gradeEl.value ? gradeEl.value + " • " : "";
      if (outSummary) {
        outSummary.textContent = gradeLabel +
          formatNumber(r.gsm, 2) + " GSM • " +
          formatNumber(r.width, 4) + " " + r.widthUnit + " × " +
          formatNumber(r.length, 4) + " " + r.lengthUnit + " • " +
          (r.mode === "kg"
            ? formatNumber(r.totalWeightKg, 2) + " kg (" + formatNumber(r.totalWeightMt, 4) + " MT)"
            : formatNumber(r.totalSheets, 0) + " sheets");
      }
      if (copyBtn) copyBtn.disabled = false;
      updateQuoteLink(r);
      return true;
    }

    function handleUnitSwitch(inputEl, selectEl, prevUnit) {
      var nextUnit = selectEl.value;
      var raw = inputEl.value.trim();
      if (raw !== "") {
        var converted = convertUnit(raw, prevUnit, nextUnit);
        if (isFinite(converted)) inputEl.value = formatInputValue(converted);
      }
      return nextUnit;
    }

    modeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextMode = btn.getAttribute("data-calc-mode");
        if (nextMode === activeMode) return;
        activeMode = nextMode;
        syncModeUI();
        renderCalculation(false);
      });
    });

    widthUnitEl.addEventListener("change", function () {
      lastWidthUnit = handleUnitSwitch(widthEl, widthUnitEl, lastWidthUnit);
      renderCalculation(false);
    });
    lengthUnitEl.addEventListener("change", function () {
      lastLengthUnit = handleUnitSwitch(lengthEl, lengthUnitEl, lastLengthUnit);
      renderCalculation(false);
    });

    [gsmEl, widthEl, lengthEl, qtyEl].forEach(function (el) {
      el.addEventListener("input", function () {
        renderCalculation(false);
      });
    });

    if (gradeEl) {
      gradeEl.addEventListener("change", function () {
        if (latestResult) renderCalculation(false);
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      hasSubmitted = true;
      renderCalculation(true);
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        gsmEl.value = "";
        widthEl.value = "";
        lengthEl.value = "";
        qtyEl.value = "";
        widthUnitEl.value = "in";
        lengthUnitEl.value = "in";
        lastWidthUnit = "in";
        lastLengthUnit = "in";
        activeMode = "kg";
        syncModeUI();
        if (gradeEl) gradeEl.value = "";
        hasSubmitted = false;
        if (copyStatus) copyStatus.textContent = "";
        clearErrors();
        resetResultsDisplay();
        gsmEl.focus();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!latestResult) return;
        var r = latestResult;
        var lines = ["Pravesh Paper Pvt. Ltd. — Paper Calculation"];
        if (gradeEl && gradeEl.value) lines.push("Paper Grade: " + gradeEl.value);
        lines.push("GSM: " + formatNumber(r.gsm, 2) + " GSM");
        lines.push("Sheet Size: " + formatNumber(r.width, 4) + " " + r.widthUnit + " x " + formatNumber(r.length, 4) + " " + r.lengthUnit + " (" + formatNumber(r.widthM, 4) + " m x " + formatNumber(r.lengthM, 4) + " m)");
        lines.push("Sheet Area: " + formatNumber(r.sheetAreaM2, 4) + " m²");
        lines.push("Weight per Sheet: " + formatNumber(r.weightPerSheetGrams, 3) + " grams");
        lines.push("Weight per 500-Sheet Ream: " + formatNumber(r.reamWeightKg, 2) + " kg");
        lines.push("Total Weight: " + formatNumber(r.totalWeightKg, 4) + " kg (" + formatNumber(r.totalWeightMt, 6) + " MT)");
        lines.push("Estimated Total Sheets: " + formatNumber(Math.round(r.totalSheets), 0) + " sheets");
        lines.push("Approx. Reams (500 sheets): " + formatNumber(r.totalReams, 2) + " reams");
        lines.push("Total Paper Area: " + formatNumber(r.totalAreaM2, 2) + " m²");
        var text = lines.join("\n");

        function done() {
          if (copyStatus) {
            copyStatus.textContent = "Results copied to clipboard.";
            setTimeout(function () { if (copyStatus) copyStatus.textContent = ""; }, 3000);
          }
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
        } else {
          fallbackCopy(text, done);
        }
      });
    }

    function fallbackCopy(text, onDone) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (err) {}
      document.body.removeChild(ta);
      onDone();
    }

    syncModeUI();
    renderCalculation(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCalculatorUI);
  } else {
    initCalculatorUI();
  }
})(typeof window !== "undefined" ? window : this);
