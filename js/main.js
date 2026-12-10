/**
 * - Membru 1: Butonul 1 (santa_tree.gif + track1.mp3)
 * - Membru 2: Butonul 2 (reindeer.gif + track2.mp3) 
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

  function setActiveButton(activeBtn) {
    allSceneButtons.forEach((btn) => {
      const isCurrent = btn === activeBtn;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
  }

  function loadReindeerScene() {
    setActiveButton(btnScene2);

    sceneTitle.textContent = 'Moș Crăciun cu Renii – Sania Zburătoare';
    sceneBadge.textContent = 'Membru 2 • Animație & Audio 2';
    sceneBadge.className = 'badge rounded-pill text-bg-danger';
    animationStage.classList.add('has-scene');

    animationStage.innerHTML = '';

    const img = document.createElement('img');
    img.alt = 'Animație GIMP: Moș Crăciun în sanie trasă de reni';
    img.width = 800;
    img.height = 450;
    img.className = 'img-fluid snow-map-image shadow';
    img.setAttribute('usemap', '#reindeer-map');
    img.dataset.baseWidth = '800';

    img.onload = () => {
      if (!img.isConnected) return;

      sceneCaption.innerHTML =
        '<i class="bi bi-hand-index-thumb-fill text-warning me-1"></i>' +
        'Apasa pe <strong>luna</strong>, <strong>sanie</strong>, <strong>cer</strong> sau <strong>zapada</strong>.';
      sceneCaption.classList.remove('d-none');
    };

    img.onerror = () => {
      if (!img.isConnected) return;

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

    img.src = 'assets/images/reindeer.gif';
    animationStage.appendChild(img);
    watchMapImage(img);

    if (window.AudioController) {
      window.AudioController.playTrack('track2');
    }
  }

  if (btnScene2) {
    btnScene2.addEventListener('click', loadReindeerScene);
  }

  function loadTreeScene() {
    setActiveButton(btnScene1);

    sceneTitle.textContent = 'Moș Crăciun și Bradul Împodobit';
    sceneBadge.textContent = 'Membru 1 • Animație & Audio 1';
    sceneBadge.className = 'badge rounded-pill text-bg-success';
    animationStage.classList.add('has-scene');
    animationStage.innerHTML = '';
    sceneCaption.classList.add('d-none');

    const img = document.createElement('img');
    img.alt = 'Animație GIMP: Moș Crăciun lângă bradul împodobit cu luminițe';
    img.width = 800;
    img.height = 400;
    img.className = 'img-fluid snow-map-image shadow';
    img.setAttribute('usemap', '#tree-map');
    img.dataset.baseWidth = '800';

    img.onload = () => {
      if (!img.isConnected) return;

      sceneCaption.innerHTML =
        '<i class="bi bi-hand-index-thumb-fill text-warning me-1"></i>' +
        'Apasa pe <strong>stea</strong>, <strong>brad</strong> sau <strong>cadouri</strong>.';
      sceneCaption.classList.remove('d-none');
    };

    img.onerror = () => {
      if (!img.isConnected) return;

      animationStage.innerHTML = `
        <div class="py-4 text-light text-opacity-75">
          <i class="bi bi-exclamation-triangle-fill fs-1 text-warning d-block mb-2"></i>
          <p class="mb-0 fw-semibold">Nu s-a putut încărca <code>assets/images/santa_tree.gif</code>.</p>
        </div>
      `;
    };

    img.src = 'assets/images/santa_tree.gif';
    animationStage.appendChild(img);
    watchMapImage(img);

    if (window.AudioController) {
      window.AudioController.playTrack('track1');
    }
  }

  if (btnScene1) {
    btnScene1.addEventListener('click', loadTreeScene);
  }

  const SNOW_GIF = 'assets/images/snow.gif';
  const SNOW_STILL = 'assets/svg/snow_scene.svg';
  const SNOW_WIDTH = 700;
  const SNOW_HEIGHT = 394;

  const mapAreas = Array.from(document.querySelectorAll('map area'));
  const mapModal = document.getElementById('map-modal');
  const mapModalIcon = document.getElementById('map-modal-icon');
  const mapModalTitle = document.getElementById('map-modal-title');
  const mapModalText = document.getElementById('map-modal-text');

  const MAP_INFO = {
    star: {
      icon: 'bi-star-fill',
      text: 'Steaua din vârful bradului amintește de Steaua din Betleem, care i-a călăuzit pe magi.'
    },
    ornament: {
      icon: 'bi-circle-fill',
      text: 'Globurile împodobesc bradul de Crăciun. La început, în pomi se atârnau mere și nuci, înlocuite mai târziu de globuri din sticlă.'
    },
    sack: {
      icon: 'bi-gift-fill',
      text: 'În sacul său, Moș Crăciun poartă cadourile pentru copiii din întreaga lume.'
    },
    tree: {
      icon: 'bi-tree-fill',
      text: 'Bradul de Craciun e verde tot anul, de aceea oamenii il considera simbol al vietii.'
    },
    trunk: {
      icon: 'bi-tree-fill',
      text: 'Trunchiul bradului. Sub brad se pun cadourile in noaptea de Craciun.'
    },
    gift: {
      icon: 'bi-gift-fill',
      text: 'Cadourile se lasa sub brad si se deschid in dimineata de Craciun.'
    },
    moon: {
      icon: 'bi-moon-stars-fill',
      text: 'Luna plina lumineaza drumul lui Mos Craciun in noaptea de Ajun.'
    },
    sleigh: {
      icon: 'bi-stars',
      text: 'Mos Craciun zboara cu sania trasa de reni si imparte cadouri in toata lumea. Renul din fata are nasul rosu!'
    },
    sky: {
      icon: 'bi-stars',
      text: 'Cerul instelat de Craciun. Se spune ca stelele il ajuta pe Mos Craciun sa gaseasca drumul.'
    },
    snow: {
      icon: 'bi-snow',
      text: 'Zapada de pe dealuri. Fara zapada nu e Craciun adevarat :)'
    }
  };

  mapAreas.forEach((area) => {
    area.dataset.baseCoords = area.getAttribute('coords');

    area.addEventListener('click', (event) => {
      event.preventDefault();
      const info = MAP_INFO[area.dataset.object];
      if (!info) return;

      mapModalIcon.className = `bi ${info.icon} text-warning`;
      mapModalTitle.textContent = area.title;
      mapModalText.textContent = info.text;
      bootstrap.Modal.getOrCreateInstance(mapModal).show();
    });
  });

  function scaleImageMap(img) {
    const baseWidth = Number(img.dataset.baseWidth);
    const mapName = (img.getAttribute('usemap') || '').replace('#', '');
    const scale = img.clientWidth / baseWidth;
    if (!scale || !mapName) return;

    document.querySelectorAll(`map[name="${mapName}"] area`).forEach((area) => {
      area.coords = area.dataset.baseCoords
        .split(',')
        .map((value) => Math.round(Number(value) * scale))
        .join(',');
    });
  }

  const mapResizeObserver = new ResizeObserver((entries) => {
    entries.forEach((entry) => scaleImageMap(entry.target));
  });

  function watchMapImage(img) {
    mapResizeObserver.disconnect();
    mapResizeObserver.observe(img);
  }

  function loadSnowScene() {
    setActiveButton(btnScene3);

    sceneTitle.textContent = 'Ninsoare, Ornamente și Hartă de Imagini';
    sceneBadge.textContent = 'Membru 3 • Image Map & Audio 3';
    sceneBadge.className = 'badge rounded-pill text-bg-info';
    animationStage.classList.add('has-scene');
    animationStage.innerHTML = '';
    sceneCaption.classList.add('d-none');

    const img = document.createElement('img');
    img.alt = 'Brad împodobit cu stea și globuri, lângă sacul lui Moș Crăciun, sub ninsoare';
    img.width = SNOW_WIDTH;
    img.height = SNOW_HEIGHT;
    img.className = 'img-fluid snow-map-image shadow';
    img.setAttribute('usemap', '#christmas-map');
    img.dataset.baseWidth = String(SNOW_WIDTH);

    img.onload = () => {
      if (!img.isConnected) return;

      const isGif = img.getAttribute('src') === SNOW_GIF;
      sceneCaption.innerHTML =
        '<i class="bi bi-hand-index-thumb-fill text-info me-1"></i>' +
        'Apasă pe <strong>stea</strong>, pe <strong>globuri</strong> sau pe <strong>sacul lui Moș Crăciun</strong>.' +
        (isGif ? '' : ' (Previzualizare statică SVG: lipsește <code>assets/images/snow.gif</code>.)');
      sceneCaption.classList.remove('d-none');
    };

    img.onerror = () => {
      if (!img.isConnected || img.getAttribute('src') !== SNOW_GIF) return;
      img.src = SNOW_STILL;
    };

    img.src = SNOW_GIF;
    animationStage.appendChild(img);

    watchMapImage(img);

    if (window.AudioController) {
      window.AudioController.playTrack('track3');
    }
  }

  if (btnScene3) {
    btnScene3.addEventListener('click', loadSnowScene);
  }
});
