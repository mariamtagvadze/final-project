/* ატმოსფერული მოდული: ხელით ნახატი ნისლის ნაწილაკები + GSAP ScrollTrigger ცის გადასვლა */
(function (global) {
  'use strict';

  const WN = (global.WhiteNights = global.WhiteNights || {});

  WN.Atmosphere = {
    init() {
      this.initMistCanvas();
      this.initScrollSync();
    },

    initMistCanvas() {
      const canvas = document.getElementById('mistCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let w = (canvas.width = window.innerWidth);
      let h = (canvas.height = window.innerHeight);

      window.addEventListener('resize', () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      });

      const particles = Array.from({ length: 42 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.7,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -Math.random() * 0.16 - 0.04,
        a: Math.random() * 0.45 + 0.12
      }));

      function draw() {
        ctx.clearRect(0, 0, w, h);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(241, 234, 219, ${p.a})`;
          ctx.fill();
        }
        requestAnimationFrame(draw);
      }
      draw();
    },

    initScrollSync() {
      const progressBar = document.getElementById('readingProgress');
      const badge = document.getElementById('currentNightBadge');
      const chapters = document.querySelectorAll('.chapter-card');

      window.addEventListener('scroll', () => {
        const doc = document.documentElement;
        const pct = (window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight)) * 100;
        if (progressBar) progressBar.style.width = `${Math.min(100, pct)}%`;
      }, { passive: true });

      if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        chapters.forEach((card) => {
          gsap.from(card, {
            y: 36,
            opacity: 0,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              toggleActions: 'play none none reverse'
            }
          });

          ScrollTrigger.create({
            trigger: card,
            start: 'top 52%',
            end: 'bottom 48%',
            onEnter: () => this.setChapter(card.dataset.chapter, badge),
            onEnterBack: () => this.setChapter(card.dataset.chapter, badge)
          });
        });
      }
    },

    setChapter(chapterKey, badgeEl) {
      if (!chapterKey) return;
      document.body.dataset.chapter = chapterKey;
      const meta = WN.DATA.chapters[chapterKey];
      if (meta && badgeEl) badgeEl.textContent = meta.label;
    }
  };
})(window);