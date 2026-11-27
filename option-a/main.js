/* Option A "Gather": small progressive enhancements. The page works fully without this file. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Hero loop ----------
     Plays only when motion is allowed, with a pause toggle at every width. From 1920px the CSS
     frames the film at 1600px wide inside a dusk sky, so the 1280px source never stretches far.
     Pausing also stops the slow push-in on the film (the .is-paused class). */
  var hero = document.querySelector('.hero');
  var video = document.querySelector('.hero__video');
  var toggle = document.querySelector('.hero__toggle');
  var label = toggle && toggle.querySelector('.hero__toggle-label');
  var userPaused = false;

  function setToggle(paused) {
    if (!toggle) return;
    toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
    label.textContent = paused ? 'Play background video' : 'Pause background video';
    if (hero) hero.classList.toggle('is-paused', paused);
  }

  function tryPlay() {
    if (!video || userPaused || reduceMotion.matches) return;
    var p = video.play();
    if (p && p.catch) p.catch(function () { setToggle(true); });
  }

  function onChange(mq, fn) {
    if (mq.addEventListener) mq.addEventListener('change', fn);
    else if (mq.addListener) mq.addListener(fn);
  }

  if (video && toggle) {
    if (reduceMotion.matches) userPaused = true;
    toggle.hidden = false;
    setToggle(userPaused);
    tryPlay();

    toggle.addEventListener('click', function () {
      if (video.paused) {
        userPaused = false;
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
        setToggle(false);
      } else {
        userPaused = true;
        video.pause();
        setToggle(true);
      }
    });

    onChange(reduceMotion, function (e) {
      if (e.matches) { userPaused = true; video.pause(); setToggle(true); }
    });

    /* Save battery: pause while the hero is off screen */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) tryPlay();
          else if (!video.paused) video.pause();
        });
      }, { threshold: 0.05 }).observe(video);
    }
  }

  /* ---------- Header state on scroll ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Photo bands scale in as they arrive (the only scroll motion) ---------- */
  var revealables = document.querySelectorAll('.band');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Sermon dialog: build the <video> on open, remove it on close ---------- */
  var dialog = document.getElementById('sermon-dialog');
  var opener = document.querySelector('[data-open-sermon]');
  var player = dialog && dialog.querySelector('[data-player]');

  if (dialog && opener && typeof dialog.showModal === 'function') {
    opener.setAttribute('aria-haspopup', 'dialog');
    opener.addEventListener('click', function (e) {
      e.preventDefault();
      var v = document.createElement('video');
      v.src = '../assets/video/worship-loop-blue.mp4';
      v.poster = '../assets/video/worship-loop-blue-poster.webp';
      v.muted = true;
      v.controls = true;
      v.playsInline = true;
      v.loop = true;
      v.setAttribute('aria-label', 'Sample video: silhouetted crowd facing a stage filled with hazy light');
      player.appendChild(v);
      dialog.showModal();
      if (!reduceMotion.matches) {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      }
    });

    dialog.addEventListener('close', function () {
      var v = player.querySelector('video');
      if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }
      opener.focus();
    });

    /* Click on the backdrop closes too */
    dialog.addEventListener('click', function (e) {
      if (e.target !== dialog) return;
      var r = dialog.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dialog.close();
    });
  }

  /* ---------- Visit form: preview only ---------- */
  var form = document.querySelector('[data-visit-form]');
  if (form) {
    var status = form.querySelector('[data-form-status]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      window.setTimeout(function () { status.textContent = 'Preview only. Nothing was sent.'; }, 50);
    });
  }
})();
