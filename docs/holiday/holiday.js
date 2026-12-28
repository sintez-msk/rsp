(function () {
  var cfg = window.RSP_HOLIDAY || {};
  if (!cfg.enabled) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isV2 = !!document.querySelector('.site');
  var body = document.body;
  body.classList.add('ny-on', isV2 ? 'ny-v2' : 'ny-classic');

  function el(html) {
    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    return wrap.firstElementChild;
  }

  function garlandSvg(theme) {
    var pine = theme === 'v2' ? '#7a6b96' : '#2f5a40';
    var pineDark = theme === 'v2' ? '#5c5074' : '#244833';
    var wire = theme === 'v2' ? '#b7a8cc' : '#8a7354';
    var bulbs = [
      '#ff3b3b', '#ffb703', '#2ecc71', '#3d8bfd', '#c77dff', '#ff7a59',
      '#ffe066', '#20c997', '#ff5da2', '#7bdff2', '#f94144', '#90be6d',
      '#ff9f1c', '#4cc9f0', '#f72585', '#80ed99'
    ];
    var lights = '';
    for (var i = 0; i < bulbs.length; i++) {
      lights += '<i style="background:' + bulbs[i] + ';color:' + bulbs[i] + ';animation-delay:' + ((i % 5) * 0.18) + 's"></i>';
    }
    return (
      '<div class="ny-garland ny-layer" aria-hidden="true">' +
        '<svg viewBox="0 0 1100 58" preserveAspectRatio="none">' +
          '<g fill="' + pine + '">' +
            '<path d="M0 0h150c-18 16-46 28-78 30C40 32 16 22 0 10V0z"/>' +
            '<path d="M1100 0H950c18 16 46 28 78 30 32 2 56-8 72-20V0z"/>' +
          '</g>' +
          '<g fill="' + pineDark + '" opacity=".85">' +
            '<path d="M18 0c22 10 40 24 48 40-20-6-40-18-52-34L18 0z"/>' +
            '<path d="M1082 0c-22 10-40 24-48 40 20-6 40-18 52-34L1082 0z"/>' +
          '</g>' +
          '<path d="M70 16c160 24 320 24 480 8 160-16 300-12 480 12" fill="none" stroke="' + wire + '" stroke-width="1.6"/>' +
        '</svg>' +
        '<div class="ny-lights">' + lights + '</div>' +
      '</div>'
    );
  }

  function treeHtml() {
    var bulbs = [
      [38, 52, '#ff3b3b'], [62, 50, '#ffd166'], [50, 64, '#3d8bfd'],
      [28, 78, '#2ecc71'], [50, 80, '#ff5da2'], [72, 78, '#ff9f1c'],
      [22, 104, '#c77dff'], [40, 108, '#7bdff2'], [60, 108, '#f94144'], [78, 104, '#80ed99'],
      [18, 130, '#ffe066'], [36, 134, '#ff7a59'], [54, 136, '#4cc9f0'], [72, 134, '#f72585'], [86, 128, '#90be6d']
    ];
    var lights = '';
    for (var i = 0; i < bulbs.length; i++) {
      lights += '<circle class="ny-tree-bulb" cx="' + bulbs[i][0] + '" cy="' + bulbs[i][1] +
        '" r="3.1" fill="' + bulbs[i][2] + '" style="animation-delay:' + ((i % 6) * 0.16) + 's"/>';
    }
    return (
      '<div class="ny-tree ny-layer" aria-hidden="true">' +
        '<svg viewBox="0 0 104 168">' +
          '<polygon points="52,8 58,22 73,22 61,31 66,46 52,37 38,46 43,31 31,22 46,22" fill="#ffd166"/>' +
          '<polygon points="52,28 78,68 26,68" fill="#2f8a4e"/>' +
          '<polygon points="52,48 86,98 18,98" fill="#267a43"/>' +
          '<polygon points="52,72 94,138 10,138" fill="#1f6b3a"/>' +
          '<rect x="45" y="136" width="14" height="22" rx="2" fill="#8a5a32"/>' +
          '<ellipse cx="52" cy="158" rx="28" ry="6" fill="#e8f1f6"/>' +
          lights +
        '</svg>' +
      '</div>'
    );
  }

  var garland = el(garlandSvg(isV2 ? 'v2' : 'classic'));
  var tree = el(treeHtml());

  if (isV2) {
    var site = document.querySelector('.site');
    if (site) site.insertBefore(garland, site.firstChild);
    var intro = document.querySelector('.intro');
    var introCopy = document.querySelector('.intro > div');
    if (introCopy && !introCopy.querySelector('.ny-greeting')) {
      introCopy.appendChild(el(
        '<p class="ny-greeting"><span class="ny-flake" aria-hidden="true">❄</span>' +
        'С Новым годом. Пусть встречи будут тёплыми.</p>'
      ));
    }
    if (intro) intro.appendChild(tree);
  } else {
    var wrap = document.querySelector('.wrap');
    if (wrap) wrap.insertBefore(garland, wrap.firstChild);
    var header = document.querySelector('header.page-header');
    var title = header && header.querySelector('h1');
    if (header && title && !header.querySelector('.ny-greeting')) {
      title.insertAdjacentElement('afterend', el(
        '<p class="ny-greeting"><span class="ny-flake" aria-hidden="true">❄</span>' +
        'С Новым годом. Пусть встречи будут тёплыми.</p>'
      ));
    }
    if (header) header.appendChild(tree);
  }

  if (reduceMotion) return;

  var layer = document.createElement('div');
  layer.className = 'ny-snow';
  layer.setAttribute('aria-hidden', 'true');
  body.appendChild(layer);

  function startSnowfall() {
    var glyphs = ['❄', '❅', '❆', '✦', '·'];
    var count = window.innerWidth < 720 ? 14 : 26;
    layer.innerHTML = '';
    for (var i = 0; i < count; i++) {
      var flake = document.createElement('span');
      var size = 10 + Math.random() * 16;
      var duration = 9 + Math.random() * 14;
      flake.className = 'ny-snowflake';
      flake.textContent = glyphs[i % glyphs.length];
      flake.style.left = (Math.random() * 100) + '%';
      flake.style.fontSize = size + 'px';
      flake.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
      flake.style.animationDuration = duration + 's';
      flake.style.animationDelay = (-Math.random() * duration) + 's';
      flake.style.opacity = String(0.72 + Math.random() * 0.28);
      layer.appendChild(flake);
    }
  }

  startSnowfall();
  window.addEventListener('resize', startSnowfall);
})();
