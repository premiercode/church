/* Option B "Front porch": small progressive enhancements. The page works without this file. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Hand-drawn lines draw in as they come into view (skipped under reduced motion). */
  var doodles = document.querySelectorAll('.doodle');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    doodles.forEach(function (el) { el.classList.add('is-drawn'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-drawn');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    doodles.forEach(function (el) { io.observe(el); });
  }

  /* 2. Sermon dialog: create the video on open, remove it on close, return focus. */
  var dialog = document.getElementById('sermon-dialog');
  var slot = dialog && dialog.querySelector('[data-sermon-slot]');
  var lastTrigger = null;

  if (dialog && typeof dialog.showModal === 'function') {
    document.querySelectorAll('[data-sermon-open]').forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        lastTrigger = trigger;
        var video = document.createElement('video');
        video.src = '../assets/video/worship-loop-blue.mp4';
        video.poster = '../assets/video/worship-loop-blue-poster.webp';
        video.muted = true;
        video.controls = true;
        video.playsInline = true;
        video.loop = true;
        video.setAttribute('playsinline', '');
        video.setAttribute('aria-label', 'Sample video: silhouetted crowd facing a stage filled with hazy light');
        if (!reduceMotion) { video.autoplay = true; }
        slot.appendChild(video);
        dialog.showModal();
        dialog.querySelector('[data-sermon-close]').focus();
      });
    });

    dialog.querySelector('[data-sermon-close]').addEventListener('click', function () {
      dialog.close();
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) {
        var r = dialog.getBoundingClientRect();
        var inside = event.clientX >= r.left && event.clientX <= r.right && event.clientY >= r.top && event.clientY <= r.bottom;
        if (!inside) { dialog.close(); }
      }
    });

    dialog.addEventListener('close', function () {
      var video = slot.querySelector('video');
      if (video) {
        video.pause();
        video.removeAttribute('src');
        video.load();
        video.remove();
      }
      if (lastTrigger) { lastTrigger.focus(); }
    });
  }

  /* 3. Visit form: preview only, nothing is sent. */
  var form = document.querySelector('[data-visit-form]');
  if (form) {
    var status = form.querySelector('[data-form-status]');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      status.textContent = '';
      window.setTimeout(function () {
        status.textContent = 'Preview only. Nothing was sent.';
      }, 50);
    });
  }
})();
