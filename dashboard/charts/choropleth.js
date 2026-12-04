function drawChoropleth(us, trends, year) {
    const container = d3.select('#map-container');
    container.selectAll('*').remove();

    const rect = container.node().getBoundingClientRect();
    const width = rect.width;
    const height = 360;

    const svg = container.append('svg')
        .attr('width', width)
        .attr('height', height)
        .style('overflow', 'visible');

    const projection = d3.geoAlbersUsa()
        .scale(width * 1.2)
        .translate([width / 2, height / 2]);

    const path = d3.geoPath().projection(projection);

    const yearData = trends.filter(d => d.year === year);
    const dataMap = new Map(yearData.map(d => [d.state, d]));

    const colorScale = d3.scaleSequential(d3.interpolateBlues)
        .domain([d3.min(yearData, d => d.pctUninsured), d3.max(yearData, d => d.pctUninsured)]);

    svg.append('g')
        .selectAll('path')
        .data(topojson.feature(us, us.objects.states).features)
        .join('path')
        .attr('d', path)
        .attr('fill', d => {
            const stateInfo = dataMap.get(d.properties.name);
            return stateInfo ? colorScale(stateInfo.pctUninsured) : '#e2e8f0';
        })
        .attr('stroke', '#ffffff')
        .attr('stroke-width', 0.5)
        .attr('stroke-linejoin', 'round')
        .style('cursor', 'pointer')
        .style('transition', 'fill 0.3s ease, opacity 0.3s ease')
        .on('mousemove', function(event, d) {
            const stateInfo = dataMap.get(d.properties.name);
            d3.select(this).attr('stroke', '#0f172a').attr('stroke-width', 2).raise();
            
            if (stateInfo) {
                Tooltip.show(`
                    <div class="tt-title">${d.properties.name}</div>
                    <div class="tt-row"><span class="tt-label">Uninsured Rate</span><span class="tt-value">${stateInfo.pctUninsured}%</span></div>
                    <div class="tt-row"><span class="tt-label">Uninsured</span><span class="tt-value">${d3.format(',')(stateInfo.uninsured)}</span></div>
                    <div class="tt-row"><span class="tt-label">Population</span><span class="tt-value">${d3.format(',')(stateInfo.population)}</span></div>
                `, event);
            }
        })
        .on('mouseout', function(event, d) {
            d3.select(this).attr('stroke', '#ffffff').attr('stroke-width', 0.5);
            Tooltip.hide();
        })
        .on('click', function() {
            if (navigator.vibrate) navigator.vibrate(10);
            const el = d3.select(this);
            el.transition().duration(100).style("opacity", 0.7)
              .transition().duration(100).style("opacity", 1);
        });

    const legendW = 200;
    const legendH = 10;
    const legend = svg.append('g').attr('transform', `translate(${width - legendW - 20}, ${height - 40})`);

    const defs = svg.append('defs');
    const linearGradient = defs.append('linearGradient').attr('id', 'map-grad');
    
    linearGradient.selectAll('stop')
        .data(colorScale.ticks().map((t, i, n) => ({ offset: `${100*i/n.length}%`, color: colorScale(t) })))
        .enter().append('stop')
        .attr('offset', d => d.offset)
        .attr('stop-color', d => d.color);

    legend.append('rect')
        .attr('width', legendW).attr('height', legendH)
        .style('fill', 'url(#map-grad)')
        .attr('rx', 4);

    const legendScale = d3.scaleLinear().domain(colorScale.domain()).range([0, legendW]);
    legend.append('g')
        .attr('transform', `translate(0, ${legendH})`)
        .call(d3.axisBottom(legendScale).ticks(4).tickFormat(d => d + '%').tickSize(4))
        .select('.domain').remove();
}
