function drawDemographicChart(containerId, data, year, palette) {
    const container = d3.select(containerId);
    container.selectAll('*').remove();

    const yearData = data.filter(d => d.year === year);
    const filtered = yearData.filter(d => !d.category.startsWith('All ') && !d.category.startsWith('Both') && d.category !== 'Under 65');

    if (filtered.length === 0) return;

    const rect = container.node().getBoundingClientRect();
    const margin = { top: 12, right: 20, bottom: 80, left: 55 };
    const width = rect.width - margin.left - margin.right;
    const height = 320 - margin.top - margin.bottom;

    const svg = container.append('svg')
        .attr('width', rect.width)
        .attr('height', 320)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3.scaleBand()
        .domain(filtered.map(d => d.category))
        .range([0, width])
        .padding(0.65);

    const y = d3.scaleLinear()
        .domain([0, d3.max(filtered, d => d.pctUninsured) * 1.15])
        .range([height, 0]);

    svg.append('g')
        .attr('class', 'grid')
        .call(d3.axisLeft(y).ticks(5).tickSize(-width).tickFormat(''));

    svg.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x))
        .selectAll('text')
        .attr('transform', 'rotate(-30)')
        .style('text-anchor', 'end')
        .attr('dx', '-0.5em')
        .attr('dy', '0.5em');

    svg.append('g')
        .attr('class', 'axis')
        .call(d3.axisLeft(y).ticks(5).tickFormat(d => d + '%'));

    const defs = svg.append('defs');
    filtered.forEach((d, i) => {
        const grad = defs.append('linearGradient')
            .attr('id', `bar-grad-${containerId.replace('#','')}-${i}`)
            .attr('x1', '0').attr('y1', '0')
            .attr('x2', '0').attr('y2', '1');
        grad.append('stop').attr('offset', '0%').attr('stop-color', palette[i % palette.length]);
        grad.append('stop').attr('offset', '100%').attr('stop-color', d3.color(palette[i % palette.length]).darker(0.6));
    });

    svg.selectAll('.demo-bar')
        .data(filtered)
        .join('rect')
        .attr('class', 'demo-bar')
        .attr('x', d => {
            const bw = x.bandwidth();
            const barW = Math.min(bw, 60);
            return x(d.category) + (bw - barW) / 2;
        })
        .attr('width', d => Math.min(x.bandwidth(), 60))
        .attr('y', height)
        .attr('height', 0)
        .attr('rx', 6)
        .attr('fill', (d, i) => `url(#bar-grad-${containerId.replace('#','')}-${i})`)
        .style('cursor', 'pointer')
        .on('mousemove', function(event, d) {
            Tooltip.show(`
                <div class="tt-title">${d.category}</div>
                <div class="tt-row"><span class="tt-label">Uninsured Rate</span><span class="tt-value">${d.pctUninsured}%</span></div>
                <div class="tt-row"><span class="tt-label">Uninsured</span><span class="tt-value">${d3.format(',')(d.uninsured)}</span></div>
            `, event);
        })
        .on('mouseout', Tooltip.hide)
        .on("click", function() {
            if (navigator.vibrate) navigator.vibrate(10);
            const el = d3.select(this);
            el.transition().duration(100).attr("transform", "scale(0.95)")
              .transition().duration(100).attr("transform", "scale(1)");
        })
        .transition()
        .duration(800)
        .delay((d, i) => i * 100)
        .attr('y', d => y(d.pctUninsured))
        .attr('height', d => Math.max(0, height - y(d.pctUninsured)));

    svg.selectAll('.bar-label')
        .data(filtered)
        .join('text')
        .attr('x', d => x(d.category) + x.bandwidth() / 2)
        .attr('y', d => y(d.pctUninsured) - 8)
        .attr('text-anchor', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '11px')
        .attr('font-weight', '600')
        .text(d => d.pctUninsured + '%')
        .attr('opacity', 0)
        .transition()
        .duration(600)
        .delay((d, i) => i * 100 + 400)
        .attr('opacity', 1);
}

function drawAllDemographics(demographics, year) {
    const racePalette = ['#6366f1', '#f43f5e', '#f59e0b', '#06b6d4', '#10b981', '#8b5cf6'];
    const incomePalette = ['#06b6d4', '#10b981', '#8b5cf6'];
    const agePalette = ['#0ea5e9', '#6366f1', '#f59e0b'];
    const sexPalette = ['#6366f1', '#f43f5e'];

    drawDemographicChart('#race-container', demographics.byRace, year, racePalette);
    drawDemographicChart('#income-container', demographics.byIncome, year, incomePalette);
    drawDemographicChart('#age-container', demographics.byAge, year, agePalette);
    drawDemographicChart('#sex-container', demographics.bySex, year, sexPalette);
}
