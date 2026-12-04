/**
 * ============================================================================
 * Script Principal – Santa Claus / Saint Nicholas
 * ============================================================================
 * - Membru 1: Butonul 1 (santa_tree.gif + track1.mp3)
 * - Membru 2: Butonul 2 (încărcare dinamică reindeer.gif + track2.mp3) [IMPLEMENTAT]
 * - Membru 3: Butonul 3 (snow.gif + track3.mp3 + Image Map)
 */

document.addEventListener('DOMContentLoaded', () => {
  const btnScene1 = document.getElementById('btn-scene-1');
  const btnScene2 = document.getElementById('btn-scene-2');
  const btnScene3 = document.getElementById('btn-scene-3');

  const sceneTitle = document.getElementById('scene-title');
  const sceneBadge = document.getElementById('scene-badge');
  const sceneCaption = document.getElementById('scene-caption');
  const animationStage = document.getElementById('animation-stage');

  const allSceneButtons = [btnScene1, btnScene2, btnScene3].filter(Boolean);

  /**
   * Marchează vizual butonul activ și actualizează atributul aria-pressed.
   */
  function setActiveButton(activeBtn) {
    allSceneButtons.forEach((btn) => {
      const isCurrent = btn === activeBtn;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
  }

  /**
   * Încarcă dinamic animația Membrului 2 (assets/images/reindeer.gif).
   * Dacă fișierul .gif exportat din GIMP nu există încă, afișează automat
   * o previzualizare animată folosind fișierele SVG generate (sleigh.svg + reindeer.svg).
   */
  function loadReindeerScene() {
    setActiveButton(btnScene2);

    sceneTitle.textContent = 'Moș Crăciun cu Renii – Sania Zburătoare';
    sceneBadge.textContent = 'Membru 2 • Animație & Audio 2';
    sceneBadge.className = 'badge rounded-pill text-bg-danger';
    animationStage.classList.add('has-scene');

    // Curățăm conținutul anterior din scenă
    animationStage.innerHTML = '';

    const img = document.createElement('img');
    img.src = 'assets/images/reindeer.gif';
    img.alt = 'Animație GIMP: Moș Crăciun în sanie trasă de reni';
    img.className = 'img-fluid scene-animation shadow';

    img.onload = () => {
      sceneCaption.innerHTML =
        '<i class="bi bi-check-circle-fill text-success me-1"></i>' +
        'Animația <code>assets/images/reindeer.gif</code> (GIMP) a fost încărcată dinamic.';
      sceneCaption.classList.remove('d-none');
    };

    // Fallback automat până când utilizatorul adaugă reindeer.gif din GIMP
    img.onerror = () => {
      animationStage.innerHTML = `
        <div class="svg-preview-stage" role="img" aria-label="Previzualizare SVG: Sania lui Moș Crăciun și renul">
          <div class="svg-flying-group">
            <img src="assets/svg/sleigh.svg" alt="Sania lui Moș Crăciun (SVG)" class="svg-sleigh" />
            <img src="assets/svg/reindeer.svg" alt="Renul lui Moș Crăciun (SVG)" class="svg-reindeer" />
          </div>
        </div>
      `;

      sceneCaption.innerHTML =
        '<i class="bi bi-info-circle-fill text-warning me-1"></i>' +
        'Mod previzualizare SVG (<code>sleigh.svg</code> + <code>reindeer.svg</code>). ' +
        'Când adaugi <code>assets/images/reindeer.gif</code> exportat din GIMP, acesta va fi afișat automat aici.';
      sceneCaption.classList.remove('d-none');
    };

    animationStage.appendChild(img);

    // Pornire automată Melodia 2 (oprește automat melodia anterioară)
    if (window.AudioController) {
      window.AudioController.playTrack('track2');
    }
  }

  // ==========================================================================
  // Event Listener – Butonul 2 (Membru 2)
  // ==========================================================================
  if (btnScene2) {
    btnScene2.addEventListener('click', loadReindeerScene);
  }

  // ==========================================================================
  // Puncte de integrare pregătite pentru Membru 1 și Membru 3
  // (conectate deja la AudioController pentru a putea testa oprirea automată)
  // ==========================================================================
  if (btnScene1) {
    btnScene1.addEventListener('click', () => {
      setActiveButton(btnScene1);
      sceneTitle.textContent = 'Moș Crăciun și Bradul Împodobit';
      sceneBadge.textContent = 'Membru 1 • Placeholder';
      sceneBadge.className = 'badge rounded-pill text-bg-success';
      animationStage.classList.add('has-scene');

      // TODO Membru 1: Înlocuiește cu încărcarea fișierului assets/images/santa_tree.gif
      animationStage.innerHTML = `
        <div class="py-4 text-light text-opacity-75">
          <i class="bi bi-tree-fill fs-1 text-success d-block mb-2"></i>
          <p class="mb-1 fw-semibold">Zona Membrului 1 (<code>santa_tree.gif</code>)</p>
          <p class="small mb-0">Aici va fi afișată animația cu Moș Crăciun și bradul cu luminițe dinamice.</p>
        </div>
      `;
      sceneCaption.classList.add('d-none');

      if (window.AudioController) {
        window.AudioController.playTrack('track1');
      }
    });
  }

  if (btnScene3) {
    btnScene3.addEventListener('click', () => {
      setActiveButton(btnScene3);
      sceneTitle.textContent = 'Ninsoare, Ornamente și Hartă de Imagini';
      sceneBadge.textContent = 'Membru 3 • Placeholder';
      sceneBadge.className = 'badge rounded-pill text-bg-info text-dark';
      animationStage.classList.add('has-scene');

      // TODO Membru 3: Încarcă assets/images/snow.gif și conectează <map> + <area>
      animationStage.innerHTML = `
        <div class="py-4 text-light text-opacity-75">
          <i class="bi bi-snow fs-1 text-info d-block mb-2"></i>
          <p class="mb-1 fw-semibold">Zona Membrului 3 (<code>snow.gif</code> + Image Map)</p>
          <p class="small mb-0">Aici va fi afișată animația cu ninsoare și zonele clicabile (stea, globuri, sac).</p>
        </div>
      `;
      sceneCaption.classList.add('d-none');

      if (window.AudioController) {
        window.AudioController.playTrack('track3');
      }
    });
  }
});
