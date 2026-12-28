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

  var canvas = document.createElement('canvas');
  canvas.className = 'ny-snow';
  canvas.setAttribute('aria-hidden', 'true');
  body.appendChild(canvas);

  var ctx = canvas.getContext('2d');
  var flakes = [];
  var running = true;
  var raf = 0;

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeFlakes() {
    var count = window.innerWidth < 720 ? 36 : 70;
    flakes = [];
    for (var i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: 13 + Math.random() * 14,
        glyph: ['❄', '❅', '❆'][i % 3],
        s: 0.35 + Math.random() * 0.95,
        w: 0.4 + Math.random() * 0.8,
        a: 0.7 + Math.random() * 0.28,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.025,
        p: Math.random() * Math.PI * 2
      });
    }
  }

  function drawSnowflake(f) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    ctx.font = f.size + 'px "Segoe UI Symbol", "Segoe UI", "Noto Sans Symbols", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(90, 120, 150, 0.45)';
    ctx.shadowBlur = 3;
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(170, 195, 215,' + (f.a * 0.55) + ')';
    ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')';
    ctx.strokeText(f.glyph, 0, 0);
    ctx.fillText(f.glyph, 0, 0);
    ctx.restore();
  }

  function draw() {
    if (!running) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.p += 0.012;
      f.rot += f.spin;
      f.y += f.s;
      f.x += Math.sin(f.p) * f.w;
      if (f.y > window.innerHeight + 12) {
        f.y = -12;
        f.x = Math.random() * window.innerWidth;
      }
      if (f.x > window.innerWidth + 12) f.x = -12;
      if (f.x < -12) f.x = window.innerWidth + 12;
      drawSnowflake(f);
    }
    ctx.shadowBlur = 0;
    raf = window.requestAnimationFrame(draw);
  }

  function start() {
    if (running && raf) return;
    running = true;
    draw();
  }

  function stop() {
    running = false;
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  resize();
  makeFlakes();
  start();

  window.addEventListener('resize', function () {
    resize();
    makeFlakes();
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });
})();
