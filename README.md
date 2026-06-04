Ragadozó-zsákmány populáció szimulátor

Ez egy egyszerű, statikus weboldal, amely a Lotka–Volterra egyenletek numerikus integrálásával (Euler-módszer) szemlélteti két faj — nyulak és farkasok — populációdinamikáját.

Fájlok
- `index.html` — a weboldal (PyScript + Chart.js)
- `style.css` — egyszerű stíluslap
 - `presentation.md` — PPT/Slides vázlat a projekt bemutatásához

Használat (lokálisan)
1. Nyiss egy terminált a projekt mappájában (ahol az `index.html` található).
2. Indíts egy egyszerű HTTP szervert (a PyScript megfelelő működéséhez ajánlott):

```powershell
python -m http.server 8000
```

3. Nyisd meg a böngésződben: http://localhost:8000
4. Állítsd be a paramétereket és kattints a "Futtatás" gombra.

Új funkciók
- RK4 integrátor: választható az Euler helyett (pontosabb integrálás)
- Fázistér ábra: külön plot (Nyulak vs Farkasok)
- CSV export: a "CSV export" gomb letölti a szimulációs adatokat
- Paraméterek URL-ben: a beállítások a böngésző URL-jébe kerülnek, megoszthatók/bookmarkolhatók

Dia vázlat
- A `presentation.md` fájl egy egyszerű diasor-vázlat, amit átmásolhattok PowerPointba vagy Google Slides-ba a bemutatóhoz.

Publikálás GitHub Pages-re
1. Hozz létre egy új repository-t a GitHub-on és push-old fel a projekt fájlokat.
2. A repository beállításaiban engedélyezd a GitHub Pages-t (Branch: `gh-pages` vagy `main`/`master` és root).
3. A GitHub Pages néhány perc múlva élő URL-t ad, amit a beadáshoz használhattok.

Megjegyzés
- A projekt nem használ szerveroldali Python csomagokat — minden a kliensben fut PyScript segítségével, így megfelel az iskolai gépek korlátozásainak.
- További fejlesztési ötletek: finomabb numerikus integrátor (Runge–Kutta), fázistér ábra, exportálás CSV-be, beállítások mentése URL-paraméterként.

Készítette: (a csapat nevei)
Dátum: 2026-04-17
