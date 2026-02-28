# Calculator Hub

A fast, mobile-first, SEO-friendly calculator website monetized with Adsterra ads.  
**No backend. No frameworks. No sign-up. Pure HTML/CSS/JS.**

---

## 📁 Project Structure

```
calculator-hub/
├── index.html          # Homepage — calculator card grid
├── bmi.html            # BMI Calculator (metric + imperial)
├── age.html            # Age Calculator (with next birthday countdown)
├── percentage.html     # Percentage Calculator (3-in-1 tabs)
├── loan.html           # Loan/EMI Calculator (with amortization table)
├── tip.html            # Tip Calculator (auto split, quick tip buttons)
├── styles.css          # All styles — one file, no framework
├── app.js              # Shared utilities + popunder trigger logic
└── README.md           # This file
```

---

## 🚀 Deployment

### GitHub Pages
1. Create a new GitHub repository (e.g. `calculator-hub`)
2. Upload all files to the repository root
3. Go to **Settings → Pages → Source → main branch / root**
4. Your site will be live at `https://yourusername.github.io/calculator-hub/`

### Netlify (recommended — free custom domain + HTTPS)
1. Drag and drop the `calculator-hub/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop)
2. Done — Netlify gives you a live URL instantly
3. Connect your custom domain in **Site settings → Domain management**

### Cloudflare Pages
1. Push your files to a GitHub repo
2. In the Cloudflare dashboard, go to **Pages → Create a project**
3. Connect your repo — no build command needed, publish directory = `/`

### Update canonical URLs
Before deploying, replace `https://yourcalculatorhub.com/` in every `<link rel="canonical">` and JSON-LD block with your actual domain.

---

## 📢 Adsterra Ad Integration

### 1. Banner Ad (top of every page)
Each page has a clearly marked slot at the top:
```html
<div class="ad-banner-top">
  <!-- ADSTERRA BANNER SCRIPT HERE -->
</div>
```
Paste your Adsterra **Display Banner** `<script>` tag inside this div.  
Recommended size: **728×90** (leaderboard) for desktop, **320×50** (mobile banner) for mobile.  
Adsterra's responsive banner adapts automatically.

### 2. Native Ad (between calculator form and info section)
Each page has:
```html
<div class="ad-native">
  <!-- ADSTERRA NATIVE SCRIPT HERE -->
</div>
```
Paste your Adsterra **Native Banner** script here.  
This placement is between the result section and the informational text — **high viewability zone**.

### 3. Popunder Ad (session-once, triggered on Calculate click)
The popunder is handled in `app.js`.

Find the marked block:
```javascript
/* ══════════════════════════════════════════
   ADSTERRA POPUNDER SCRIPT — PASTE HERE
   ══════════════════════════════════════════ */
// Replace the console.log with:
var s = document.createElement('script');
s.src = 'https://YOUR_ADSTERRA_POPUNDER_URL';
document.head.appendChild(s);
```

**How it works:**
- Popunder fires only on the **first "Calculate" button click** of the session
- Uses `sessionStorage` to prevent repeat triggers
- Never fires on page load (compliant with browser popup policies)
- Passes user-gesture requirement because it's triggered inside a click handler

---

## ➕ Adding a New Calculator

1. **Copy** any existing calculator page (e.g. `tip.html`) and rename it (e.g. `speed.html`)
2. **Update** the `<title>`, `<meta name="description">`, `<link rel="canonical">`, and JSON-LD
3. **Replace** the form fields and JavaScript logic with your new calculator's logic
4. **Use** `CalcHub.*` helpers from `app.js`:
   - `CalcHub.parseNum(val)` — safe float parse
   - `CalcHub.validateField(inputEl, errorEl, testFn, message)` — validate + show error
   - `CalcHub.showResult(boxEl)` / `CalcHub.hideResult(boxEl)` — animate result in/out
   - `CalcHub.fmtNum(n, decimals)` — format number with commas
   - `CalcHub.fmtCurrency(n, symbol)` — format as currency
   - `CalcHub.getParam(name)` / `CalcHub.setParam(name, value)` — URL shareable links
5. **Add** `data-popunder` attribute to the Calculate button:  
   `<button class="btn btn-primary" data-popunder onclick="calculateSpeed()">Calculate</button>`
6. **Add a card** for the new calculator in `index.html`'s `.calc-grid`
7. **Add links** to it in every other page's `.related-links` section

---

## 🔗 Shareable / Prefilled URLs

Pages support URL parameters for shareable prefilled links.  
**BMI example:** `bmi.html?unit=metric&wkg=70&hcm=175`  
**Age example:** `age.html?dob=1990-05-15`

The `CalcHub.getParam()` and `CalcHub.setParam()` helpers update the URL automatically when you calculate.

---

## 📊 Analytics (Placeholder)

To add Google Analytics or Plausible, add the script in each `<head>` section.  
There is a clearly marked placeholder comment in each file:  
```html
<!-- ANALYTICS_SCRIPT_PLACEHOLDER -->
```
(Add this comment yourself if you need a visual marker.)

---

## ⚡ Performance Notes

- **No frameworks** — zero dependency overhead
- **Google Fonts** loaded with `display=swap` to prevent render-blocking
- **Scripts** use `defer` — never block HTML parsing
- **Ads** load asynchronously and do not affect the main layout
- **Images** — none used (icons are emoji, zero HTTP requests)
- Lighthouse target: **90+ Performance** on mobile

---

## 🔒 Privacy & Compliance

- No cookies set by this site (only `sessionStorage` for popunder frequency)
- Adsterra may set its own cookies — update your Privacy Policy accordingly
- No user data collected or stored

---

## 🛠 Local Development

No build step needed. Just open any HTML file in a browser:
```bash
# Option 1: Python built-in server
python3 -m http.server 8080

# Option 2: Node.js serve
npx serve .

# Option 3: VS Code — use the Live Server extension
```

Then open `http://localhost:8080` in your browser.
