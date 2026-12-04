const Tooltip = {
    show: function(html, event) {
        const tt = document.getElementById('tooltip');
        tt.innerHTML = html;
        tt.classList.add('visible');
        tt.style.opacity = 1; // Fallback
        
        let x = event.clientX + 15;
        let y = event.clientY + 15;
        
        // boundary checks
        const bounds = tt.getBoundingClientRect();
        if (x + bounds.width > window.innerWidth) x = event.clientX - bounds.width - 15;
        if (y + bounds.height > window.innerHeight) y = event.clientY - bounds.height - 15;
        
        tt.style.left = x + 'px';
        tt.style.top = y + 'px';
    },
    hide: function() {
        const tt = document.getElementById('tooltip');
        tt.classList.remove('visible');
        tt.style.opacity = 0; // Fallback
    }
};
