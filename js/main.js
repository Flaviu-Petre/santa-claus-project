/**
 * - Member 1: Button 1 (santa_tree.gif + track1.mp3)
 * - Member 2: Button 2 (reindeer.gif + track2.mp3) 
 * - Member 3: Button 3 (snow.gif + track3.mp3 + Image Map)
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

    sceneTitle.textContent = 'Santa Claus and the Reindeer – The Flying Sleigh';
    sceneBadge.textContent = 'Member 2 • Animation & Audio 2';
    sceneBadge.className = 'badge rounded-pill text-bg-danger';
    animationStage.classList.add('has-scene');

    animationStage.innerHTML = '';

    const img = document.createElement('img');
    img.alt = 'GIMP animation: Santa Claus in a sleigh pulled by reindeer';
    img.width = 800;
    img.height = 450;
    img.className = 'img-fluid snow-map-image shadow';
    img.setAttribute('usemap', '#reindeer-map');
    img.dataset.baseWidth = '800';

    img.onload = () => {
      if (!img.isConnected) return;

      sceneCaption.innerHTML =
        '<i class="bi bi-hand-index-thumb-fill text-warning me-1"></i>' +
        'Click the <strong>moon</strong>, <strong>sleigh</strong>, <strong>sky</strong> or <strong>snow</strong>.';
      sceneCaption.classList.remove('d-none');
    };

    img.onerror = () => {
      if (!img.isConnected) return;

      animationStage.innerHTML = `
        <div class="svg-preview-stage" role="img" aria-label="SVG preview: Santa's sleigh and the reindeer">
          <div class="svg-flying-group">
            <img src="assets/svg/sleigh.svg" alt="Santa's sleigh (SVG)" class="svg-sleigh" />
            <img src="assets/svg/reindeer.svg" alt="Santa's reindeer (SVG)" class="svg-reindeer" />
          </div>
        </div>
      `;

      sceneCaption.innerHTML =
        '<i class="bi bi-info-circle-fill text-warning me-1"></i>' +
        'SVG preview mode (<code>sleigh.svg</code> + <code>reindeer.svg</code>). ' +
        'Once you add <code>assets/images/reindeer.gif</code> exported from GIMP, it will be shown here automatically.';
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

    sceneTitle.textContent = 'Santa Claus and the Decorated Tree';
    sceneBadge.textContent = 'Member 1 • Animation & Audio 1';
    sceneBadge.className = 'badge rounded-pill text-bg-success';
    animationStage.classList.add('has-scene');
    animationStage.innerHTML = '';
    sceneCaption.classList.add('d-none');

    const img = document.createElement('img');
    img.alt = 'GIMP animation: Santa Claus next to a tree decorated with lights';
    img.width = 800;
    img.height = 400;
    img.className = 'img-fluid snow-map-image shadow';
    img.setAttribute('usemap', '#tree-map');
    img.dataset.baseWidth = '800';

    img.onload = () => {
      if (!img.isConnected) return;

      sceneCaption.innerHTML =
        '<i class="bi bi-hand-index-thumb-fill text-warning me-1"></i>' +
        'Click the <strong>star</strong>, <strong>tree</strong> or <strong>presents</strong>.';
      sceneCaption.classList.remove('d-none');
    };

    img.onerror = () => {
      if (!img.isConnected) return;

      animationStage.innerHTML = `
        <div class="py-4 text-light text-opacity-75">
          <i class="bi bi-exclamation-triangle-fill fs-1 text-warning d-block mb-2"></i>
          <p class="mb-0 fw-semibold">Could not load <code>assets/images/santa_tree.gif</code>.</p>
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
      text: 'The star on top of the tree recalls the Star of Bethlehem, which guided the Magi.'
    },
    ornament: {
      icon: 'bi-circle-fill',
      text: 'Ornaments decorate the Christmas tree. At first, apples and nuts were hung on the trees; they were later replaced by glass baubles.'
    },
    sack: {
      icon: 'bi-gift-fill',
      text: 'In his sack, Santa Claus carries presents for children all over the world.'
    },
    tree: {
      icon: 'bi-tree-fill',
      text: 'The Christmas tree stays green all year, which is why people see it as a symbol of life.'
    },
    trunk: {
      icon: 'bi-tree-fill',
      text: 'The tree trunk. Presents are placed under the tree on Christmas night.'
    },
    gift: {
      icon: 'bi-gift-fill',
      text: 'Presents are left under the tree and opened on Christmas morning.'
    },
    moon: {
      icon: 'bi-moon-stars-fill',
      text: 'The full moon lights the way for Santa Claus on Christmas Eve.'
    },
    sleigh: {
      icon: 'bi-stars',
      text: 'Santa Claus flies in a sleigh pulled by reindeer and hands out presents all over the world. The lead reindeer has a red nose!'
    },
    sky: {
      icon: 'bi-stars',
      text: 'The starry Christmas sky. They say the stars help Santa Claus find his way.'
    },
    snow: {
      icon: 'bi-snow',
      text: 'Snow on the hills. It is not a real Christmas without snow :)'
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

    sceneTitle.textContent = 'Snowfall, Ornaments and Image Map';
    sceneBadge.textContent = 'Member 3 • Image Map & Audio 3';
    sceneBadge.className = 'badge rounded-pill text-bg-info';
    animationStage.classList.add('has-scene');
    animationStage.innerHTML = '';
    sceneCaption.classList.add('d-none');

    const img = document.createElement('img');
    img.alt = 'Tree decorated with a star and ornaments, next to Santa\'s sack, under falling snow';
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
        'Click the <strong>star</strong>, the <strong>ornaments</strong> or <strong>Santa\'s sack</strong>.' +
        (isGif ? '' : ' (Static SVG preview: <code>assets/images/snow.gif</code> is missing.)');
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
