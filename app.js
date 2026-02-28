/* ============================================
   CALCULATOR HUB — app.js
   Shared utilities + popunder trigger
   ============================================ */

'use strict';

// ── Popunder: trigger once per session on first calculate click ──────────────
(function () {
  const STORAGE_KEY = 'calcHub_popunderShown';

  function triggerPopunder() {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    sessionStorage.setItem(STORAGE_KEY, '1');

    /* ══════════════════════════════════════════
       ADSTERRA POPUNDER SCRIPT — PASTE HERE
       Replace the console.log with your actual
       Adsterra popunder script invocation.
       Example:
         var s = document.createElement('script');
         s.src = 'https://YOUR_ADSTERRA_POPUNDER_URL';
         document.head.appendChild(s);
       ══════════════════════════════════════════ */
    var s = document.createElement('script');
    s.src = 'https://wiretournament.com/d2/48/87/d24887b04c9aff1d47b92f6dc8b23e8c.js';
    document.head.appendChild(s);
    // ── END ADSTERRA POPUNDER BLOCK ──────────────
  }

  // Attach to every Calculate button after DOM ready
  function attachPopunderToButtons() {
    document.querySelectorAll('[data-popunder]').forEach(el => {
      el.addEventListener('click', triggerPopunder, { once: true });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attachPopunderToButtons);
  } else {
    attachPopunderToButtons();
  }
})();

// ── Shared helpers ────────────────────────────────────────────────────────────

/** Parse float, return NaN if blank */
function parseNum(val) {
  const n = parseFloat(val);
  return isNaN(n) ? NaN : n;
}

/** Validate a field — shows inline error, adds .error class */
function validateField(inputEl, errorEl, testFn, message) {
  const val = inputEl.value.trim();
  if (!testFn(val)) {
    inputEl.classList.add('error');
    errorEl.textContent = message;
    errorEl.classList.add('show');
    return false;
  }
  inputEl.classList.remove('error');
  errorEl.classList.remove('show');
  return true;
}

/** Show result box with animation */
function showResult(boxEl) {
  boxEl.classList.remove('show');
  void boxEl.offsetWidth; // reflow for re-animation
  boxEl.classList.add('show');
  boxEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/** Reset result box */
function hideResult(boxEl) {
  boxEl.classList.remove('show');
}

/** Format number with commas */
function fmtNum(n, decimals = 2) {
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

/** Currency string */
function fmtCurrency(n, symbol = '$') {
  return symbol + fmtNum(n, 2);
}

// ── URL param helpers (shareable links) ──────────────────────────────────────
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
function setParam(name, value) {
  const url = new URL(window.location.href);
  url.searchParams.set(name, value);
  history.replaceState({}, '', url);
}

// Expose for inline scripts
window.CalcHub = { parseNum, validateField, showResult, hideResult, fmtNum, fmtCurrency, getParam, setParam };
