// Cool floating particles effect
document.addEventListener('DOMContentLoaded', function() {
    // Create floating particles container
    const particleContainer = document.createElement('div');
    particleContainer.className = 'floating-particles';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    document.body.appendChild(particleContainer);

    // Create particles
    function createParticle() {
        const particle = document.createElement('div');
        const colors = ['#00d4ff', '#b857ff', '#39ff14', '#ff006e', '#f39c12'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: ${color};
            border-radius: 50%;
            left: ${Math.random() * 100}vw;
            top: ${Math.random() * 100}vh;
            opacity: ${Math.random() * 0.5 + 0.3};
            box-shadow: 0 0 10px ${color};
            animation: particleFloat ${Math.random() * 10 + 15}s infinite linear;
        `;
        
        particleContainer.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 25000);
    }

    // Create particles periodically
    setInterval(createParticle, 200);
    
    // Initial particles
    for (let i = 0; i < 50; i++) {
        setTimeout(createParticle, i * 50);
    }

    // Add cool cursor trail effect
    let mouseTrail = [];
    document.addEventListener('mousemove', function(e) {
        if (mouseTrail.length > 10) {
            const oldTrail = mouseTrail.shift();
            if (oldTrail && oldTrail.parentNode) {
                oldTrail.parentNode.removeChild(oldTrail);
            }
        }

        const trail = document.createElement('div');
        trail.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 8px;
            height: 8px;
            background: radial-gradient(circle, #00d4ff, transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: trailFade 0.5s ease-out forwards;
        `;
        document.body.appendChild(trail);
        mouseTrail.push(trail);
    });

    // Add style for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes trailFade {
            0% { opacity: 0.8; transform: scale(1); }
            100% { opacity: 0; transform: scale(0.3); }
        }
    `;
    document.head.appendChild(style);
});