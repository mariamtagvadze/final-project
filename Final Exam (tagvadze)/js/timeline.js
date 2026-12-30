/* ინტერაქტიული თაიმლაინის მოდული (vis-timeline — 12 ქრონოლოგიური მოვლენა) */
(function (global) {
  'use strict';

  const WN = (global.WhiteNights = global.WhiteNights || {});

  WN.Timeline = {
    instance: null,

    init() {
      const container = document.getElementById('storyTimeline');
      const legend = document.getElementById('timelineLegend');
      if (!container || typeof vis === 'undefined') return;

      if (legend) {
        legend.innerHTML = Object.values(WN.DATA.chapters)
          .map((c) => `<span class="legend-chip"><i style="background:${c.color}"></i>${c.label}</span>`)
          .join('');
      }

      const groups = new vis.DataSet(
        Object.entries(WN.DATA.chapters).map(([id, meta], order) => ({
          id,
          content: meta.label,
          order
        }))
      );

      const items = new vis.DataSet(
        WN.DATA.events.map((ev) => ({
          id: ev.id,
          group: ev.group,
          start: ev.start,
          content: `${ev.timeLabel} · ${ev.title}`,
          className: ev.className
        }))
      );

      this.instance = new vis.Timeline(container, items, groups, {
        selectable: true,
        stack: true,
        zoomMin: 1000 * 60 * 60 * 3,
        zoomMax: 1000 * 60 * 60 * 24 * 6,
        start: '1848-05-24T15:00:00',
        end: '1848-05-28T16:00:00',
        margin: { item: 8, axis: 10 }
      });

      this.instance.on('select', (props) => {
        const selectedId = props.items && props.items[0];
        if (!selectedId || this._silent) return;
        WN.EventBus.emit('story:select', {
          eventId: selectedId,
          source: 'timeline'
        });
      });

      WN.EventBus.on('story:select', ({ eventId, source }) => {
        if (source === 'timeline') return;
        this.selectEvent(eventId);
      });
    },

    selectEvent(eventId) {
      if (!this.instance) return;
      this._silent = true;
      this.instance.setSelection([eventId], { focus: true, animation: true });
      setTimeout(() => { this._silent = false; }, 100);
    }
  };
})(window);