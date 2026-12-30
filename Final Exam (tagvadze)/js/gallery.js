/* მულტიმედიური გალერეის მოდული (Swiper.js) */
(function (global) {
  'use strict';

  const WN = (global.WhiteNights = global.WhiteNights || {});

  WN.Gallery = {
    swiper: null,

    init() {
      const wrapper = document.getElementById('swiperWrapper');
      if (!wrapper) return;

      wrapper.innerHTML = WN.DATA.gallery.map((item, idx) => `
        <div class="swiper-slide" data-index="${idx}">
          <img src="${item.url}" alt="${item.title}" loading="lazy" referrerpolicy="no-referrer" />
        </div>
      `).join('');

      wrapper.querySelectorAll('img').forEach((img, idx) => {
        img.addEventListener('error', () => {
          const item = WN.DATA.gallery[idx];
          const slide = img.parentElement;
          slide.classList.add('img-fallback');
          if (!slide.querySelector('.fallback-card')) {
            const box = document.createElement('div');
            box.className = 'fallback-card';
            box.innerHTML = `<strong>${item.title}</strong><p>${item.artist}</p><a href="${item.sourceUrl}" target="_blank" rel="noopener">გახსენი ორიგინალი არქივში ↗</a>`;
            slide.appendChild(box);
          }
        });
      });

      if (typeof Swiper === 'undefined') {
        this.updateCaption(0);
        return;
      }

      this.swiper = new Swiper('#storySwiper', {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        speed: 650,
        loop: false,
        keyboard: { enabled: true },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev'
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true
        }
      });

      this.updateCaption(0);

      this.swiper.on('slideChange', () => {
        const idx = this.swiper.activeIndex;
        this.updateCaption(idx);
        const slideItem = WN.DATA.gallery[idx];
        if (slideItem && !this._silent) {
          WN.EventBus.emit('story:select', {
            eventId: slideItem.eventId,
            source: 'gallery'
          });
        }
      });

      WN.EventBus.on('story:select', ({ eventId, source }) => {
        if (source === 'gallery') return;
        const ev = WN.DATA.events.find((e) => e.id === eventId);
        if (!ev) return;
        this.goTo(ev.galleryIndex);
      });
    },

    goTo(index) {
      if (this.swiper && this.swiper.activeIndex !== index) {
        this._silent = true;
        this.swiper.slideTo(index, 600);
        this.updateCaption(index);
        setTimeout(() => { this._silent = false; }, 60);
      } else {
        this.updateCaption(index);
      }
    },

    updateCaption(index) {
      const item = WN.DATA.gallery[index];
      const cap = document.getElementById('galleryCaption');
      const counter = document.getElementById('galleryCounter');
      if (counter) counter.textContent = `${index + 1} / ${WN.DATA.gallery.length}`;
      if (cap && item) {
        cap.innerHTML = `
          <h4>${item.title}</h4>
          <p>${item.desc}</p>
          <small>${item.artist} · <a href="${item.sourceUrl}" target="_blank" rel="noopener" style="color:#e6c99b">წყარო ↗</a></small>
        `;
      }
    }
  };
})(window);