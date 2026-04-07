# Long-Term Care Savings Needs Calculator

A clean, interactive web calculator that estimates how much someone needs to save today to cover future long-term care costs. Built as a static site — no backend, no dependencies, no build step.

---

## What It Calculates

**Inputs (all editable):**
- Current Age
- LTC Starting Age
- LTC Ending Age
- Annualized Inflation Rate (%)
- Annualized Investment Return (%)
- Current Annual Cost of Care ($)

**Auto-calculated intermediates (shown as chips, not inputs):**
- Years Until LTC
- Years of LTC
- Inflation-Adjusted Return
- Inflation-Adjusted Annual Cost at LTC Start

**Outputs:**
- Lump Sum Needed at LTC Starting Age
- Lump Sum Needed Today
- Required Annual Savings (starting at $0 today)

---

## Run Locally

No install needed. Just open `index.html` in any browser:

```bash
open index.html
```

Or with a local server (optional, for development):

```bash
# Python
python3 -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080`.

---

## Deploy to GitHub Pages (Free, Shareable URL)

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: LTC calculator"
gh repo create ltc-calculator --public --source=. --push
# or manually: create repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/ltc-calculator.git
git push -u origin main
```

### Step 2 — Enable GitHub Pages

1. Go to your repo on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select `Deploy from a branch`
4. Choose `main` branch, `/ (root)` folder
5. Click **Save**

Your site will be live at:
```
https://YOUR_USERNAME.github.io/ltc-calculator/
```

(Takes ~1–2 minutes to deploy after saving.)

---

## File Structure

```
ltc-calculator/
├── index.html       # Markup and layout
├── style.css        # All styles
├── calculator.js    # All calculation logic
└── README.md        # This file
```

---

## Formulas Used

| Output | Formula |
|---|---|
| Years Until LTC | LTC Start Age − Current Age |
| Years of LTC | LTC End Age − LTC Start Age |
| Real Return | ((1 + Investment Return) / (1 + Inflation)) − 1 |
| Inflated Annual Cost | Current Cost × (1 + Inflation)^Years Until LTC |
| Lump Sum at LTC Start | PV of annuity: Inflated Cost × (1 − (1+r)^−n) / r |
| Lump Sum Today | Lump Sum at LTC Start / (1 + Investment Return)^Years Until LTC |
| Annual Savings | FV annuity solve: Lump Sum × r / ((1+r)^n − 1) |

---

## Notes

- All results update live as inputs change
- No data is sent anywhere — fully client-side
- For illustrative purposes only; not financial advice
