// Option C: small progressive enhancements. The page works without this file.
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Text reveals: only hidden when .js is set and motion is allowed (see styles.css).
  var reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
    // Backup for any observer miss: reveal everything at or above the fold edge.
    var ticking = false;
    var sweep = function () {
      ticking = false;
      reveals.forEach(function (el) {
        if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('is-in');
        }
      });
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(sweep); }
    }, { passive: true });
    window.addEventListener('load', function () { window.setTimeout(sweep, 1200); });
  }

  // Sermon dialog: build the <video> on open, remove it on close, return focus to the trigger.
  var dialog = document.getElementById('sermon-dialog');
  var stage = dialog && dialog.querySelector('[data-sermon-stage]');
  var lastTrigger = null;

  function openSermon(trigger) {
    if (!dialog || typeof dialog.showModal !== 'function') return false;
    lastTrigger = trigger;
    var video = document.createElement('video');
    video.src = '../assets/video/worship-loop-blue.mp4';
    video.poster = '../assets/video/worship-loop-blue-poster.webp';
    video.muted = true;
    video.controls = true;
    video.playsInline = true;
    video.loop = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('aria-label', 'Sample video: silhouetted crowd facing a stage filled with hazy blue light');
    stage.appendChild(video);
    dialog.showModal();
    if (!reduceMotion) {
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
    return true;
  }

  function teardown() {
    if (!stage) return;
    var v = stage.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }
    if (lastTrigger) { lastTrigger.focus(); lastTrigger = null; }
  }

  document.querySelectorAll('[data-sermon-open]').forEach(function (btn) {
    btn.setAttribute('role', 'button');
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.addEventListener('click', function (e) {
      if (openSermon(btn)) e.preventDefault();
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === ' ') { e.preventDefault(); btn.click(); }
    });
  });

  if (dialog) {
    dialog.querySelector('[data-sermon-close]').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('close', teardown);
    // Click on the backdrop closes too.
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  }

  // Visit form: preview only, nothing is sent.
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
