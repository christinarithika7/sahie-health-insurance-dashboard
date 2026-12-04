// SAHIE Dashboard - Main Application Controller

const DATA_URLS = {
    states: 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json',
    trends: 'data/state_trends.json',
    demographics: 'data/demographics.json',
    summary: 'data/summary_stats.json'
};

let appData = {};
let currentYear = 2020;

document.addEventListener('DOMContentLoaded', async () => {
    lucide.createIcons();
    initTheme();
    setupYearListeners();

    try {
        const [us, trends, demographics, summary] = await Promise.all([
            d3.json(DATA_URLS.states),
            d3.json(DATA_URLS.trends),
            d3.json(DATA_URLS.demographics),
            d3.json(DATA_URLS.summary)
        ]);

        appData = { us, trends, demographics, summary };
        
        updateDashboard();
        playEntranceAnimations();
    } catch (e) {
        console.error("Failed to load dashboard data:", e);
    }
});

function setupYearListeners() {
    document.querySelectorAll('.year-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (navigator.vibrate) navigator.vibrate(15);
            document.querySelectorAll('.year-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentYear = parseInt(e.target.dataset.year);
            updateDashboard();
        });
    });
}

function initTheme() {
    const btn = document.getElementById('theme-toggle');
    const isLight = localStorage.getItem('sahie_theme') === 'light';
    if (isLight) {
        document.body.classList.add('light-mode');
        btn.innerHTML = '<i data-lucide="sun"></i>';
    } else {
        btn.innerHTML = '<i data-lucide="moon"></i>';
    }
    lucide.createIcons();
    
    btn.addEventListener('click', () => {
        if (navigator.vibrate) navigator.vibrate(10);
        const isNowLight = document.body.classList.toggle('light-mode');
        btn.innerHTML = isNowLight ? '<i data-lucide="sun"></i>' : '<i data-lucide="moon"></i>';
        lucide.createIcons();
        localStorage.setItem('sahie_theme', isNowLight ? 'light' : 'dark');
        updateDashboard();
    });
}

function updateDashboard() {
    const sum = appData.summary[currentYear];
    if (sum) {
        animateValue('kpi-pop-value', sum.population / 1000000, 1, 'M');
        animateValue('kpi-uninsured-value', sum.uninsured / 1000000, 1, 'M');
        animateValue('kpi-rate-value', sum.uninsured_rate, 1, '%');
    }

    const stateRates = appData.trends.filter(d => d.year === currentYear).sort((a,b) => b.pctUninsured - a.pctUninsured);
    if (stateRates.length > 0) {
        document.getElementById('kpi-highest-value').innerHTML = `${stateRates[0].state}<br><span style="font-size:0.8em;opacity:0.8">(${stateRates[0].pctUninsured}%)</span>`;
        document.getElementById('kpi-lowest-value').innerHTML = `${stateRates[stateRates.length-1].state}<br><span style="font-size:0.8em;opacity:0.8">(${stateRates[stateRates.length-1].pctUninsured}%)</span>`;
    }

    if (window.drawChoropleth) window.drawChoropleth(appData.us, appData.trends, currentYear);
    if (window.drawTrends) window.drawTrends(appData.summary);
    if (window.drawAllDemographics) window.drawAllDemographics(appData.demographics, currentYear);
    if (window.drawInequality) window.drawInequality(appData.trends, currentYear);
    if (window.drawCovidImpact) window.drawCovidImpact(appData.summary, appData.demographics);
}

function animateValue(id, target, decimals, suffix) {
    const el = document.getElementById(id);
    const obj = { val: 0 };
    gsap.to(obj, {
        val: target,
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => el.textContent = obj.val.toFixed(decimals) + suffix
    });
}

function playEntranceAnimations() {
    gsap.to(".kpi-card", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.2)"
    });
    gsap.to(".chart-card", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.3,
        stagger: 0.1,
        ease: "power3.out"
    });
}
