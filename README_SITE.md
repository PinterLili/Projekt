# Ragadozó-zsákmány populáció-szimulátor

Ez a statikus weboldal egy predátor-zsákmány dinamikát modellező szimulációt mutat be. A `index.html` fájl JavaScript-ben futtatja a Lotka–Volterra egyenletek numerikus integrálását, és két ábrán jeleníti meg az eredményt.

## Hogyan működik az oldal

### Felépítés
- `index.html` tartalmazza a felhasználói vezérlőket és a `canvas` elemeket.
- `style.css` ad stílust a vezérlőknek és a grafikonoknak.
- A Chart.js könyvtár (`https://cdn.jsdelivr.net/npm/chart.js`) rajzolja ki a vonal- és fázistér ábrákat.

### Futtatás a háttérben
- A `window.addEventListener('load', ...)` esemény betölti az URL-ben található paramétereket, majd a szimulációt elindítja.
- A beállítások módosítása után a `runSimulation()` függvény újraszámolja a populációkat és frissíti az ábrákat.
- A beállítások értékei a `saveParamsToURL()` funkcióval az URL-be kerülnek, így a link megosztható és betölthető a beállításokkal együtt.

### A szimuláció számítása

A `runSimulation()` a következő lépéseket végzi:
1. Beolvassa az összes paramétert a felhasználói mezőkből.
2. Elindítja a nyulak (`R`) és farkasok (`F`) populációit a megadott kezdőértékekkel.
3. Kiszámolja a lépések számát (`steps`) a `months` és `dt` alapján.
4. Minden egyes időlépésnél alkalmazza a választott numerikus integrátort:
   - `Euler` egyszerű előre lépéses módszerrel.
   - `RK4` (Runge–Kutta 4. rendű) pontosabb közelítéssel.
5. Minden lépésnél eltárolja az időpontot, a nyúl- és farkasértékeket.
6. Végül kirajzolja a vonaldiagramot és a fázistér ábrát.

### Az integrátorok
- `Euler`: egyszerűbb és gyorsabb, de nagyobb `dt` értéknél bizonytalan lehet.
- `RK4`: pontosabb, a kisebb hibák miatt a rendszer viselkedését jobban követi.

## Paraméterek és hatásaik

### Nyulak kezdeti száma (`rabbits`)
- Meghatározza a szimuláció induló pillanatában rendelkezésre álló prédák számát.
- Több nyúlnál a kezdeti populáció magasabb, a farkasok később tudnak nagyobb csúcsot elérni.
- Kevesebb nyúlnál a farkasok néhány hullám után gyorsabban apadhatnak.

### Farkasok kezdeti száma (`wolves`)
- Meghatározza a ragadozók induló állományát.
- Sok farkas erősebb nyúl-predációt jelent rögtön a kezdetben.
- Kevés farkas esetén a nyulak könnyebben tudnak növekedni, és a farkasok később érik el a csúcsot.

### Nyulak növekedési rátája (α)
- A nyulak belső növekedését modellezi.
- Nagyobb `α` erősebb exponenciális növekedést jelent, ha kevés a farkas.
- Ha `α` túl magas, a nyulak gyorsan felhúzhatják a farkasállományt is.

### Predációs ráta (β)
- A farkasok és nyulak találkozásának hatékonyságát méri.
- Nagyobb `β` azt jelenti, hogy a farkasok gyorsabban fogyasztják a nyulakat.
- Emiatt a nyúl-populáció hevesebben esik vissza, és a rendszer oszcillációi élesebbek lehetnek.

### Farkasok reprodukciós hatékonysága (δ)
- Megadja, hogy a zsákmány mennyi farkast képes létrehozni.
- Nagyobb `δ` esetén a farkasok gyorsabban szaporodnak, amint több nyúl áll rendelkezésre.
- Alacsony `δ` esetén a farkas állomány alacsonyabb marad, még ha sok a zsákmány.

### Farkasok halálozási rátája (γ)
- A farkasok természetes pusztulását modellezi.
- Nagyobb `γ` esetén a ragadozók gyorsabban veszítik el a populációjukat, különösen nyúlhiány esetén.
- Alacsony `γ` stabilabb, lassabban alakuló farkas hullámokat eredményez.

