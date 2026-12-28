/* Before/after comparison slider.
   Drag anywhere on the image, or focus the handle and use arrow keys
   (Shift = 10%). Updates the CSS variable --pos that drives the clip-path. */
(function () {
  'use strict';

  document.querySelectorAll('.ba').forEach(function (el) {
    var handle = el.querySelector('.ba-handle');
    if (!handle) return;

    var pos = 50;
    var dragging = false;
    var pointerId = null;

    function clamp(n) {
      return Math.max(0, Math.min(100, n));
    }

    function set(n) {
      pos = clamp(n);
      el.style.setProperty('--pos', pos + '%');
      handle.setAttribute('aria-valuenow', String(Math.round(pos)));
      handle.setAttribute('aria-valuetext', Math.round(pos) + '%');
    }

    function fromPointer(e) {
      var r = el.getBoundingClientRect();
      if (r.width) set(((e.clientX - r.left) / r.width) * 100);
    }

    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      dragging = true;
      pointerId = e.pointerId;
      el.classList.add('is-dragging', 'is-touched');
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
      fromPointer(e);
    });

    el.addEventListener('pointermove', function (e) {
      if (dragging) fromPointer(e);
    });

    function end() {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('is-dragging');
      try { el.releasePointerCapture(pointerId); } catch (_) {}
    }

    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);

    handle.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 10 : 2;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        set(pos - step);
        e.preventDefault();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        set(pos + step);
        e.preventDefault();
      } else if (e.key === 'Home') {
        set(0);
        e.preventDefault();
      } else if (e.key === 'End') {
        set(100);
        e.preventDefault();
      }
    });

    set(pos);
  });
})();
