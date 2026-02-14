document.querySelectorAll('.panel').forEach(panel => {
    panel.addEventListener('mousedown', () => {
        panel.style.transform = "scale(0.98) rotate(0deg)";
    });
    
    panel.addEventListener('mouseup', () => {
        // Return to a slight random tilt
        const tilt = Math.random() > 0.5 ? "1deg" : "-1deg";
        panel.style.transform = `scale(1) rotate(${tilt})`;
    });
});