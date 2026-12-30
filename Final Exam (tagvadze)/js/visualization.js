/* მონაცემთა ვიზუალიზაციის მოდული (D3.js — 18 ემოციური და ნარატიული ჩანაწერი) */
(function (global) {
  'use strict';

  const WN = (global.WhiteNights = global.WhiteNights || {});

  WN.Visualization = {
    activeFilter: 'all',
    activeEventId: 'ev-02',

    init() {
      this.container = document.getElementById('emotionChart');
      this.tooltip = document.getElementById('d3Tooltip');
      if (!this.container || typeof d3 === 'undefined') return;

      document.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          this.activeFilter = btn.dataset.series;
          this.render();
        });
      });

      WN.EventBus.on('story:select', ({ eventId }) => {
        this.activeEventId = eventId;
        this.highlightEvent(eventId);
      });

      window.addEventListener('resize', () => this.render());
      this.render();
    },

    render() {
      const data = WN.DATA.emotions;
      const width = Math.max(320, this.container.clientWidth || 960);
      const height = 410;
      const margin = { top: 28, right: 32, bottom: 92, left: 54 };
      const innerW = width - margin.left - margin.right;
      const mainH = height - margin.top - margin.bottom - 58;
      const barTop = mainH + 28;
      const barH = 44;

      d3.select(this.container).selectAll('*').remove();

      const svg = d3.select(this.container)
        .append('svg')
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('role', 'img')
        .attr('aria-label', 'ემოციური ტრაექტორიის D3.js გრაფიკი');

      const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

      const x = d3.scalePoint()
        .domain(data.map((d) => d.step))
        .range([0, innerW])
        .padding(0.35);

      const y = d3.scaleLinear().domain([0, 105]).range([mainH, 0]);
      const yDream = d3.scaleLinear().domain([-100, 100]).range([barTop + barH, barTop]);

      g.append('g')
        .call(d3.axisLeft(y).ticks(5).tickSize(-innerW).tickFormat((d) => `${d}`))
        .call((axis) => axis.selectAll('.domain').remove())
        .call((axis) => axis.selectAll('line').attr('stroke', 'rgba(209,227,241,0.12)'))
        .call((axis) => axis.selectAll('text').attr('class', 'axis-label'));

      g.append('line')
        .attr('x1', 0).attr('x2', innerW)
        .attr('y1', yDream(0)).attr('y2', yDream(0))
        .attr('stroke', 'rgba(230,201,155,0.35)')
        .attr('stroke-dasharray', '4,4');

      g.selectAll('.dream-bar')
        .data(data)
        .enter()
        .append('rect')
        .attr('class', 'dream-bar')
        .attr('x', (d) => x(d.step) - 7)
        .attr('width', 14)
        .attr('y', (d) => (d.dreamVsReality >= 0 ? yDream(d.dreamVsReality) : yDream(0)))
        .attr('height', (d) => Math.abs(yDream(d.dreamVsReality) - yDream(0)))
        .attr('rx', 3)
        .attr('fill', (d) => (d.dreamVsReality >= 0 ? 'rgba(230,201,155,0.55)' : 'rgba(139,180,217,0.5)'));

      const seriesMeta = [
        { key: 'dreamerHope',   color: '#e8c78f', title: 'მეოცნებეს იმედი' },
        { key: 'loneliness',    color: '#8bb4d9', title: 'მარტოობა და სევდა' },
        { key: 'nastenkaFaith', color: '#d4a6c2', title: 'ნასტენკას რწმენა' }
      ];

      seriesMeta.forEach((s) => {
        if (this.activeFilter !== 'all' && this.activeFilter !== s.key) return;

        const line = d3.line()
          .x((d) => x(d.step))
          .y((d) => y(d[s.key]))
          .curve(d3.curveCatmullRom.alpha(0.5));

        const path = g.append('path')
          .datum(data)
          .attr('fill', 'none')
          .attr('stroke', s.color)
          .attr('stroke-width', 2.6)
          .attr('d', line);

        const len = path.node().getTotalLength();
        path.attr('stroke-dasharray', `${len} ${len}`)
          .attr('stroke-dashoffset', len)
          .transition().duration(1000).ease(d3.easeCubicOut)
          .attr('stroke-dashoffset', 0);

        g.selectAll(`.pt-${s.key}`)
          .data(data)
          .enter()
          .append('circle')
          .attr('class', `chart-pt pt-${s.key}`)
          .attr('data-event-id', (d) => d.eventId)
          .attr('cx', (d) => x(d.step))
          .attr('cy', (d) => y(d[s.key]))
          .attr('r', 5)
          .attr('fill', s.color)
          .attr('stroke', '#102138')
          .attr('stroke-width', 1.8)
          .style('cursor', 'pointer')
          .on('mouseenter', (event, d) => this.showTooltip(event, d))
          .on('mousemove', (event, d) => this.showTooltip(event, d))
          .on('mouseleave', () => this.hideTooltip())
          .on('click', (_, d) => {
            WN.EventBus.emit('story:select', {
              eventId: d.eventId,
              source: 'viz'
            });
          });
      });

      g.selectAll('.step-label')
        .data(data)
        .enter()
        .append('text')
        .attr('class', 'axis-label')
        .attr('transform', (d) => `translate(${x(d.step)}, ${height - margin.top - margin.bottom + 14}) rotate(-34)`)
        .attr('text-anchor', 'end')
        .text((d) => d.label);

      g.append('text')
        .attr('class', 'axis-label')
        .attr('x', -12)
        .attr('y', barTop + barH / 2 + 4)
        .attr('text-anchor', 'end')
        .text('ოცნ./რეალ.');

      this.highlightEvent(this.activeEventId);
    },

    highlightEvent(eventId) {
      d3.select(this.container).selectAll('.chart-pt')
        .transition().duration(250)
        .attr('r', (d) => (d.eventId === eventId ? 8.5 : 4.5))
        .attr('stroke', (d) => (d.eventId === eventId ? '#fff6e5' : '#102138'))
        .attr('stroke-width', (d) => (d.eventId === eventId ? 2.6 : 1.5));
    },

    showTooltip(event, d) {
      if (!this.tooltip) return;
      this.tooltip.hidden = false;
      this.tooltip.innerHTML = `
        <strong>${d.step}. ${d.label}</strong>
        <div>${d.note}</div>
        <div style="margin-top:6px;color:#c2d4e4">
          იმედი: <b>${d.dreamerHope}</b> · მარტოობა: <b>${d.loneliness}</b><br/>
          ნასტენკას რწმენა: <b>${d.nastenkaFaith}</b><br/>
          ოცნება/რეალობა: <b>${d.dreamVsReality > 0 ? '+' : ''}${d.dreamVsReality}</b>
        </div>
      `;
      this.tooltip.style.left = `${Math.min(window.innerWidth - 300, event.clientX + 16)}px`;
      this.tooltip.style.top = `${Math.max(12, event.clientY - 18)}px`;
    },

    hideTooltip() {
      if (this.tooltip) this.tooltip.hidden = true;
    }
  };
})(window);