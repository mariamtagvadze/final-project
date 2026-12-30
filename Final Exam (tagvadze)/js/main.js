/* მთავარი ორკესტრატორი: აერთიანებს ყველა მოდულს, ბანერს და ავტო-თხრობის რეჟიმს */
(function (global) {
  'use strict';

  const WN = (global.WhiteNights = global.WhiteNights || {});

  function updateBanner(eventId) {
    const ev = WN.DATA.events.find((e) => e.id === eventId);
    if (!ev) return;
    const loc = WN.DATA.locations.find((l) => l.id === ev.locationId);
    const ch = WN.DATA.chapters[ev.group];

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('activeSceneTag', ch ? ch.label : ev.group);
    setText('activeSceneTitle', ev.title);
    setText('activeSceneExcerpt', ev.excerpt);
    setText('activeSceneTime', ev.timeLabel);
    if (loc) {
      setText('activeScenePlace', loc.name);
      setText('activeSceneCoords', `${loc.coords[0].toFixed(4)}, ${loc.coords[1].toFixed(4)}`);
    }

    if (ch) {
      document.body.dataset.chapter = ev.group;
      setText('currentNightBadge', ch.label);
    }
  }

  function initAutoPlay() {
    const btn = document.getElementById('autoPlayBtn');
    if (!btn) return;
    let timer = null;
    let idx = 0;

    btn.addEventListener('click', () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
        btn.classList.remove('playing');
        btn.innerHTML = '<span class="play-icon">▸</span> ავტო-თხრობა';
        return;
      }

      btn.classList.add('playing');
      btn.innerHTML = '❚❚ პაუზა';
      document.getElementById('workbench')?.scrollIntoView({ behavior: 'smooth' });

      const playStep = () => {
        const ev = WN.DATA.events[idx % WN.DATA.events.length];
        WN.EventBus.emit('story:select', { eventId: ev.id, source: 'autoplay' });
        idx += 1;
      };
      playStep();
      timer = setInterval(playStep, 4600);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    WN.Atmosphere.init();
    WN.Gallery.init();
    WN.StoryMap.init();
    WN.Timeline.init();
    WN.Visualization.init();

    WN.EventBus.on('story:select', ({ eventId }) => updateBanner(eventId));

    document.querySelectorAll('.chapter-sync-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.gotoEvent;
        document.getElementById('workbench')?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => WN.EventBus.emit('story:select', { eventId: id, source: 'narrative' }), 350);
      });
    });

    initAutoPlay();

    WN.EventBus.emit('story:select', { eventId: 'ev-02', source: 'init' });
  });
})(window);