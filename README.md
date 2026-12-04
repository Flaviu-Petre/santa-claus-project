# 🎅 Proiect Web: Santa Claus / Saint Nicholas

Proiect realizat în echipă (3 membri) folosind **HTML5**, **Bootstrap 5**, **JavaScript**, **SVG** și animații **GIMP (`.xcf` → `.gif`)**.

---

## 📁 Structura Proiectului

```text
santa-claus-project/
├── index.html                  # Pagina principală (schelet Bootstrap 5)
├── css/
│   └── style.css               # Stiluri personalizate peste Bootstrap 5
├── js/
│   ├── audioController.js      # Gestionare audio (.mp3) – Membru 2
│   └── main.js                 # Interacțiuni butoane, animații & image map
├── assets/
│   ├── svg/                    # Fișiere vectoriale (.svg)
│   ├── source/                 # Proiecte sursă GIMP (.xcf)
│   ├── images/                 # Animații finale exportate (.gif)
│   └── audio/                  # Melodii de fundal (.mp3)
├── docs/                       # Materiale și notițe pentru prezentarea PowerPoint
└── README.md
```

---

## 👥 Împărțirea Atribuțiilor

### 1. Membru 1 – Moș Crăciun și Bradul + Structura Site-ului
- **Grafică & Animație:** `assets/svg/santa.svg`, `assets/svg/tree.svg`, proiect sursă `.xcf` în `assets/source/`, animație finală `assets/images/santa_tree.gif`.
- **Dezvoltare Web:** Finalizare structură `index.html`, implementare **Butonul 1** (afișează `santa_tree.gif` și pornește `assets/audio/track1.mp3`).
- **Prezentare:** Structura PowerPoint (copertă, introducere, tehnologii) + contribuția proprie.

### 2. Membru 2 – Moș Crăciun cu Renii + Control Audio
- **Grafică & Animație:** `assets/svg/sleigh.svg`, `assets/svg/reindeer.svg`, proiect sursă `.xcf` în `assets/source/reindeer.xcf`, animație finală `assets/images/reindeer.gif`.
- **Dezvoltare Web:** Stilizare **Butonul 2** (Bootstrap 5), afișare dinamică pentru `reindeer.gif`, implementare `js/audioController.js` (oprirea automată a melodiei anterioare și pornirea melodiei selectate `.mp3`).
- **Prezentare:** Detalii tehnice JavaScript control audio, etapele realizării animațiilor în GIMP + contribuția proprie.

### 3. Membru 3 – Ninsoare și Ornamente + Image Map
- **Grafică & Animație:** SVG fulgi de nea și globuri în `assets/svg/`, proiect sursă `.xcf` în `assets/source/`, animație finală `assets/images/snow.gif`.
- **Dezvoltare Web:** Implementare **Butonul 3** (`assets/audio/track3.mp3`), elemente `<map>` și `<area>` (zone clicabile pentru **stea**, **globuri** și **sacul lui Moș Crăciun**).
- **Prezentare:** Documentare Image Map + concluzii generale și contribuția proprie.

---

## 🎵 Convenție Fișiere Audio (`assets/audio/`)

- `track1.mp3` – Melodia 1 (Butonul 1 – Membru 1)
- `track2.mp3` – Melodia 2 (Butonul 2 – Membru 2)
- `track3.mp3` – Melodia 3 (Butonul 3 – Membru 3)

---

## 🚀 Cum rulezi proiectul local

1. Clonează repository-ul:
   ```bash
   git clone <URL_REPO_GITHUB>
   cd santa-claus-project
   ```
2. Deschide `index.html` direct în browser (sau folosește extensia **Live Server** în VS Code).
3. Înainte să începi să lucrezi, rulează mereu `git pull origin main` pentru a prelua ultimele modificări ale echipei.
