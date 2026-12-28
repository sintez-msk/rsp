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
    var bulbs = theme === 'v2'
      ? ['#d4ae91', '#c9bedc', '#e2c2a8', '#b9a6d6', '#d4ae91', '#c9bedc', '#e2c2a8', '#b9a6d6', '#d4ae91', '#c9bedc']
      : ['#e8c36a', '#c45c52', '#5b8a6c', '#e8c36a', '#c45c52', '#5b8a6c', '#e8c36a', '#c45c52', '#5b8a6c', '#e8c36a'];
    var lights = '';
    for (var i = 0; i < bulbs.length; i++) {
      lights += '<i style="background:' + bulbs[i] + ';color:' + bulbs[i] + '"></i>';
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

  var garland = el(garlandSvg(isV2 ? 'v2' : 'classic'));

  if (isV2) {
    var site = document.querySelector('.site');
    if (site) site.insertBefore(garland, site.firstChild);
    var introCopy = document.querySelector('.intro > div');
    if (introCopy && !introCopy.querySelector('.ny-greeting')) {
      introCopy.appendChild(el(
        '<p class="ny-greeting"><span class="ny-flake" aria-hidden="true">❄</span>' +
        'С Новым годом. Пусть встречи будут тёплыми.</p>'
      ));
    }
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
        r: 1.4 + Math.random() * 2.8,
        s: 0.35 + Math.random() * 0.95,
        w: 0.4 + Math.random() * 0.8,
        a: 0.55 + Math.random() * 0.4,
        cool: Math.random() > 0.45,
        p: Math.random() * Math.PI * 2
      });
    }
  }

  function draw() {
    if (!running) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.p += 0.012;
      f.y += f.s;
      f.x += Math.sin(f.p) * f.w;
      if (f.y > window.innerHeight + 6) {
        f.y = -6;
        f.x = Math.random() * window.innerWidth;
      }
      if (f.x > window.innerWidth + 6) f.x = -6;
      if (f.x < -6) f.x = window.innerWidth + 6;
      ctx.beginPath();
      ctx.fillStyle = f.cool
        ? 'rgba(168,190,210,' + (f.a * 0.85) + ')'
        : 'rgba(255,255,255,' + f.a + ')';
      ctx.shadowColor = 'rgba(80,105,130,0.4)';
      ctx.shadowBlur = 4;
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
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
