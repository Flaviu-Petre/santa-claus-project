# 📊 Materiale pentru Prezentarea PowerPoint – Membru 2

Acest document conține textele tehnice și structura slide-urilor corespunzătoare contribuției **Membrului 2: Moș Crăciun cu Renii + Control Audio**.

---

## Slide 1: Contribuția Individuală – Membru 2
**Titlu:** Membru 2 – Moș Crăciun cu Renii & Control Audio

**Puncte cheie:**
- **Grafică vectorială (SVG):** Crearea elementelor vectoriale `sleigh.svg` (sania cu Moș Crăciun și cadouri), `reindeer.svg` (renul Rudolph cu ham și clopoței) și `winter_night_bg.svg`.
- **Animație GIMP:** Asamblarea cadrelor pe straturi în proiectul sursă `reindeer.xcf`, optimizarea cu *Optimize (for GIF)* și exportul animației `reindeer.gif`.
- **Interfață UI & Afișare Dinamică:** Stilizarea **Butonului 2** folosind **Bootstrap 5** (`btn-danger`, badge, icoane Bootstrap Icons) și încărcarea dinamică a animației în pagina web.
- **Logică JavaScript Audio:** Implementarea clasei `ChristmasAudioController` pentru gestionarea playlist-ului `.mp3`, cu **oprirea automată a melodiei anterioare** la schimbarea scenei și panou interactiv (Play/Pause, Stop, Mute, Volum).

---

## Slide 2: Etapele Realizării Animației (`SVG → XCF → GIF`)
**Titlu:** Fluxul de lucru Grafică & Animație (SVG & GIMP)

1. **Crearea resurselor vectoriale (`.svg`)** – forme scalabile fără pierdere de calitate pentru sanie (`sleigh.svg`) și reni (`reindeer.svg`).
2. **Import și organizare pe straturi în GIMP (`.xcf`)** – importul SVG-urilor ca layere separate și generarea a 6–8 cadre succesive (mișcare pe traiectorie ondulată de zbor).
3. **Testare & Optimizare** – verificare prin `Filters → Animation → Playback` și reducerea dimensiunii prin `Filters → Animation → Optimize (for GIF)`.
4. **Export final (`reindeer.gif`)** – activarea opțiunilor *As animation*, *Loop forever* și a duratei per cadru (~150 ms).

> **Recomandare vizuală pentru slide:** Adaugă aici 2–3 capturi de ecran din GIMP (panoul de straturi `.xcf`, dialogul *Export as GIF* și rezultatul final `reindeer.gif`).

---

## Slide 3: Interfața UI (Bootstrap 5) și Afișarea Dinamică
**Titlu:** Stilizarea Butonului 2 și Încărcarea Dinamică

- **Bootstrap 5 Grid & Utilitare:** Buton responsive pe coloane (`col-12 col-md-4`), stilizat cu `btn btn-danger btn-lg w-100 shadow`, etichetă `badge rounded-pill text-bg-warning` și stare activă evidențiată vizual (`is-active`, `aria-pressed`).
- **Încărcare dinamică DOM (`js/main.js`):**
  - La evenimentul `click` pe `#btn-scene-2`, funcția `loadReindeerScene()` creează dinamic elementul `<img>` cu `src="assets/images/reindeer.gif"` și îl injectează în containerul `#animation-stage`.
  - Actualizează titlul scenei, badge-ul activ și declanșează imediat redarea melodiei 2 prin `AudioController.playTrack('track2')`.

---

## Slide 4: Arhitectura JavaScript pentru Controlul Audio
**Titlu:** Control Audio în JavaScript (`js/audioController.js`)

**Cum funcționează gestionarea pieselor audio:**
- Folosește API-ul nativ **HTML5 Audio** (`new Audio(src)`), centralizat în clasa `ChristmasAudioController`, configurată printr-un obiect `PLAYLIST_CONFIG` partajat de toți cei 3 membri (`track1.mp3`, `track2.mp3`, `track3.mp3`).
- **Oprirea automată a melodiei anterioare:** Înainte de pornirea noii piese, scriptul parcurge toate instanțele `Audio`, apelează `audio.pause()` și resetează `audio.currentTime = 0`, eliminând riscul suprapunerii audio.
- **Controale suplimentare UX:** Buton Play/Pauză, Stop, Mute/Unmute și slider Bootstrap `form-range` pentru volum (0–100%), sincronizate cu indicatorul vizual al melodiei curente.

**Fragment de cod reprezentativ pentru slide:**
```javascript
async playTrack(trackId) {
  // 1. Oprește automat orice melodie care rula anterior
  Object.values(this.audioElements).forEach((audio) => {
    audio.pause();
    audio.currentTime = 0;
  });

  // 2. Pornește noua melodie selectată (.mp3)
  this.currentTrackId = trackId;
  const targetAudio = this.audioElements[trackId];
  targetAudio.volume = this.volume;
  targetAudio.muted = this.isMuted;
  await targetAudio.play();
}
```
