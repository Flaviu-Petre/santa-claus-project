# 📊 Materiale pentru Prezentarea PowerPoint – Membru 3

Texte și structură de slide-uri pentru **Membru 3: Ninsoare și Ornamente + Image Map**.

---

## Slide 1: Contribuția Individuală – Membru 3
**Titlu:** Membru 3 – Ninsoare, Ornamente & Image Map

- **Grafică vectorială (SVG):** fulgi de nea (`snowflake.svg`, `snow_layer.svg`), globuri (`ornaments.svg`), luminițe și scena cu brad, stea și sacul lui Moș Crăciun (`snow_scene.svg`).
- **Animație GIMP:** proiectul sursă `snow.xcf` și animația `snow.gif` (10 cadre, ninsoare în buclă și luminițe intermitente).
- **Interfață web:** **Butonul 3** stilizat cu Bootstrap 5, afișarea dinamică a animației și `track3.mp3`.
- **Image Map:** zone clicabile pentru stea, globuri și sac, cu fereastră modală Bootstrap.

---

## Slide 2: Etapele Realizării Animației (`SVG → XCF → GIF`)
1. Desenarea elementelor în SVG, pe straturi separate: scenă, ninsoare, luminițe.
2. Importul în GIMP ca straturi și construirea a 10 cadre.
3. Ninsoarea se deplasează cu *Layer → Transform → Offset* (*Wrap around*), iar luminițele alternează între două faze.
4. Salvare `snow.xcf`, apoi *Optimize (for GIF)* și export `snow.gif` (*Loop forever*, 100 ms pe cadru).

> **Vizual:** capturile 1–4 din `docs/ghid-animatie-gimp-membru3.md`.

---

## Slide 3: Ce este o Hartă de Imagini (Image Map)
O singură imagine cu mai multe zone clicabile, definite în HTML.

| Element / atribut | Rol |
|---|---|
| `usemap="#christmas-map"` | leagă imaginea de hartă |
| `<map name="christmas-map">` | grupează zonele clicabile |
| `<area>` | o zonă clicabilă |
| `shape` | forma zonei: `rect`, `circle`, `poly` |
| `coords` | coordonatele în pixeli, față de colțul stânga-sus |
| `alt`, `title` | text alternativ și indiciu la trecerea cu mouse-ul |

**Format `coords`:** `circle` → `x,y,rază`; `rect` → `x1,y1,x2,y2`; `poly` → `x1,y1,x2,y2,x3,y3,…`

---

## Slide 4: Harta Proiectului

```html
<img src="assets/images/snow.gif" usemap="#christmas-map" width="700" height="394">

<map name="christmas-map">
  <area shape="circle" coords="220,62,32"       alt="Steaua din vârful bradului" href="#">
  <area shape="circle" coords="190,170,18"      alt="Globul roșu"                href="#">
  <area shape="circle" coords="255,220,18"      alt="Globul auriu"               href="#">
  <area shape="circle" coords="165,265,18"      alt="Globul albastru"            href="#">
  <area shape="circle" coords="285,285,18"      alt="Globul violet"              href="#">
  <area shape="rect"   coords="450,235,580,350" alt="Sacul lui Moș Crăciun"      href="#">
</map>
```

La click, JavaScript oprește navigarea (`preventDefault`) și deschide o **fereastră modală Bootstrap** cu detalii despre obiect.

> **Vizual:** o captură cu scena și una cu fereastra modală deschisă.

---

## Slide 5: Problema Responsivității și Soluția
- Coordonatele `<area>` sunt fixe, în pixeli; pe un ecran mic imaginea se micșorează, dar zonele nu.
- Soluția: un `ResizeObserver` urmărește imaginea și recalculează coordonatele.

```javascript
const scale = img.clientWidth / 700;
area.coords = area.dataset.baseCoords
  .split(',')
  .map((value) => Math.round(Number(value) * scale))
  .join(',');
```

---

## Slide 6: Concluzii Generale
- Proiectul combină **HTML5**, **Bootstrap 5**, **JavaScript**, **SVG** și **GIMP** într-o pagină tematică interactivă.
- SVG oferă grafică scalabilă; GIMP o transformă în animații GIF pe cadre.
- Bootstrap 5 asigură o interfață responsive și componente gata făcute (butoane, carduri, ferestre modale).
- Un controler audio comun garantează că rulează o singură melodie odată.
- Hărțile de imagini adaugă interactivitate fără biblioteci externe, dar necesită adaptare pentru ecrane mici.
- Lucrul în echipă cu Git a permis dezvoltarea în paralel a celor trei scene.

**Melodia folosită (`track3.mp3`):** titlu Christmas / autor Tunetank / sursă și licență https://pixabay.com/music/christmas-christmas-347469 (free to use https://pixabay.com/service/terms/)
