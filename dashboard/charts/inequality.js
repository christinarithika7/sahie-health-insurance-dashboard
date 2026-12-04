// Inequality Gap Chart - Dumbbell / Lollipop
function drawInequality(trends, year) {
    const container = d3.select('#inequality-container');
    container.selectAll('*').remove();

    const rect = container.node().getBoundingClientRect();
    const margin = { top: 30, right: 40, bottom: 40, left: 100 };
    const width = rect.width - margin.left - margin.right;
    const height = 320 - margin.top - margin.bottom;

    const svg = container.append('svg')
        .attr('width', rect.width)
        .attr('height', 320)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    // Get lowest and highest states for the given year
    const yearData = trends.filter(d => d.year === year).sort((a,b) => a.pctUninsured - b.pctUninsured);
    if(yearData.length < 2) return;
    
    const lowest = yearData[0];
    const highest = yearData[yearData.length - 1];

    const data = [
        { label: 'Uninsured Rate', low: lowest.pctUninsured, high: highest.pctUninsured, lowState: lowest.state, highState: highest.state }
    ];

    const x = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.high) * 1.2])
        .range([0, width]);

    const y = d3.scaleBand()
        .domain(data.map(d => d.label))
        .range([0, height])
        .padding(0.6);

    svg.append('g')
        .attr('class', 'grid')
        .call(d3.axisBottom(x).ticks(6).tickSize(-height).tickFormat(''))
        .attr('transform', `translate(0,${height})`);

    svg.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x).ticks(6).tickFormat(d => d + '%'));

    svg.append('g')
        .attr('class', 'axis')
        .call(d3.axisLeft(y).tickSize(0))
        .selectAll('text')
        .attr('font-weight', '600')
        .attr('dx', '-10px');

    const gapGroups = svg.selectAll('.gap-group')
        .data(data)
        .enter().append('g')
        .attr('class', 'gap-group')
        .attr('transform', d => `translate(0, ${y(d.label) + y.bandwidth()/2})`);

    // Line connecting them
    gapGroups.append('line')
        .attr('x1', d => x(d.low))
        .attr('x2', d => x(d.low)) // start at low, transition to high
        .attr('y1', 0)
        .attr('y2', 0)
        .attr('stroke', '#cbd5e1')
        .attr('stroke-width', 4)
        .transition()
        .duration(1000)
        .attr('x2', d => x(d.high));

    // Low circle
    gapGroups.append('circle')
        .attr('cx', d => x(d.low))
        .attr('cy', 0)
        .attr('r', 8)
        .attr('fill', '#10b981')
        .style('cursor', 'pointer')
        .on('mousemove', function(event, d) {
            Tooltip.show(`
                <div class="tt-title">${d.lowState} - Lowest</div>
                <div class="tt-row"><span class="tt-label">Uninsured Rate</span><span class="tt-value">${d.low}%</span></div>
            `, event);
        })
        .on('mouseout', Tooltip.hide);

    // High circle
    gapGroups.append('circle')
        .attr('cx', d => x(d.low)) // start at low, transition to high
        .attr('cy', 0)
        .attr('r', 8)
        .attr('fill', '#f43f5e')
        .style('cursor', 'pointer')
        .on('mousemove', function(event, d) {
            Tooltip.show(`
                <div class="tt-title">${d.highState} - Highest</div>
                <div class="tt-row"><span class="tt-label">Uninsured Rate</span><span class="tt-value">${d.high}%</span></div>
            `, event);
        })
        .on('mouseout', Tooltip.hide)
        .transition()
        .duration(1000)
        .attr('cx', d => x(d.high));

    // Labels
    gapGroups.append('text')
        .attr('x', d => x(d.low))
        .attr('y', -15)
        .attr('text-anchor', 'middle')
        .attr('fill', '#10b981')
        .attr('font-size', '12px')
        .attr('font-weight', '600')
        .text(d => `${d.lowState} (${d.low}%)`)
        .style('opacity', 0)
        .transition().delay(500).duration(500).style('opacity', 1);

    gapGroups.append('text')
        .attr('x', d => x(d.high))
        .attr('y', -15)
        .attr('text-anchor', 'middle')
        .attr('fill', '#f43f5e')
        .attr('font-size', '12px')
        .attr('font-weight', '600')
        .text(d => `${d.highState} (${d.high}%)`)
        .style('opacity', 0)
        .transition().delay(1000).duration(500).style('opacity', 1);
        
    // Diff text
    gapGroups.append('text')
        .attr('x', d => x(d.low) + (x(d.high) - x(d.low))/2)
        .attr('y', 15)
        .attr('text-anchor', 'middle')
        .attr('fill', '#64748b')
        .attr('font-size', '11px')
        .text(d => `Gap: ${(d.high - d.low).toFixed(1)}%`)
        .style('opacity', 0)
        .transition().delay(1200).duration(500).style('opacity', 1);
}
