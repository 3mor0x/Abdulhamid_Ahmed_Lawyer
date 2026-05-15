window.addEventListener('mousemove', e => {
    const bgElement = document.getElementById('bg');
    if (bgElement) {
        bgElement.style.setProperty('--x', e.clientX + 'px');
        bgElement.style.setProperty('--y', e.clientY + 'px');
    }
});