/* ==========================================================================
   LUMIRA - services.js
   Demo service data + the "which treatment fits you?" finder.
   Everything in this file is fictional sample content for a demo website.
   ========================================================================== */
(function () {
  'use strict';

  window.LUMIRA_SERVICES = {
    facial: {
      title: 'مراقبت و آبرسانی پوست',
      tagline: 'فیشیال ملایم برای پوست خشک و خسته',
      image: 'assets/images/facial-brush.jpg',
      alt: 'پاک‌سازی و مراقبت صورت با برس نرم در فضای نمایشی کلینیک',
      duration: '۴۵ دقیقه',
      price: '۲٬۴۰۰٬۰۰۰ تومان (نمایشی)',
      desc: 'یک فیشیال آرام برای پوست‌هایی که خشک، کدر یا خسته به نظر می‌رسند. پاک‌سازی ملایم، لایه‌برداری بسیار سبک و ماسک آبرسان، پوست را برای جذب بهتر سرم آماده می‌کند.',
      includes: [
        'گفت‌وگوی کوتاه دربارهٔ نوع پوست و حساسیت‌ها',
        'پاک‌سازی و لایه‌برداری بسیار ملایم',
        'ماسک آبرسان و سرم مرطوب‌کننده',
        'راهنمای کوتاه مراقبت خانگی'
      ],
      suitable: 'پوست خشک، کدر یا خسته؛ پوست‌های حساس با احتیاط بیشتر.',
      aftercare: 'تا ۲۴ ساعت از محصولات لایه‌بردار و آب داغ دوری کن و ضدآفتاب را فراموش نکن.',
      note: 'این توضیح نمایشی است و جای مشاورهٔ حضوری را نمی‌گیرد؛ حساسیت یا بیماری زمینه‌ای را پیش از هر جلسه اطلاع بده.'
    },
    rejuvenation: {
      title: 'جوان‌سازی و رفع لک',
      tagline: 'برنامه‌ای تدریجی برای شفافیت و یکدستی پوست',
      image: 'assets/images/skin-treatment.jpg',
      alt: 'درمان صورت با دستگاه روی گونهٔ مراجع در فضای نمایشی کلینیک',
      duration: '۶۰ دقیقه',
      price: 'از ۳٬۲۰۰٬۰۰۰ تومان (نمایشی)',
      desc: 'برای لک‌های سطحی و نشانه‌های خستگی پوست، ابتدا یک مشاورهٔ دقیق انجام می‌شود و بعد میکرونیدلینگ یا درمان لک با نور پیشنهاد می‌گردد. برنامه معمولاً در چند جلسه و با فاصلهٔ منظم پیش می‌رود.',
      includes: [
        'بررسی پوست و سابقهٔ درمان‌ها',
        'انتخاب روش متناسب با نوع لک',
        'جلسهٔ درمان با تنظیمات شخصی',
        'توضیح مراقبت و فاصلهٔ جلسات بعدی'
      ],
      suitable: 'لک‌های سطحی، بافت ناهموار و پوستی که به‌تدریج شفافیت خود را از دست داده است.',
      aftercare: 'دو هفتهٔ اول ضدآفتاب قوی و مرطوب‌کنندهٔ ساده را جدی بگیر و از لایه‌بردارها دوری کن.',
      note: 'نتیجه و تعداد جلسات بین افراد متفاوت است؛ این خدمت نمایشی است و تشخیص نهایی با پزشک است.'
    },
    laser: {
      title: 'لیزر موهای زائد',
      tagline: 'جلسات منظم، از تست پچ تا مراقبت بعد از جلسه',
      image: 'assets/images/laser-treatment.jpg',
      alt: 'انجام لیزر موهای زائد با دستگاه و دستکش صورتی، تصویر نمایشی',
      duration: '۲۰ تا ۴۵ دقیقه (بسته به ناحیه)',
      price: 'از ۱٬۲۰۰٬۰۰۰ تومان (نمایشی)',
      desc: 'لیزر موهای زائد در لومیرا با مشاورهٔ اولیه و تست پچ شروع می‌شود. نواحی موردنظر با دستگاه نمایشی و تنظیمات شخصی درمان می‌شوند و جلسات معمولاً هر ۴ تا ۶ هفته تکرار می‌شوند.',
      includes: [
        'مشاوره و تست پچ پیش از شروع',
        'جلسهٔ لیزر با تنظیمات شخصی',
        'خنک‌سازی و مراقبت فوری بعد از جلسه',
        'یادآوری فاصلهٔ جلسات و مراقبت خانگی'
      ],
      suitable: 'نواحی کوچک، متوسط و فول‌بادی؛ مناسب بودن با تست پچ و نظر پزشک مشخص می‌شود.',
      aftercare: 'چند روز از آفتاب مستقیم، سونا و استخر دوری کن، پوست را خنک نگه دار و ضدآفتاب بزن.',
      note: 'تعداد جلسات و نتیجه بین افراد متفاوت است و به پوست، ناحیه و نظر پزشک بستگی دارد.'
    },
    body: {
      title: 'مراقبت پوست بدن',
      tagline: 'لطافت و شادابی برای بازوها، پشت و پاها',
      image: 'assets/images/spa-room.jpg',
      alt: 'اتاق درمان آرام با تخت مرتب و حولهٔ پیچیده، تصویر نمایشی',
      duration: '۶۰ دقیقه',
      price: '۲٬۶۰۰٬۰۰۰ تومان (نمایشی)',
      desc: 'پیلینگ ملایم بدن همراه با ماسک آرام‌بخش، پوست بازوها، پشت و پاها را لطیف‌تر و شاداب‌تر می‌کند. این جلسه برای پوست‌های معمولی و کمی خشک طراحی شده است.',
      includes: [
        'پاک‌سازی و آماده‌سازی پوست',
        'پیلینگ ملایم متناسب با تحمل پوست',
        'ماسک و کرم مرطوب‌کننده',
        'راهنمای مراقبت ساده تا چند روز بعد'
      ],
      suitable: 'پوست خشک یا کمی زبر در بازوها، پشت و پاها؛ پوست ملتهب یا آسیب‌دیده مناسب نیست.',
      aftercare: 'تا ۴۸ ساعت از کیسهٔ حمام و آب داغ پرهیز کن و بعد از هر حمام مرطوب‌کننده بزن.',
      note: 'این جلسه نمایشی است؛ در صورت اگزما یا حساسیت پوستی، پیش از درمان با پزشک مشورت کن.'
    },
    consult: {
      title: 'مشاوره و طراحی درمان',
      tagline: 'نقطهٔ شروع آرام برای هر تصمیم',
      image: 'assets/images/corridor.jpg',
      alt: 'راهروی شیشه‌ای و روشن کلینیک، تصویر نمایشی',
      duration: '۳۰ دقیقه',
      price: '۴۵۰٬۰۰۰ تومان (نمایشی)',
      desc: 'در یک گفت‌وگوی بدون عجله، دربارهٔ پوست، سابقهٔ مراقبت‌ها و انتظارهایت حرف می‌زنیم. خروجی این جلسه یک برنامهٔ ساده و واقع‌گرا برای قدم‌های بعدی است.',
      includes: [
        'گفت‌وگو دربارهٔ دغدغه و سابقهٔ درمان',
        'بررسی کلی پوست و سبک زندگی',
        'پیشنهاد مسیر مراقبتی و اولویت‌ها',
        'پاسخ به پرسش‌ها و توضیح هزینه‌های نمایشی'
      ],
      suitable: 'برای همه؛ به‌ویژه اگر نمی‌دانی از کجا شروع کنی یا بین چند گزینه مردد هستی.',
      aftercare: 'چیزی برای مراقبت ویژه لازم نیست؛ برنامهٔ پیشنهادی را با آرامش مرور کن و سؤال‌هایت را یادداشت کن.',
      note: 'مشاوره جای معاینهٔ پزشکی را نمی‌گیرد؛ اگر علامت خاصی داری، آن را در جلسه مطرح کن.'
    },
    massage: {
      title: 'ماساژ صورت و گردن',
      tagline: 'آرامش برای گرفتگی‌های روزمره',
      image: 'assets/images/facial-massage.jpg',
      alt: 'ماساژ آرام صورت با پد پنبه‌ای روی دست‌های درمانگر، تصویر نمایشی',
      duration: '۳۰ دقیقه',
      price: '۱٬۹۰۰٬۰۰۰ تومان (نمایشی)',
      desc: 'ماساژ آرامش‌بخش صورت و گردن برای رفع گرفتگی دور چشم، فک و گردن؛ بدون تجهیزات و فقط با دست‌های آرام. این جلسه برای پایان یک روز شلوغ یا شروع دوبارهٔ تمرکز خوب است.',
      includes: [
        'ماساژ ملایم صورت و گردن',
        'کمی کشش برای فک و شقیقه‌ها',
        'روغن یا کرم ملایم متناسب با پوست',
        'یک دقیقه تنفس آرام در پایان جلسه'
      ],
      suitable: 'خستگی و گرفتگی روزمرهٔ صورت و گردن؛ در صورت درد یا آسیب، ابتدا با پزشک مشورت کن.',
      aftercare: 'آب کافی بنوش و تا چند ساعت از فعالیت سنگین و سرمای مستقیم روی صورت دوری کن.',
      note: 'این جلسه جای درمان پزشکی درد یا اختلال فک را نمی‌گیرد و کاملاً نمایشی است.'
    }
  };

  /* Demo guidance only - not medical advice. */
  window.LUMIRA_FINDER = {
    dry: {
      service: 'facial',
      reason: 'فیشیال آبرسان با پاک‌سازی ملایم و ماسک آبرسان، نقطهٔ شروع آرامی برای پوست خشک و خسته است.'
    },
    spots: {
      service: 'rejuvenation',
      reason: 'برای لک و جوان‌سازی، جلسهٔ مشاوره ابتدا نوع پوست را بررسی می‌کند و سپس یک برنامهٔ تدریجی پیشنهاد می‌شود.'
    },
    hair: {
      service: 'laser',
      reason: 'لیزر موهای زائد با مشاوره و تست پچ شروع می‌شود و جلسات منظم هر ۴ تا ۶ هفته ادامه پیدا می‌کند.'
    },
    tension: {
      service: 'massage',
      reason: 'ماساژ صورت و گردن برای رفع گرفتگی دور چشم، فک و گردن، انتخابی آرام و بدون تجهیزات است.'
    },
    body: {
      service: 'body',
      reason: 'پیلینگ ملایم و ماسک آرام‌بخش برای لطافت پوست بازوها، پشت و پاها در نظر گرفته شده است.'
    },
    unsure: {
      service: 'consult',
      reason: 'اگر نمی‌دانی از کجا شروع کنی، یک گفت‌وگوی کوتاه دربارهٔ پوست و انتظارهایت بهترین نقطهٔ شروع است.'
    }
  };

  function initFinder() {
    var chips = Array.prototype.slice.call(document.querySelectorAll('.finder__chip[data-concern]'));
    var result = document.getElementById('finder-result');
    var nameEl = document.getElementById('finder-name');
    var reasonEl = document.getElementById('finder-reason');
    var detailsBtn = document.getElementById('finder-details');
    var bookBtn = document.getElementById('finder-book');

    if (!chips.length || !result || !nameEl || !reasonEl || !detailsBtn || !bookBtn) return;

    var services = window.LUMIRA_SERVICES || {};
    var finder = window.LUMIRA_FINDER || {};
    var currentServiceId = null;

    function selectChip(chip) {
      var concern = chip.getAttribute('data-concern');
      var match = finder[concern];
      var service = match && services[match.service];
      if (!service) return;

      chips.forEach(function (c) {
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });

      currentServiceId = match.service;
      nameEl.textContent = service.title;
      reasonEl.textContent = match.reason;
      result.hidden = false;
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        selectChip(chip);
      });
    });

    detailsBtn.addEventListener('click', function () {
      if (!currentServiceId) return;
      if (window.LUMIRA_APP && typeof window.LUMIRA_APP.openService === 'function') {
        window.LUMIRA_APP.openService(currentServiceId, detailsBtn);
      }
    });

    bookBtn.addEventListener('click', function () {
      if (!currentServiceId) return;
      if (window.LUMIRA_APP && typeof window.LUMIRA_APP.openBooking === 'function') {
        window.LUMIRA_APP.openBooking({ service: currentServiceId, trigger: bookBtn });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFinder);
  } else {
    initFinder();
  }
})();
