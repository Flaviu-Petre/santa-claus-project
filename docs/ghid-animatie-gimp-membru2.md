# 🎨 Ghid pas cu pas: Realizarea animației `reindeer.gif` în GIMP (Membru 2)

Ai deja generate toate resursele vectoriale SVG în `assets/svg/`:
- `assets/svg/winter_night_bg.svg` – fundal de noapte de iarnă (800×450 px)
- `assets/svg/sleigh.svg` – sania lui Moș Crăciun cu cadouri și Moș Crăciun
- `assets/svg/reindeer.svg` – renul Rudolph cu ham și clopoței

---

## Pasul 1: Instalare GIMP
1. Descarcă **GIMP** gratuit de pe [gimp.org](https://www.gimp.org/downloads/).
2. Instalează-l cu setările implicite.

---

## Pasul 2: Crearea proiectului și importul SVG-urilor
1. Deschide GIMP și mergi la **File → Open...** → selectează `assets/svg/winter_night_bg.svg`.
   - În fereastra **Render Scalable Vector Graphics**, lasă dimensiunea `800 x 450` px și apasă **OK**.
   - *(📸 Screenshot 1 pentru PowerPoint: importul SVG-urilor în GIMP)*
2. Mergi la **File → Open as Layers...** și importă `assets/svg/sleigh.svg` (poți seta lățimea la ~`280 px`) și `assets/svg/reindeer.svg` (lățime ~`200 px`).
3. Cu unealta **Move Tool (`M`)**, poziționează renul în fața saniei (în dreapta saniei), ca și cum ar trage sania.
4. Poți uni cele două straturi (`reindeer.svg` + `sleigh.svg`) într-un singur strat mobil: click dreapta pe stratul de sus → **Merge Down** (redenumit `Sanie_Reni`).

---

## Pasul 3: Crearea cadrelor animației (6–8 layere)
În GIMP, **fiecare strat (layer) = 1 cadru (frame)** al animației GIF, redat de jos în sus!

1. Duplică fundalul (`winter_night_bg.svg`) și stratul `Sanie_Reni` pentru a construi fiecare cadru complet:
   - **Cadru 1**: sania + renul în partea stângă-jos (`x` mic, ușor mai jos) → unește cu un duplicat al fundalului → redenumește stratul `Frame 1 (150ms) (replace)`.
   - **Cadru 2**: mută `Sanie_Reni` ~70 px spre dreapta și ~15 px mai sus → unește cu duplicat fundal → `Frame 2 (150ms) (replace)`.
   - **Cadru 3**: încă ~70 px spre dreapta și ~10 px mai jos → `Frame 3 (150ms) (replace)`.
   - **Cadru 4 – Cadru 8**: continuă mișcarea ușor ondulată (sus-jos) până când sania traversează cerul spre dreapta!
   - *(Opțional, un efect super drăguț: pe 2–3 cadre adaugă câteva steluțe aurii mici cu **Paintbrush Tool** în spatele saniei pentru efect de praf magic!)*
2. Șterge straturile temporare de lucru, astfel încât în panoul **Layers** să rămână doar `Frame 1` ... `Frame 8` (în ordine, cu `Frame 1` jos și `Frame 8` sus).
   - *(📸 Screenshot 2 pentru PowerPoint: panoul Layers cu toate cadrele ordonate)*

---

## Pasul 4: Previzualizare și Optimizare
1. Testează animația din meniu: **Filters → Animation → Playback...** și apasă **Play**.
2. Optimizează dimensiunea fișierului: **Filters → Animation → Optimize (for GIF)**.
   - GIMP va deschide o imagine nouă optimizată (cu straturi diferențiale, dimensiune mult mai mică).
   - *(📸 Screenshot 3 pentru PowerPoint: fereastra Playback / Optimize for GIF)*

---

## Pasul 5: Salvarea `.xcf` și Exportul `reindeer.gif`
1. **Salvează proiectul sursă `.xcf`**:
   - **File → Save As...** → salvează în proiect la:
     `assets/source/reindeer.xcf`
2. **Exportă animația finală `.gif`** (din fereastra optimizată):
   - **File → Export As...** → salvează la:
     `assets/images/reindeer.gif`
   - În dialogul **Export Image as GIF**:
     - Bifează **As animation** ✅
     - Bifează **Loop forever** ✅
     - **Delay between frames where unspecified**: `140` – `160` milliseconds
     - **Frame disposal where unspecified**: `One frame per layer (replace)` (sau `I don't care` dacă ai rulat *Optimize for GIF*)
   - *(📸 Screenshot 4 pentru PowerPoint: dialogul de export GIF cu opțiunile de animație)*

---

## Pasul 6: Adăugarea melodiei `.mp3` și testarea în site
1. Pune melodia ta de Crăciun (ex. *Jingle Bells* sau *Rudolph the Red-Nosed Reindeer*, fără drepturi de autor) la:
   `assets/audio/track2.mp3`
2. Deschide `index.html` în browser și apasă **Butonul 2 (Moș Crăciun cu Renii)**:
   - Site-ul va detecta și afișa automat `assets/images/reindeer.gif` (înlocuind previzualizarea SVG).
   - `AudioController` va opri automat orice melodie anterioară și va porni `assets/audio/track2.mp3`.
