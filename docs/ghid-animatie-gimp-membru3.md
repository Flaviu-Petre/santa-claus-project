# 🎨 Ghid pas cu pas: Realizarea animației `snow.gif` în GIMP (Membru 3)

Resursele vectoriale din `assets/svg/`:

| Fișier | Rol | Se folosește în GIF |
|---|---|---|
| `snow_scene.svg` | scena de bază: cer, brad, **stea**, **globuri**, **sacul lui Moș Crăciun** | da (fundal) |
| `snow_layer.svg` | strat transparent cu fulgi de nea | da (se mișcă) |
| `snow_lights_a.svg`, `snow_lights_b.svg` | luminițele bradului, două faze | da (alternează) |
| `snowflake.svg`, `ornaments.svg` | planșe cu fulgii și globurile desenate | pentru prezentare |

> ⚠️ **Nu muta, nu scala și nu decupa scena de bază.** Zonele clicabile din `index.html` sunt calculate pentru o imagine de **700 × 394 px**, cu steaua, globurile și sacul exact în aceste poziții.

---

## Pasul 1: Instalare GIMP
Descarcă GIMP de pe [gimp.org](https://www.gimp.org/downloads/) sau rulează `winget install GIMP.GIMP`.

## Pasul 2: Importul SVG-urilor
1. **File → Open...** → `assets/svg/snow_scene.svg`, dimensiune `700 × 394` → **OK**.
2. **File → Open as Layers...** → `snow_layer.svg`, `snow_lights_a.svg`, `snow_lights_b.svg` (toate la `700 × 394`).
3. Redenumește straturile: `Baza`, `Ninsoare`, `Lumini A`, `Lumini B`.
   - 📸 **Captura 1:** panoul *Layers* după import.

## Pasul 3: Crearea celor 10 cadre
Fiecare cadru = **Baza** + **Lumini A** (cadrele impare) sau **Lumini B** (cadrele pare) + **Ninsoare** deplasată.

Pentru fiecare cadru:
1. Duplică `Baza`, luminițele potrivite și `Ninsoare` (originalele rămân neatinse).
2. Așază copiile în ordinea: Ninsoare (sus), Lumini, Baza (jos).
3. Selectează copia de ninsoare → **Layer → Transform → Offset...** → **X = 0**, **Y** din tabel, cu opțiunea **Wrap around**.
4. Ascunde celelalte straturi, apoi **Merge Down** de două ori pe copii.
5. Redenumește rezultatul `Frame N (120ms) (replace)`.

| Cadru | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Offset Y | 0 | 39 | 79 | 118 | 158 | 197 | 236 | 276 | 315 | 355 |
| Lumini | A | B | A | B | A | B | A | B | A | B |

După cadrul 10, ninsoarea revine natural la poziția cadrului 1, deci bucla nu are salt.

La final șterge straturile originale. Rămân doar `Frame 1` (jos) … `Frame 10` (sus).
- 📸 **Captura 2:** panoul *Layers* cu toate cadrele.

## Pasul 4: Salvarea proiectului sursă
**File → Save As...** → `assets/source/snow.xcf`.
Fă acest pas **înainte** de optimizare.

## Pasul 5: Previzualizare, optimizare și export
1. **Filters → Animation → Playback...** → **Play**.
   - 📸 **Captura 3:** fereastra de previzualizare.
2. **Filters → Animation → Optimize (for GIF)** (se deschide o imagine nouă).
3. **File → Export As...** → `assets/images/snow.gif`, cu:
   - **As animation** ✅
   - **Loop forever** ✅
   - **Delay between frames where unspecified:** `120` ms
   - 📸 **Captura 4:** dialogul de export.

## Pasul 6: Testare în browser
Deschide `index.html` și apasă **Butonul 3**:
- apare `snow.gif` (nu mai apare mesajul „Previzualizare statică SVG”);
- pornește `track3.mp3`;
- click pe stea, pe fiecare glob și pe sac deschide fereastra cu detalii;
- repetă testul cu fereastra browserului îngustată.
