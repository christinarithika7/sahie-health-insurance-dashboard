function drawCovidImpact(summaryStats, demographics) {
    const container = d3.select('#covid-container');
    container.selectAll('*').remove();

    const rect = container.node().getBoundingClientRect();
    const margin = { top: 20, right: 30, bottom: 50, left: 55 };
    const width = rect.width - margin.left - margin.right;
    const height = 320 - margin.top - margin.bottom;

    const svg = container.append('svg')
        .attr('width', rect.width)
        .attr('height', 320)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

    const periods = [
        { label: 'Pre-COVID\n(2018-19)', years: [2018, 2019] },
        { label: 'During COVID\n(2020-21)', years: [2020, 2021] },
        { label: 'Recovery\n(2022)', years: [2022] }
    ];

    const raceCategories = [...new Set(demographics.byRace
        .filter(d => !d.category.startsWith('All'))
        .map(d => d.category))];

    const groupedData = [];
    raceCategories.forEach(race => {
        periods.forEach(period => {
            const records = demographics.byRace.filter(d =>
                d.category === race && period.years.includes(d.year)
            );
            const avgRate = records.length > 0
                ? d3.mean(records, d => d.pctUninsured)
                : 0;
            groupedData.push({
                race,
                period: period.label,
                pctUninsured: +avgRate.toFixed(1)
            });
        });
    });

    const x0 = d3.scaleBand()
        .domain(raceCategories)
        .range([0, width])
        .paddingInner(0.4);

    const x1 = d3.scaleBand()
        .domain(periods.map(p => p.label))
        .range([0, x0.bandwidth()])
        .padding(0.15);

    const y = d3.scaleLinear()
        .domain([0, d3.max(groupedData, d => d.pctUninsured) * 1.15])
        .range([height, 0]);

    const periodColors = {
        [periods[0].label]: '#06b6d4',
        [periods[1].label]: '#f43f5e',
        [periods[2].label]: '#10b981'
    };

    svg.append('g')
        .attr('class', 'grid')
        .call(d3.axisLeft(y).ticks(5).tickSize(-width).tickFormat(''));

    svg.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x0))
        .selectAll('text')
        .attr('transform', 'rotate(-15)')
        .style('text-anchor', 'end')
        .attr('dx', '-0.3em');

    svg.append('g')
        .attr('class', 'axis')
        .call(d3.axisLeft(y).ticks(5).tickFormat(d => d + '%'));

    const raceGroups = svg.selectAll('.race-group')
        .data(raceCategories)
        .join('g')
        .attr('transform', d => `translate(${x0(d)},0)`);

    raceGroups.selectAll('rect')
        .data(race => groupedData.filter(d => d.race === race))
        .join('rect')
        .attr('x', d => {
            const bw = x1.bandwidth();
            const barW = Math.min(bw, 40);
            return x1(d.period) + (bw - barW) / 2;
        })
        .attr('width', d => Math.min(x1.bandwidth(), 40))
        .attr('y', height)
        .attr('height', 0)
        .attr('rx', 4)
        .attr('fill', d => periodColors[d.period])
        .attr('opacity', 0.85)
        .style('cursor', 'pointer')
        .on('mousemove', function(event, d) {
            Tooltip.show(`
                <div class="tt-title">${d.race}</div>
                <div class="tt-row"><span class="tt-label">Period</span><span class="tt-value">${d.period.replace('\n', ' ')}</span></div>
                <div class="tt-row"><span class="tt-label">Avg Uninsured</span><span class="tt-value">${d.pctUninsured}%</span></div>
            `, event);
        })
        .on('mouseout', Tooltip.hide)
        .transition()
        .duration(800)
        .delay((d, i) => i * 120)
        .attr('y', d => y(d.pctUninsured))
        .attr('height', d => Math.max(0, height - y(d.pctUninsured)));

    const legend = svg.append('g')
        .attr('transform', `translate(${width - 200}, -5)`);

    periods.forEach((p, i) => {
        const g = legend.append('g').attr('transform', `translate(${i * 70}, 0)`);
        g.append('rect')
            .attr('width', 12).attr('height', 12).attr('rx', 3)
            .attr('fill', periodColors[p.label]);
        g.append('text')
            .attr('x', 16).attr('y', 10)
            .attr('fill', '#94a3b8')
            .attr('font-size', '10px')
            .text(p.label.split('\n')[0]);
    });
}
