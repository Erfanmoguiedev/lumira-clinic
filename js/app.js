/* ==========================================================================
   LUMIRA - app.js
   Site behaviour: header & nav, smooth anchors, dialogs (service + booking),
   booking validation, toasts, testimonial slider, counters, reveal, back-to-top.
   All clinic data shown by this demo is fictional sample content.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var FALLBACK = new URL('assets/images/fallback.svg', doc.baseURI).href;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var desktopMQ = window.matchMedia('(min-width: 1120px)');
  var toastRegion = doc.getElementById('toast-region');
  var navApi = null;
  var serviceApi = null;
  var bookingApi = null;

  /* ---------- Small helpers ---------- */
  function $(selector, context) {
    return (context || doc).querySelector(selector);
  }

  function $$(selector, context) {
    return Array.prototype.slice.call((context || doc).querySelectorAll(selector));
  }

  function toFa(value) {
    return String(value).replace(/\d/g, function (d) {
      return '۰۱۲۳۴۵۶۷۸۹'.charAt(Number(d));
    });
  }

  function formatNumber(value, decimals) {
    var num = Number(value);
    if (!isFinite(num)) num = 0;
    var fixed = num.toFixed(decimals || 0);
    var parts = fixed.split('.');
    var grouped = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
    return toFa(grouped + (parts[1] ? '٫' + parts[1] : ''));
  }

  function normalizeDigits(value) {
    return String(value)
      .replace(/[۰-۹]/g, function (d) { return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)); })
      .replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); });
  }

  function normalizePhone(raw) {
    var s = normalizeDigits(raw).replace(/[\s\-\u2013\u2014().]/g, '');
    if (s.indexOf('+98') === 0) {
      s = '0' + s.slice(3);
    } else if (s.indexOf('0098') === 0) {
      s = '0' + s.slice(4);
    } else if (s.indexOf('98') === 0 && s.length === 12) {
      s = '0' + s.slice(2);
    } else if (s.indexOf('9') === 0 && s.length === 10) {
      s = '0' + s;
    }
    return s;
  }

  function prefersReduced() {
    return !!(reduceMotion && reduceMotion.matches);
  }

  function restoreFocus(el) {
    if (el && doc.contains(el) && typeof el.focus === 'function' && el.getClientRects().length) {
      el.focus({ preventScroll: true });
      return true;
    }
    var brand = $('.site-header .brand');
    if (brand) brand.focus({ preventScroll: true });
    return false;
  }

  /* ---------- Broken-image fallback ---------- */
  function markFallback(img) {
    if (!img || img.tagName !== 'IMG') return;
    if (img.dataset.fallback === 'true') return;
    var attr = img.getAttribute('src') || '';
    if (!attr || /fallback\.svg$/i.test(attr)) return;
    img.dataset.fallback = 'true';
    img.classList.add('is-fallback');
    img.src = FALLBACK;
  }

  function initImageFallback() {
    doc.addEventListener('error', function (event) {
      if (event.target && event.target.tagName === 'IMG') markFallback(event.target);
    }, true);
    $$('img').forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) markFallback(img);
    });
  }

  /* ---------- Locking, toast host, toasts ---------- */
  function syncLock() {
    var openDialog = doc.querySelector('dialog[open]');
    root.classList.toggle('is-locked', !!openDialog);
    if (toastRegion) {
      var host = toastRegion.parentElement;
      if (host && host.tagName === 'DIALOG' && host !== openDialog) {
        (openDialog || doc.body).appendChild(toastRegion);
      }
    }
  }

  function showToast(message) {
    if (!toastRegion) return;
    var openDialog = doc.querySelector('dialog[open]');
    if (openDialog) {
      if (toastRegion.parentElement !== openDialog) openDialog.appendChild(toastRegion);
    } else if (toastRegion.parentElement !== doc.body) {
      doc.body.appendChild(toastRegion);
    }

    while (toastRegion.children.length >= 2) {
      toastRegion.removeChild(toastRegion.firstElementChild);
    }

    var toast = doc.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastRegion.appendChild(toast);

    requestAnimationFrame(function () {
      requestAnimationFrame(function () { toast.classList.add('is-in'); });
    });

    window.setTimeout(function () {
      toast.classList.remove('is-in');
      toast.classList.add('is-out');
      window.setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 340);
    }, 3600);
  }

  /* ---------- Mobile navigation drawer ---------- */
  function initNav() {
    var toggle = $('.nav-toggle');
    var nav = doc.getElementById('site-menu');
    var backdrop = $('.nav-backdrop');
    var closeBtn = $('.nav__close');
    if (!toggle || !nav) return;

    var menuOpen = false;
    var hideTimer = null;
    var inertTargets = [$('#main'), $('.site-footer'), $('#back-to-top'), $('.skip-link')].filter(Boolean);

    function focusable() {
      return $$('a[href], button:not([disabled])', nav).filter(function (el) {
        return el.getClientRects().length > 0;
      });
    }

    function setInert(state) {
      inertTargets.forEach(function (el) { el.inert = state; });
    }

    function openMenu() {
      if (menuOpen || desktopMQ.matches) return;
      window.clearTimeout(hideTimer);
      menuOpen = true;
      setInert(true);
      if (backdrop) {
        backdrop.hidden = false;
        requestAnimationFrame(function () {
          if (menuOpen && backdrop) backdrop.classList.add('is-open');
        });
      }
      nav.classList.add('is-open');
      root.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'بستن منو');
      requestAnimationFrame(function () {
        if (menuOpen && closeBtn) closeBtn.focus({ preventScroll: true });
      });
    }

    function closeMenu(restore) {
      if (!menuOpen) return;
      menuOpen = false;
      setInert(false);
      nav.classList.remove('is-open');
      root.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'باز کردن منو');
      if (backdrop) {
        backdrop.classList.remove('is-open');
        hideTimer = window.setTimeout(function () {
          if (!menuOpen && backdrop) backdrop.hidden = true;
        }, 360);
      }
      if (restore) {
        toggle.focus({ preventScroll: true });
      }
    }

    toggle.addEventListener('click', function () {
      if (menuOpen) closeMenu(true);
      else openMenu();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () { closeMenu(true); });
    }
    if (backdrop) {
      backdrop.addEventListener('click', function () { closeMenu(true); });
    }

    nav.addEventListener('keydown', function (event) {
      if (!menuOpen) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closeMenu(true);
        return;
      }
      if (event.key !== 'Tab') return;
      var items = focusable();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      var active = doc.activeElement;
      if (event.shiftKey) {
        if (active === first || !nav.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !nav.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    });

    function onBreakpoint() {
      if (desktopMQ.matches && menuOpen) {
        var hadFocus = nav.contains(doc.activeElement);
        closeMenu(false);
        if (hadFocus) {
          var brand = $('.site-header .brand');
          if (brand) brand.focus({ preventScroll: true });
        }
      }
    }
    if (typeof desktopMQ.addEventListener === 'function') desktopMQ.addEventListener('change', onBreakpoint);
    else if (typeof desktopMQ.addListener === 'function') desktopMQ.addListener(onBreakpoint);

    navApi = {
      nav: nav,
      toggle: toggle,
      isOpen: function () { return menuOpen; },
      close: closeMenu
    };
  }

  /* ---------- Smooth anchors ---------- */
  function initAnchors() {
    doc.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a[href]') : null;
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) !== '#' || href === '#') return;
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (typeof event.button === 'number' && event.button !== 0) return;
      var target = doc.getElementById(href.slice(1));
      if (!target) return;

      event.preventDefault();
      if (navApi && navApi.isOpen()) navApi.close(false);

      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView({
        behavior: prefersReduced() ? 'auto' : 'smooth',
        block: 'start'
      });

      try {
        window.history.pushState(null, '', href);
      } catch (err) {
        /* file:// or sandboxed contexts may refuse history updates - scrolling still works */
      }
    });
  }

  /* ---------- Sticky header, active nav, back-to-top ---------- */
  function initScrollUI() {
    var header = doc.getElementById('site-header');
    var topBtn = doc.getElementById('back-to-top');
    var navLinks = $$('.nav__link');
    var sections = $$('main section[id]');
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 640);

      var headerH = header ? header.offsetHeight : 72;
      var probe = y + headerH + Math.min(160, window.innerHeight * 0.28);
      var currentId = '';
      var matched = false;

      for (var i = 0; i < sections.length; i++) {
        var section = sections[i];
        var rect = section.getBoundingClientRect();
        var top = rect.top + y;
        var bottom = top + rect.height;
        if (probe >= top && probe < bottom) {
          currentId = section.id;
          matched = true;
          break;
        }
      }
      if (!matched) {
        if (sections.length) {
          var first = sections[0].getBoundingClientRect();
          var lastSection = sections[sections.length - 1];
          var lastRect = lastSection.getBoundingClientRect();
          var lastBottom = lastRect.bottom + y;
          if (probe < first.top + y) currentId = sections[0].id;
          else if (probe >= lastBottom) currentId = lastSection.id;
        }
      }

      navLinks.forEach(function (link) {
        var isActive = link.getAttribute('href') === '#' + currentId && currentId !== '';
        link.classList.toggle('is-active', isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    window.addEventListener('load', requestUpdate);
    update();

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
      });
    }
  }

  /* ---------- Service dialog ---------- */
  function initServiceDialog() {
    var dialog = doc.getElementById('service-dialog');
    if (!dialog) return;

    var titleEl = doc.getElementById('service-dialog-title');
    var taglineEl = doc.getElementById('service-dialog-tagline');
    var metaEl = doc.getElementById('service-dialog-meta');
    var descEl = doc.getElementById('service-dialog-desc');
    var includesEl = doc.getElementById('service-dialog-includes');
    var suitableEl = doc.getElementById('service-dialog-suitable');
    var aftercareEl = doc.getElementById('service-dialog-aftercare');
    var noteEl = doc.getElementById('service-dialog-note');
    var imgEl = doc.getElementById('service-dialog-img');
    var bookBtn = doc.getElementById('service-dialog-book');
    var state = { id: null, trigger: null, restore: true };

    function addMeta(term, value) {
      var row = doc.createElement('div');
      var dt = doc.createElement('dt');
      var dd = doc.createElement('dd');
      dt.textContent = term;
      dd.textContent = value;
      row.appendChild(dt);
      row.appendChild(dd);
      metaEl.appendChild(row);
    }

    function render(id) {
      var services = window.LUMIRA_SERVICES || {};
      var service = services[id];
      if (!service) return false;

      titleEl.textContent = service.title;
      taglineEl.textContent = service.tagline;
      metaEl.textContent = '';
      addMeta('مدت جلسه', service.duration);
      addMeta('تعرفهٔ نمایشی', service.price);
      descEl.textContent = service.desc;
      includesEl.textContent = '';
      (service.includes || []).forEach(function (line) {
        var li = doc.createElement('li');
        li.textContent = line;
        includesEl.appendChild(li);
      });
      suitableEl.textContent = service.suitable;
      aftercareEl.textContent = service.aftercare;
      noteEl.textContent = service.note;

      imgEl.classList.remove('is-fallback');
      delete imgEl.dataset.fallback;
      imgEl.src = service.image;
      imgEl.alt = service.alt;
      return true;
    }

    function open(id, trigger) {
      if (!render(id)) return;
      state.id = id;
      if (trigger) {
        state.trigger = trigger;
        state.restore = true;
      } else if (!dialog.open) {
        state.trigger = doc.activeElement;
        state.restore = true;
      }
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
      }
      syncLock();
      var closeBtn = $('.modal__close', dialog);
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function requestClose() {
      if (dialog.open) dialog.close();
    }

    dialog.addEventListener('cancel', function (event) {
      event.preventDefault();
      requestClose();
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) requestClose();
    });

    dialog.addEventListener('close', function () {
      syncLock();
      if (state.restore && state.trigger) restoreFocus(state.trigger);
      state.trigger = null;
      state.restore = true;
    });

    if (bookBtn) {
      bookBtn.addEventListener('click', function () {
        var origin = state.trigger;
        var serviceId = state.id;
        state.restore = false;
        if (dialog.open) dialog.close();
        if (bookingApi) {
          bookingApi.open({ service: serviceId, trigger: origin || doc.activeElement });
        }
      });
    }

    serviceApi = { open: open, dialog: dialog };
  }

  /* ---------- Booking dialog ---------- */
  function initBookingDialog() {
    var dialog = doc.getElementById('booking-dialog');
    if (!dialog) return;

    var form = doc.getElementById('booking-form');
    var content = doc.getElementById('booking-content');
    var success = doc.getElementById('booking-success');
    var successTitle = doc.getElementById('booking-success-title');
    var codeEl = doc.getElementById('booking-code');
    var summaryEl = doc.getElementById('booking-summary');
    var statusEl = doc.getElementById('bk-status');
    if (!form || !content || !success) return;

    var controls = {
      name: doc.getElementById('bk-name'),
      phone: doc.getElementById('bk-phone'),
      service: doc.getElementById('bk-service'),
      day: doc.getElementById('bk-day'),
      time: doc.getElementById('bk-time'),
      note: doc.getElementById('bk-note'),
      consent: doc.getElementById('bk-consent')
    };
    var errorEls = {
      name: doc.getElementById('bk-name-error'),
      phone: doc.getElementById('bk-phone-error'),
      consent: doc.getElementById('bk-consent-error')
    };
    var state = { trigger: null, restore: true };

    function setFieldState(key, message) {
      var control = controls[key];
      var errorEl = errorEls[key];
      if (!control || !errorEl) return;
      var field = control.closest('.field');
      if (message) {
        if (field) field.classList.add('has-error');
        errorEl.textContent = message;
        errorEl.hidden = false;
        control.setAttribute('aria-invalid', 'true');
      } else {
        if (field) field.classList.remove('has-error');
        errorEl.textContent = '';
        errorEl.hidden = true;
        control.removeAttribute('aria-invalid');
      }
    }

    function nameMessage() {
      var value = controls.name.value.replace(/\s+/g, ' ').trim();
      if (!value) return 'نام و نام خانوادگی را وارد کن.';
      if (value.length < 2) return 'نام باید حداقل ۲ حرف باشد.';
      if (value.length > 80) return 'نام واردشده کمی طولانی است.';
      return '';
    }

    function phoneMessage() {
      var raw = controls.phone.value.trim();
      if (!raw) return 'شمارهٔ موبایل را وارد کن.';
      if (!/^09\d{9}$/.test(normalizePhone(raw))) {
        return 'شمارهٔ موبایل باید ۱۱ رقم و با ۰۹ شروع شود؛ مثلاً ۰۹۱۲۱۲۳۴۵۶۷.';
      }
      return '';
    }

    function consentMessage() {
      return controls.consent.checked ? '' : 'برای ادامه باید تأیید کنی که این فرم نمایشی است.';
    }

    function validateName() {
      var message = nameMessage();
      setFieldState('name', message);
      return !message;
    }

    function validatePhone() {
      var message = phoneMessage();
      setFieldState('phone', message);
      return !message;
    }

    function validateConsent() {
      var message = consentMessage();
      setFieldState('consent', message);
      return !message;
    }

    function clearErrors() {
      ['name', 'phone', 'consent'].forEach(function (key) { setFieldState(key, ''); });
      if (statusEl) {
        statusEl.hidden = true;
        statusEl.textContent = '';
      }
    }

    function resetForOpen() {
      form.reset();
      clearErrors();
      success.hidden = true;
      content.hidden = false;
      dialog.setAttribute('aria-labelledby', 'booking-title');
    }

    function setSelect(select, value) {
      if (!select || value === null || typeof value === 'undefined') return;
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === value) {
          select.value = value;
          return;
        }
      }
    }

    function open(options) {
      options = options || {};
      resetForOpen();
      setSelect(controls.service, options.service);
      setSelect(controls.day, options.day);
      setSelect(controls.time, options.time);

      state.trigger = options.trigger || doc.activeElement;
      state.restore = true;

      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
      }
      syncLock();

      if (controls.name) controls.name.focus({ preventScroll: true });
    }

    function requestClose() {
      if (dialog.open) dialog.close();
    }

    dialog.addEventListener('cancel', function (event) {
      event.preventDefault();
      requestClose();
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) requestClose();
    });

    dialog.addEventListener('close', function () {
      syncLock();
      if (state.restore && state.trigger) restoreFocus(state.trigger);
      state.trigger = null;
      state.restore = true;
    });

    /* Live, polite re-validation once a field has shown an error. */
    if (controls.name) {
      controls.name.addEventListener('input', function () {
        if (controls.name.closest('.field').classList.contains('has-error')) validateName();
      });
      controls.name.addEventListener('blur', function () {
        if (controls.name.closest('.field').classList.contains('has-error')) validateName();
      });
    }
    if (controls.phone) {
      controls.phone.addEventListener('input', function () {
        if (controls.phone.closest('.field').classList.contains('has-error')) validatePhone();
      });
      controls.phone.addEventListener('blur', function () {
        if (controls.phone.closest('.field').classList.contains('has-error')) validatePhone();
      });
    }
    if (controls.consent) {
      controls.consent.addEventListener('change', function () {
        if (controls.consent.closest('.field').classList.contains('has-error')) validateConsent();
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var okName = validateName();
      var okPhone = validatePhone();
      var okConsent = validateConsent();

      if (!okName || !okPhone || !okConsent) {
        if (statusEl) {
          statusEl.textContent = 'چند مورد را کامل کن؛ کنار هر فیلد توضیح داده شده است.';
          statusEl.hidden = false;
        }
        var firstInvalid = !okName ? controls.name : (!okPhone ? controls.phone : controls.consent);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (statusEl) {
        statusEl.hidden = true;
        statusEl.textContent = '';
      }

      var serviceLabel = controls.service && controls.service.selectedIndex >= 0
        ? controls.service.options[controls.service.selectedIndex].text
        : 'مشاوره و طراحی درمان';
      var dayLabel = controls.day ? controls.day.value : 'فرقی نمی‌کند';
      var timeLabel = controls.time ? controls.time.value : 'فرقی نمی‌کند';
      var code = 'LMR-' + String(Math.floor(1000 + Math.random() * 9000));

      if (codeEl) codeEl.textContent = code;
      if (summaryEl) {
        summaryEl.textContent = 'خلاصهٔ نمایشی: ' + serviceLabel + ' · روز: ' + dayLabel + ' · بازهٔ زمانی: ' + timeLabel + '.';
      }

      content.hidden = true;
      success.hidden = false;
      dialog.setAttribute('aria-labelledby', 'booking-success-title');
      if (successTitle) successTitle.focus({ preventScroll: true });
      showToast('درخواست نمایشی ثبت شد؛ کد ' + code);
    });

    bookingApi = { open: open, dialog: dialog };
  }

  /* ---------- Global demo buttons ---------- */
  function initGlobalActions() {
    doc.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || !target.closest) return;

      /* Close buttons inside any dialog */
      var closeBtn = target.closest('[data-close-dialog]');
      if (closeBtn) {
        var owner = closeBtn.closest('dialog');
        if (owner && owner.open) owner.close();
        return;
      }

      /* Open booking (header CTA, hero CTA, laser CTA, CTA band, FAQ, contact, footer) */
      var bookTrigger = target.closest('[data-open-booking]');
      if (bookTrigger) {
        var returnTarget = bookTrigger;
        if (navApi && navApi.nav.contains(bookTrigger)) {
          returnTarget = navApi.toggle;
          navApi.close(false);
        }
        if (bookingApi) {
          bookingApi.open({
            service: bookTrigger.getAttribute('data-service'),
            trigger: returnTarget
          });
        }
        return;
      }

      /* Open service dialog from title buttons and the laser text link */
      var serviceTrigger = target.closest('[data-service-open]');
      if (serviceTrigger) {
        if (serviceApi) serviceApi.open(serviceTrigger.getAttribute('data-service-open'), serviceTrigger);
        return;
      }

      /* Service photo tiles are clickable as well (the title button stays the accessible control) */
      var media = target.closest('.service-tile__media');
      if (media) {
        var tile = media.closest('.service-tile');
        if (tile && serviceApi) {
          var control = tile.querySelector('[data-service-open]');
          serviceApi.open(tile.getAttribute('data-service'), control || media);
        }
        return;
      }

      /* Demo-only social buttons */
      var demoBtn = target.closest('[data-demo-toast]');
      if (demoBtn) {
        showToast('«' + demoBtn.getAttribute('data-demo-toast') + '» در این نسخهٔ نمایشی فعال نیست.');
      }
    });
  }

  /* ---------- Testimonial slider (no autoplay) ---------- */
  function initSlider() {
    var slider = doc.getElementById('testimonial-slider');
    if (!slider) return;
    var slides = $$('.slide', slider);
    var dots = $$('.slider__dot', slider);
    var prevBtn = doc.getElementById('slider-prev');
    var nextBtn = doc.getElementById('slider-next');
    var countEl = doc.getElementById('slider-count');
    var statusEl = doc.getElementById('slider-status');
    var viewport = doc.getElementById('slider-viewport');
    if (!slides.length) return;

    var current = 0;
    slides.forEach(function (slide, i) {
      if (slide.classList.contains('is-active')) current = i;
    });
    var total = slides.length;

    function goTo(index, announce) {
      var next = ((index % total) + total) % total;
      current = next;
      slides.forEach(function (slide, i) {
        var active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      dots.forEach(function (dot, i) {
        var active = i === current;
        dot.classList.toggle('is-active', active);
        if (active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      if (countEl) countEl.textContent = toFa(current + 1) + ' از ' + toFa(total);
      if (announce !== false && statusEl) {
        statusEl.textContent = 'نظر ' + toFa(current + 1) + ' از ' + toFa(total) + ' نمایش داده شد.';
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); });
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        goTo(parseInt(dot.getAttribute('data-slide-to'), 10) || 0);
      });
    });

    /* RTL: ArrowLeft → next, ArrowRight → previous */
    slider.addEventListener('keydown', function (event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(current + 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(current - 1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        goTo(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goTo(total - 1);
      }
    });

    /* Swipe / drag on the slide area */
    var drag = null;
    if (viewport) {
      viewport.addEventListener('pointerdown', function (event) {
        if (event.target.closest('button, a')) return;
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      });
      viewport.addEventListener('pointerup', function (event) {
        if (!drag || event.pointerId !== drag.id) return;
        var dx = event.clientX - drag.x;
        var dy = event.clientY - drag.y;
        drag = null;
        if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          goTo(dx < 0 ? current + 1 : current - 1);
        }
      });
      viewport.addEventListener('pointercancel', function () { drag = null; });
      viewport.addEventListener('pointerleave', function () { drag = null; });
    }

    goTo(current, false);
  }

  /* ---------- FAQ: exclusive accordion fallback ---------- */
  function initFaq() {
    var items = $$('details.faq-item');
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item && other.open) other.open = false;
        });
      });
    });
  }

  /* ---------- Animated statistics ---------- */
  function initCounters() {
    var els = $$('[data-count-to]');
    if (!els.length) return;

    function finalText(el) {
      var target = parseFloat(el.getAttribute('data-count-to'));
      var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      return formatNumber(target, decimals) + (el.getAttribute('data-suffix') || '');
    }

    function animate(el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      var target = parseFloat(el.getAttribute('data-count-to')) || 0;
      var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      var suffix = el.getAttribute('data-suffix') || '';

      if (prefersReduced() || typeof window.requestAnimationFrame !== 'function') {
        el.textContent = formatNumber(target, decimals) + suffix;
        return;
      }

      var duration = 1300;
      var start = null;
      function step(now) {
        if (start === null) start = now;
        var progress = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatNumber(target * eased, decimals) + suffix;
        if (progress < 1) window.requestAnimationFrame(step);
        else el.textContent = formatNumber(target, decimals) + suffix;
      }
      window.requestAnimationFrame(step);
    }

    if (prefersReduced() || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.textContent = finalText(el); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35, rootMargin: '0px 0px -8% 0px' });

    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Scroll reveal (motion welcome only) ---------- */
  function initReveal() {
    var els = $$('[data-reveal]');
    if (!els.length) return;

    if (prefersReduced() || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });

    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Boot ---------- */
  initImageFallback();
  initNav();
  initScrollUI();
  initServiceDialog();
  initBookingDialog();
  initGlobalActions();
  initAnchors();
  initSlider();
  initFaq();
  initCounters();
  initReveal();

  window.LUMIRA_APP = {
    openService: function (id, trigger) {
      if (serviceApi) serviceApi.open(id, trigger);
    },
    openBooking: function (options) {
      if (bookingApi) bookingApi.open(options || {});
    },
    showToast: showToast
  };
})();
