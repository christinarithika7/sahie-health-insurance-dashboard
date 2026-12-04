function drawTrends(summary) {
    const container = d3.select('#trends-container');
    container.selectAll('*').remove();

    const rect = container.node().getBoundingClientRect();
    const margin = { top: 20, right: 30, bottom: 40, left: 50 };
    const width = rect.width - margin.left - margin.right;
    const height = 360 - margin.top - margin.bottom;

    const svg = container.append('svg')
        .attr('width', rect.width)
        .attr('height', 360)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    const data = Object.entries(summary).map(([year, d]) => ({ year: parseInt(year), ...d })).sort((a,b) => a.year - b.year);

    const x = d3.scaleLinear()
        .domain(d3.extent(data, d => d.year))
        .range([0, width]);

    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.uninsured_rate) * 1.3])
        .range([height, 0]);

    svg.append('g')
        .attr('class', 'grid')
        .call(d3.axisLeft(y).ticks(6).tickSize(-width).tickFormat(''));

    svg.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x).ticks(5).tickFormat(d3.format('d')));

    svg.append('g')
        .attr('class', 'axis')
        .call(d3.axisLeft(y).ticks(6).tickFormat(d => d + '%'));

    // Highlight COVID Period
    svg.append('rect')
        .attr('x', x(2020))
        .attr('width', x(2021) - x(2020))
        .attr('y', 0)
        .attr('height', height)
        .attr('fill', 'rgba(244, 63, 94, 0.05)');
    
    svg.append('text')
        .attr('x', x(2020.5))
        .attr('y', 20)
        .attr('text-anchor', 'middle')
        .attr('fill', '#f43f5e')
        .attr('font-size', '10px')
        .attr('font-weight', '500')
        .text('COVID-19 Period');

    const line = d3.line()
        .x(d => x(d.year))
        .y(d => y(d.uninsured_rate))
        .curve(d3.curveMonotoneX);

    const path = svg.append('path')
        .datum(data)
        .attr('fill', 'none')
        .attr('stroke', '#6366f1')
        .attr('stroke-width', 3)
        .attr('d', line);

    const totalLength = path.node().getTotalLength();
    path.attr("stroke-dasharray", totalLength + " " + totalLength)
        .attr("stroke-dashoffset", totalLength)
        .transition()
        .duration(1500)
        .ease(d3.easeLinear)
        .attr("stroke-dashoffset", 0);

    const dots = svg.selectAll('.dot')
        .data(data)
        .enter().append('g')
        .attr('class', 'dot');

    dots.append('circle')
        .attr('cx', d => x(d.year))
        .attr('cy', d => y(d.uninsured_rate))
        .attr('r', 5)
        .attr('fill', '#6366f1')
        .attr('stroke', 'var(--bg-card)')
        .attr('stroke-width', 2)
        .style('opacity', 0)
        .transition()
        .delay((d, i) => i * 300)
        .duration(300)
        .style('opacity', 1);

    dots.append('text')
        .attr('x', d => x(d.year))
        .attr('y', d => y(d.uninsured_rate) - 15)
        .attr('text-anchor', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '11px')
        .attr('font-weight', '600')
        .text(d => d.uninsured_rate + '%')
        .style('opacity', 0)
        .transition()
        .delay((d, i) => i * 300 + 100)
        .duration(300)
        .style('opacity', 1);
}
