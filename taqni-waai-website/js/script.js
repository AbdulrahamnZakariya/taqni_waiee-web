/* ============================================================
   تقني واعي | VibeCoding — script.js
   الوظائف: Scroll Animations | Tab Filter | Navbar Scroll
============================================================ */

/* ──────────────────────────────────────────
   1. SCROLL REVEAL ANIMATIONS
   يكشف العناصر عند التمرير إليها
────────────────────────────────────────── */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach((el) => revealObserver.observe(el));


/* ──────────────────────────────────────────
   2. PORTFOLIO TAB FILTER
   تصفية أعمال البورتفوليو حسب الفئة
────────────────────────────────────────── */
const tabButtons      = document.querySelectorAll('.tab-btn');
const portfolioItems  = document.querySelectorAll('.portfolio-item');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {

    // تغيير الحالة النشطة على الأزرار
    tabButtons.forEach((b) => b.classList.remove('tab-btn--active'));
    btn.classList.add('tab-btn--active');

    const filter = btn.getAttribute('data-filter');

    // إظهار أو إخفاء البطاقات بناءً على الفئة
    portfolioItems.forEach((item) => {
      const category = item.getAttribute('data-category');

      if (filter === 'all' || category === filter) {
        item.style.display = 'block';
        // إعادة تفعيل animation عند الظهور
        item.style.animation = 'none';
        item.offsetHeight; // Reflow
        item.style.animation = '';
      } else {
        item.style.display = 'none';
      }
    });
  });
});


/* ──────────────────────────────────────────
   3. NAVBAR SCROLL EFFECT
   تغيير مظهر الشريط عند التمرير
────────────────────────────────────────── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(45, 0, 87, 0.97)';
    navbar.style.boxShadow  = '0 4px 20px rgba(0, 0, 0, 0.3)';
  } else {
    navbar.style.background = 'rgba(45, 0, 87, 0.85)';
    navbar.style.boxShadow  = 'none';
  }
});


/* ──────────────────────────────────────────
   4. SMOOTH SCROLL للروابط الداخلية
   تمرير ناعم عند الضغط على روابط القائمة
────────────────────────────────────────── */
const internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');

    // تجاهل الروابط الفارغة
    if (targetId === '#') return;

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();

    // حساب المسافة مع مراعاة ارتفاع الـ Navbar
    const navbarHeight = navbar.offsetHeight;
    const targetTop    = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});


/* ──────────────────────────────────────────
   5. COUNTER ANIMATION للأرقام
   تأثير العد التصاعدي للإحصائيات
────────────────────────────────────────── */
function animateCounter(el, target, suffix) {
  let start    = 0;
  const duration = 1500; // مللي ثانية
  const step   = 16;     // ~60fps
  const increment = target / (duration / step);

  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, step);
}

// مراقبة ظهور قسم النتائج لتشغيل العداد
const resultNums = document.querySelectorAll('.result-num');

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {

        // قراءة النص الأصلي واستخراج الرقم
        const raw    = entry.target.textContent.trim();
        const num    = parseFloat(raw.replace(/[^0-9.]/g, ''));
        const suffix = raw.replace(/[0-9.]/g, ''); // مثل "M+" أو "%"

        animateCounter(entry.target, num, suffix);

        // تشغيل مرة واحدة فقط
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

resultNums.forEach((el) => counterObserver.observe(el));


/* ──────────────────────────────────────────
   6. PLAY BUTTON FEEDBACK
   تأثير بسيط عند الضغط على زر التشغيل
────────────────────────────────────────── */
const playButtons = document.querySelectorAll('.play-btn');

playButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    // يمكن هنا لاحقاً ربط فيديوهات حقيقية أو Modal
    btn.textContent = '⏸';
    setTimeout(() => {
      btn.textContent = '▶';
    }, 1500);
  });
});
