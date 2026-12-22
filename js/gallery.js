/* ==========================================================================
   LUMIRA - gallery.js
   Accessible lightbox for the demo gallery + subtle pointer drift on photos.
   ========================================================================== */
(function () {
  'use strict';

  var FALLBACK = new URL('assets/images/fallback.svg', document.baseURI).href;

  function toFa(value) {
    return String(value).replace(/\d/g, function (d) {
      return '۰۱۲۳۴۵۶۷۸۹'.charAt(Number(d));
    });
  }

  function initGallery() {
    var dialog = document.getElementById('lightbox');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    var imgEl = document.getElementById('lightbox-img');
    var titleEl = document.getElementById('lightbox-title');
    var countEl = document.getElementById('lightbox-count');
    var closeBtn = dialog.querySelector('[data-lightbox-close]');
    var prevBtn = dialog.querySelector('[data-lightbox-prev]');
    var nextBtn = dialog.querySelector('[data-lightbox-next]');
    var inner = dialog.querySelector('.lightbox__inner');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    var items = Array.prototype.slice
      .call(document.querySelectorAll('.gallery__item[data-lightbox-index]'))
      .map(function (btn) {
        return {
          button: btn,
          img: btn.querySelector('img'),
          title: btn.getAttribute('data-gallery-title') || 'تصویر گالری',
          index: parseInt(btn.getAttribute('data-lightbox-index'), 10) || 0
        };
      })
      .sort(function (a, b) { return a.index - b.index; });

    if (!items.length || !imgEl || !titleEl || !countEl) return;

    var current = 0;
    var lastFocus = null;

    function sourceOf(item) {
      if (!item.img) return FALLBACK;
      var src = item.img.currentSrc || item.img.src;
      return src || FALLBACK;
    }

    function preload(offset) {
      var neighbor = items[(current + offset + items.length) % items.length];
      if (!neighbor) return;
      var pre = new Image();
      pre.src = sourceOf(neighbor);
    }

    function render(nextIndex) {
      current = ((nextIndex % items.length) + items.length) % items.length;
      var item = items[current];

      imgEl.classList.remove('is-fallback');
      delete imgEl.dataset.fallback;
      imgEl.src = sourceOf(item);
      imgEl.alt = item.img ? item.img.alt : item.title;
      titleEl.textContent = item.title;
      countEl.textContent = toFa(current + 1) + ' از ' + toFa(items.length);
      dialog.setAttribute('aria-label', 'نمایش تصویر گالری: ' + item.title);

      if (typeof imgEl.animate === 'function' && !reduceMotion.matches) {
        imgEl.animate(
          [{ opacity: 0.25 }, { opacity: 1 }],
          { duration: 280, easing: 'ease-out' }
        );
      }

      preload(1);
      preload(-1);
    }

    function open(index, trigger) {
      lastFocus = trigger || document.activeElement;
      render(index);
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
        document.documentElement.classList.add('is-locked');
      }
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function close() {
      if (dialog.open) dialog.close();
    }

    dialog.addEventListener('close', function () {
      document.documentElement.classList.toggle('is-locked', !!document.querySelector('dialog[open]'));
      imgEl.src = FALLBACK;
      imgEl.alt = '';
      var target = lastFocus;
      lastFocus = null;
      if (target && document.contains(target) && typeof target.focus === 'function') {
        target.focus({ preventScroll: true });
      }
    });

    dialog.addEventListener('cancel', function (event) {
      event.preventDefault();
      close();
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) close();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', close);
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', function () { render(current - 1); });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () { render(current + 1); });
    }

    /* RTL keyboard model: ArrowLeft → next photo, ArrowRight → previous photo. */
    dialog.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        render(current + 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        render(current - 1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        render(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        render(items.length - 1);
      }
    });

    /* Swipe / drag on the photo area. */
    var drag = null;
    if (inner) {
      inner.addEventListener('pointerdown', function (event) {
        if (event.target.closest('button')) return;
        if (event.button !== undefined && event.button !== 0) return;
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      });
      inner.addEventListener('pointerup', function (event) {
        if (!drag || event.pointerId !== drag.id) return;
        var dx = event.clientX - drag.x;
        var dy = event.clientY - drag.y;
        drag = null;
        if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          render(dx < 0 ? current + 1 : current - 1);
        }
      });
      inner.addEventListener('pointercancel', function () { drag = null; });
      inner.addEventListener('pointerleave', function () { drag = null; });

      /* Clicking the dark space around the photo closes the lightbox. */
      inner.addEventListener('click', function (event) {
        if (event.target.closest('.lightbox__figure, button')) return;
        close();
      });
    }

    function openerIndex(el) {
      if (!el) return 0;
      if (el.hasAttribute('data-lightbox-index')) {
        return parseInt(el.getAttribute('data-lightbox-index'), 10) || 0;
      }
      return parseInt(el.getAttribute('data-lightbox-open'), 10) || 0;
    }

    document.querySelectorAll('.gallery__item[data-lightbox-index], [data-lightbox-open]').forEach(function (el) {
      el.addEventListener('click', function () {
        open(openerIndex(el), el);
      });
    });

    /* Subtle pointer drift on the mosaic photos (fine pointers, motion welcome). */
    if (finePointer.matches || typeof finePointer.addEventListener === 'function') {
      items.forEach(function (item) {
        var btn = item.button;
        var img = item.img;
        if (!img) return;

        btn.addEventListener('pointerenter', function (event) {
          if (event.pointerType !== 'mouse' || !finePointer.matches || reduceMotion.matches) return;
          img.style.transitionDuration = '320ms';
        });
        btn.addEventListener('pointermove', function (event) {
          if (event.pointerType !== 'mouse' || !finePointer.matches || reduceMotion.matches) return;
          var rect = btn.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var nx = (event.clientX - rect.left) / rect.width - 0.5;
          var ny = (event.clientY - rect.top) / rect.height - 0.5;
          var x = (-nx * 12).toFixed(1);
          var y = (-ny * 9).toFixed(1);
          img.style.transitionDuration = '180ms';
          img.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0) scale(1.05)';
        });
        btn.addEventListener('pointerleave', function () {
          img.style.transform = '';
          img.style.transitionDuration = '';
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }
})();
