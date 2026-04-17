# Ragadozó-zsákmány szimulátor (Lotka–Volterra)

Ez a kis projekt egy webes műszerfalat és egy parancssori szimulátort tartalmaz, amely a Lotka–Volterra ragadozó-zsákmány egyenletek Euler-módszerrel történő integrálásával demonstrálja a populációdinamikát.

Fájlok:
- `index.html` — a webes felület
- `style.css` — stílusok
- `script.js` — kliens oldali szimulátor és Chart.js integráció
- `compute.py` — egyszerű CLI szimulátor, JSON összegzéssel

Gyors indítás:
- Nyisd meg `index.html`-t a böngésződben (kettős kattintás). A grafikon Chart.js-t CDN-ről tölti.
- Parancssorban: `python compute.py` kiír egy JSON összegzést.

GitHub Pages publikálás:
1. Hozz létre egy új repozitóriumot GitHubon.
2. Add hozzá az összes fájlt, commitold és push-old a `main` branch-re.
3. GitHub > Settings > Pages: válaszd ki a `main` branch-et és a `/ (root)` könyvtárat, majd ments.
4. A weboldalad elérhető lesz a GitHub Pages által generált URL-en.