### Időtáv (`months`)
- Mennyi ideig fut a szimuláció.
- Nagyobb érték hosszabb idejű dinamikát mutat, több oszcillációval.
- Rövidebb idő alatt csak a korai viselkedés figyelhető meg.

### `dt` (lépésméret)
- Meghatározza az idő diszkretizálását.
- Kisebb `dt` pontosabb és simább eredményt ad, de több számítást igényel.
- Nagy `dt` esetén az Euler módszer pontatlanná és zajossá válhat.

## Hogyan változik a grafikon

### Ha `α` nagyobb lesz
- A nyúlvonal meredekebben emelkedik.
- A farkasok később, de magasabb csúcson reagálnak.
- A teljes rendszer oszcillációi nagyobb amplitúdójúvá válhatnak.

### Ha `β` nagyobb lesz
- A nyulak gyorsabban fogyatkoznak, amikor farkasok is vannak.
- A farkasok csúcsa gyorsabban érkezik, de a rendszer instabilabb lehet.
- A nyúl-farkas fázistérben a pálya szorosabb hurkot írhat le.

### Ha `δ` nagyobb lesz
- A farkas görbéje magasabb és gyorsabban növekszik.
- A nyulak csökkenése erősebb, mert a ragadozásból több farkas lesz.

### Ha `γ` nagyobb lesz
- A farkas görbéje gyorsabban lecseng.
- A nyulak könnyebben tudnak visszanőni a farkasok eltűnése után.
- Ha `γ` túl magas, a farkasok kipusztulhatnak és a nyulak hosszú távon dominálhatnak.

### RK4 vs Euler
- Azonos `dt` mellett az `RK4` általában simább, pontosabb pályát ad.
- Az `Euler` módszer gyors és egyszerű, de magas `dt` értéknél torzíthatja az eredményt.
- Ha a grafikon szaggatott vagy oszcillációi valószerűtlenek, érdemes `RK4`-re váltani.

## GitHub Pages-re feltöltés

### 1. Repository létrehozása
- Hozz létre GitHub-on egy új repository-t, például `ragadozo-zsakmany-szimulator` néven.
- Állítsd be, hogy nyilvános legyen, ha könnyen megosztható oldalt szeretnél.

### 2. Helyi git inicializálása és fájlok feltöltése
A projekt gyökérmappájában futtasd:

```powershell
git init
git add .
git commit -m "Initial commit: predator-prey simulator"
git branch -M main
git remote add origin https://github.com/FELHASZNALO/REPO.git
git push -u origin main
```

### 3. GitHub Pages engedélyezése
- Menj a repository `Settings` → `Pages` menüjébe.
- Válaszd ki a `main` branch-et és a `root` mappát.
- Mentsd el a beállítást.

### 4. Élő oldal elérése
- Pár perc múlva a GitHub Pages elkészíti a weboldalt.
- A cím általában: `https://FELHASZNALO.github.io/REPO/`
- Ha `index.html` a gyökérben van, többlet beállítás nem kell.

### 5. Frissítés később
- Módosítsd a fájlokat helyben.
- Commitold és pushold:

```powershell
git add .
git commit -m "Update simulator README and behavior"
git push
```

- A GitHub Pages automatikusan újragenerálja az oldalt.

## Tippek a bemutatóhoz

- Kezdd az oldal céljával: a Lotka–Volterra modell szemléltetése.
- Mutasd be a vezérlőket és magyarázd el a 4 fő modellt paramétert (`α`, `β`, `δ`, `γ`).
- Indíts el egy alapértelmezett szimulációt, majd módosítsd az értékeket és figyeld a változásokat.
- Emeld ki, hogy az URL paraméterezése lehetővé teszi a beállítások megosztását.
- Beszélj röviden a GitHub Pages-re való publikálás egyszerűségéről.

---

Ez a dokumentum elegendő, hogy körülbelül 3 percben elmagyarázd az oldal működését, a paraméterek szerepét, valamint a GitHub Pages-re történő feltöltés lépéseit.