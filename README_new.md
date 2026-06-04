Ragadozó-zsákmány populáció szimulátor

Ez egy egyszerű, statikus weboldal, amely a Lotka–Volterra egyenletek numerikus integrálásával (Euler-módszer, RK4) szemlélteti két faj — nyulak és farkasok — populációdinamikáját.

Fájlok
- `index.html` — a weboldal (teljes JavaScript implementáció, nincsenek szerver-oldali függőségek)
- `style.css` — egyszerű stíluslap
- `presentation.md` — PPT/Slides vázlat a projekt bemutatásához

Használat (lokálisan)
1. Nyiss egy terminált a projekt mappájában (ahol az `index.html` található).
2. Indíts egy egyszerű HTTP szervert:

```powershell
python -m http.server 8000
```

3. Nyisd meg a böngésződben: http://localhost:8000
4. A diagram azonnal megjelenik az alapértelmezett paraméterekkel.
5. **Csúszkatozz vagy módosítsd az értékeket — a diagram real-time frissül!**

Funkciók
- **Real-time frissítés**: Csúszka vagy input módosítása után azonnal újrarajzolódik a szimuláció.
- **RK4 integrátor**: Választható az Euler helyett pontosabb integráláshoz (Runge–Kutta 4. rendű).
- **Fázistér ábra**: Nyulak vs Farkasok szórásdiagramja.
- **CSV export**: A "CSV export" gomb letölti a szimulációs adatokat CSV formátumban.
- **Paraméterek URL-ben**: A beállítások az URL-be kerülnek → megosztható, bookmarkozható linkek.

Publikálás GitHub Pages-re
1. Hozz létre egy új repository-t a GitHub-on és push-old fel a projekt fájlokat.
2. A repository beállításaiban engedélyezd a GitHub Pages-t (Branch: `main`/`master` és root).
3. A GitHub Pages néhány perc múlva élő URL-t ad, amit a beadáshoz használhattok.

Megjegyzés
- A projekt teljes mértékben kliens-oldali — nincsenek szerver-oldali vagy külső Python csomag függőségek.
- Működik az iskolai gépen, mivel csak HTML/CSS/JavaScript szükséges.
- Jó browser kompatibilitás (modern böngészők: Chrome, Firefox, Safari, Edge).

Készítette: (a csapat nevei)
Dátum: 2026-04-17
