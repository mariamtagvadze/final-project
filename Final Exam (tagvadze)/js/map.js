/* ინტერაქტიული რუკის მოდული (Leaflet.js — 10 რეალური ობიექტი პეტერბურგში) */
(function (global) {
  'use strict';

  const WN = (global.WhiteNights = global.WhiteNights || {});

  WN.StoryMap = {
    map: null,
    markers: {},
    routeLine: null,

    init() {
      const container = document.getElementById('storyMap');
      if (!container || typeof L === 'undefined') return;

      this.map = L.map('storyMap', {
        center: [59.9301, 30.3146],
        zoom: 13,
        scrollWheelZoom: false
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 19
      }).addTo(this.map);

      const routeCoords = WN.DATA.locations.map((loc) => loc.coords);
      this.routeLine = L.polyline(routeCoords, {
        color: '#e6c99b',
        weight: 2.2,
        opacity: 0.72,
        dashArray: '6, 8'
      }).addTo(this.map);

      WN.DATA.locations.forEach((loc) => {
        const icon = L.divIcon({
          className: 'wn-marker-wrap',
          html: `<div class="wn-marker" data-loc="${loc.id}"></div>`,
          iconSize: [22, 22],
          iconAnchor: [11, 11]
        });

        const marker = L.marker(loc.coords, { icon }).addTo(this.map);
        marker.bindPopup(`
          <div class="popup-title">${loc.name}</div>
          <p class="popup-desc">${loc.desc}</p>
          <div class="popup-coords">📍 ${loc.coords[0].toFixed(4)}, ${loc.coords[1].toFixed(4)}</div>
        `);

        marker.on('click', () => {
          this.setActiveMarker(loc.id);
          WN.EventBus.emit('story:select', {
            eventId: loc.eventId,
            source: 'map'
          });
        });

        this.markers[loc.id] = marker;
      });

      const fitBtn = document.getElementById('fitRouteBtn');
      if (fitBtn) {
        fitBtn.addEventListener('click', () => {
          this.map.flyToBounds(this.routeLine.getBounds(), { padding: [32, 32], duration: 1.0 });
        });
      }

      WN.EventBus.on('story:select', ({ eventId, source }) => {
        if (source === 'map') return;
        const ev = WN.DATA.events.find((e) => e.id === eventId);
        if (!ev) return;
        this.focusLocation(ev.locationId);
      });

      setTimeout(() => this.map.invalidateSize(), 250);
      window.addEventListener('resize', () => this.map.invalidateSize());
    },

    setActiveMarker(locationId) {
      document.querySelectorAll('.wn-marker').forEach((el) => {
        el.classList.toggle('active', el.dataset.loc === locationId);
      });
    },

    focusLocation(locationId) {
      const loc = WN.DATA.locations.find((l) => l.id === locationId);
      const marker = this.markers[locationId];
      if (!loc || !marker || !this.map) return;

      this.setActiveMarker(locationId);
      this.map.flyTo(loc.coords, 14.5, { duration: 1.05 });
      setTimeout(() => marker.openPopup(), 350);
    }
  };
})(window);