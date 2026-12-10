# 🎅 Web Project: Santa Claus / Saint Nicholas

Team project (3 members) built with **HTML5**, **Bootstrap 5**, **JavaScript**, **SVG** and **GIMP animations (`.xcf` → `.gif`)**.

---

## 📁 Project Structure

```text
santa-claus-project/
├── index.html                  # Main page (Bootstrap 5 skeleton)
├── css/
│   └── style.css               # Custom styles on top of Bootstrap 5
├── js/
│   ├── audioController.js      # Audio handling (.mp3) – Member 2
│   └── main.js                 # Button interactions, animations & image map
├── assets/
│   ├── svg/                    # Vector files (.svg)
│   ├── source/                 # GIMP source projects (.xcf)
│   ├── images/                 # Final exported animations (.gif)
│   └── audio/                  # Background music (.mp3)
├── docs/                       # Materials and notes for the PowerPoint presentation
└── README.md
```

---

## 👥 Division of Responsibilities

### 1. Member 1 – Santa Claus and the Tree + Site Structure
- **Graphics & Animation:** `assets/svg/santa.svg`, `assets/svg/tree.svg`, `.xcf` source project in `assets/source/`, final animation `assets/images/santa_tree.gif`.
- **Web Development:** Finalize the `index.html` structure, implement **Button 1** (shows `santa_tree.gif` and starts `assets/audio/track1.mp3`).
- **Presentation:** PowerPoint structure (cover, introduction, technologies) + own contribution.

### 2. Member 2 – Santa Claus and the Reindeer + Audio Control
- **Graphics & Animation:** `assets/svg/sleigh.svg`, `assets/svg/reindeer.svg`, `.xcf` source project in `assets/source/reindeer.xcf`, final animation `assets/images/reindeer.gif`.
- **Web Development:** Style **Button 2** (Bootstrap 5), dynamically display `reindeer.gif`, implement `js/audioController.js` (automatically stops the previous track and starts the selected `.mp3` track).
- **Presentation:** Technical details of the JavaScript audio control, the steps for creating the animations in GIMP + own contribution.

### 3. Member 3 – Snowfall and Ornaments + Image Map
- **Graphics & Animation:** Snowflake and ornament SVGs in `assets/svg/`, `.xcf` source project in `assets/source/`, final animation `assets/images/snow.gif`.
- **Web Development:** Implement **Button 3** (`assets/audio/track3.mp3`), `<map>` and `<area>` elements (clickable areas for the **star**, the **ornaments** and **Santa's sack**).
- **Presentation:** Image Map documentation + general conclusions and own contribution.

---

## 🎵 Audio File Convention (`assets/audio/`)

- `track1.mp3` – Track 1 (Button 1 – Member 1)
- `track2.mp3` – Track 2 (Button 2 – Member 2)
- `track3.mp3` – Track 3 (Button 3 – Member 3)

---

## 🚀 Running the project locally

1. Clone the repository:
   ```bash
   git clone <GITHUB_REPO_URL>
   cd santa-claus-project
   ```
2. Open `index.html` directly in the browser (or use the **Live Server** extension in VS Code).
3. Before you start working, always run `git pull origin main` to get the team's latest changes.
