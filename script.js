// Main JavaScript for Hello World Journey Interactive Website

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollAnimations();
    initializeProgressBar();
    initializeTypewriterEffect();
    initializeInteractiveElements();
    initializeTimelineAnimations();
    initializeDoodleAnimations();
    initializeParticleEffects();
    initializeExpandableSections();
});

// Navigation System
function initializeNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const headerOffset = 120;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu after clicking
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });

    // Highlight active navigation link
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('.chapter');
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop <= 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Scroll-based Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Trigger specific animations based on element type
                if (entry.target.classList.contains('detective-scene')) {
                    animateDetectiveScene(entry.target);
                } else if (entry.target.classList.contains('token-lineup')) {
                    animateTokenLineup(entry.target);
                } else if (entry.target.classList.contains('tree-growth-animation')) {
                    animateTreeGrowth(entry.target);
                } else if (entry.target.classList.contains('mandala')) {
                    animateMandala(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll(`
        .chapter-header,
        .handwritten-note,
        .data-flow-container,
        .binary-animation,
        .detective-scene,
        .token-lineup,
        .tree-growth-animation,
        .memory-structure,
        .timeline-container,
        .mandala,
        .final-message,
        .exploration-map
    `);

    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Progress Bar
function initializeProgressBar() {
    const progressBar = document.getElementById('progress-bar');
    
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset;
        const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
        
        progressBar.style.width = Math.min(progress, 100) + '%';
    });
}

// Typewriter Effect for Code
function initializeTypewriterEffect() {
    const typingText = document.querySelector('.typing-text');
    if (!typingText) return;
    
    const text = 'print("Hello World")';
    let i = 0;
    
    // Clear initial text
    typingText.textContent = '';
    typingText.style.opacity = '1';
    
    function typeWriter() {
        if (i < text.length) {
            typingText.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 150);
        } else {
            // Add breathing animation after typing completes
            setTimeout(() => {
                typingText.style.animation = 'codeBreath 2s ease-in-out infinite';
            }, 1000);
        }
    }
    
    setTimeout(typeWriter, 1000);
}

// Interactive Elements
function initializeInteractiveElements() {
    // Binary animation triggers
    const binaryBytes = document.querySelectorAll('.byte');
    binaryBytes.forEach((byte, index) => {
        byte.addEventListener('click', () => {
            byte.style.animation = 'none';
            byte.offsetHeight; // Trigger reflow
            byte.style.animation = `byteGlow 0.5s ease-out`;
            
            // Show corresponding letter
            setTimeout(() => {
                const letterTransform = document.querySelector('.letter-transform');
                if (letterTransform) {
                    letterTransform.style.animation = 'textAppear 0.5s ease-out';
                }
            }, 200);
        });
    });

    // State machine interactions
    const states = document.querySelectorAll('.state');
    states.forEach((state, index) => {
        state.addEventListener('click', () => {
            states.forEach(s => s.classList.remove('active'));
            state.classList.add('active');
            
            // Animate transition
            if (index < states.length - 1) {
                setTimeout(() => {
                    states.forEach(s => s.classList.remove('active'));
                    states[index + 1].classList.add('active');
                }, 1500);
            }
        });
    });

    // Token interactions
    const tokens = document.querySelectorAll('.token');
    tokens.forEach(token => {
        token.addEventListener('mouseenter', () => {
            token.style.animation = 'tokenHighlight 0.5s ease-out';
        });
        
        token.addEventListener('mouseleave', () => {
            token.style.animation = 'tokenFloat 2s ease-in-out infinite';
        });
    });

    // Timeline interactions
    const activityBlocks = document.querySelectorAll('.activity-block');
    activityBlocks.forEach(block => {
        block.addEventListener('click', () => {
            const timeInfo = block.getAttribute('data-time');
            showTimelineInfo(timeInfo, block);
        });
    });
}

// Expandable Sections System
function initializeExpandableSections() {
    const expandButtons = document.querySelectorAll('.expand-btn');
    
    expandButtons.forEach(button => {
        const expandableContent = button.closest('.expandable-content');
        const hiddenContent = expandableContent.querySelector('.hidden-content');
        
        // Set initial state
        hiddenContent.style.maxHeight = '0';
        hiddenContent.style.overflow = 'hidden';
        hiddenContent.style.transition = 'max-height 0.5s ease-out, padding 0.3s ease-out';
        hiddenContent.style.padding = '0 1rem';
        
        button.addEventListener('click', () => {
            const isExpanded = expandableContent.classList.contains('expanded');
            
            if (!isExpanded) {
                // Expand
                expandableContent.classList.add('expanded');
                hiddenContent.style.maxHeight = hiddenContent.scrollHeight + 'px';
                hiddenContent.style.padding = '1rem';
                button.innerHTML = button.innerHTML.replace('Show', 'Hide').replace('🔍', '📖');
                
                // Add expand animation
                hiddenContent.style.animation = 'expandFadeIn 0.5s ease-out forwards';
                
                // Animate child elements
                const childElements = hiddenContent.querySelectorAll('.detail-list li, .code-block, .utf8-rules .rule-item, .assembly-instruction, .syscall-step');
                childElements.forEach((element, index) => {
                    element.style.animation = `slideInFromLeft 0.4s ease-out forwards ${index * 0.1}s`;
                });
                
            } else {
                // Collapse
                expandableContent.classList.remove('expanded');
                hiddenContent.style.maxHeight = '0';
                hiddenContent.style.padding = '0 1rem';
                button.innerHTML = button.innerHTML.replace('Hide', 'Show').replace('📖', '🔍');
                
                // Add collapse animation
                hiddenContent.style.animation = 'collapseFadeOut 0.3s ease-out forwards';
            }
        });
    });
}

// Detective Scene Animation
function animateDetectiveScene(element) {
    const magnifyingGlass = element.querySelector('.magnifying-glass');
    const logEntries = element.querySelectorAll('.log-entry');
    const verdict = element.querySelector('.log-verdict');
    
    setTimeout(() => {
        magnifyingGlass.style.animation = 'magnifySearch 1s ease-out';
    }, 500);
    
    logEntries.forEach((entry, index) => {
        setTimeout(() => {
            entry.style.animation = `logAppear 0.5s ease-out both`;
        }, 1000 + (index * 300));
    });
    
    setTimeout(() => {
        verdict.style.animation = 'verdictReveal 1s ease-out both';
    }, 2500);
}

// Token Lineup Animation
function animateTokenLineup(element) {
    const tokens = element.querySelectorAll('.token');
    tokens.forEach((token, index) => {
        setTimeout(() => {
            token.style.animation = `tokenEnter 0.8s ease-out both`;
            token.style.animationDelay = `${index * 0.2}s`;
        }, 500);
    });
}

// Tree Growth Animation
function animateTreeGrowth(element) {
    const nodes = element.querySelectorAll('.tree-node');
    const branches = element.querySelectorAll('.tree-branch::before');
    const leaves = element.querySelectorAll('.leaf');
    
    nodes.forEach((node, index) => {
        setTimeout(() => {
            node.style.animation = 'nodeGrow 1s ease-out both';
        }, index * 500);
    });
    
    setTimeout(() => {
        leaves.forEach((leaf, index) => {
            leaf.style.animation = `leafGrow 0.8s ease-out both`;
            leaf.style.animationDelay = `${index * 0.2}s`;
        });
    }, 1500);
}

// Mandala Animation
function animateMandala(element) {
    const elements = element.querySelectorAll('.mandala-element');
    const streams = element.querySelectorAll('.stream');
    
    elements.forEach((elem, index) => {
        setTimeout(() => {
            elem.style.animation = `elementAppear 1s ease-out both, elementFloat 3s ease-in-out infinite ${index * 0.5}s`;
        }, index * 200);
    });
    
    streams.forEach((stream, index) => {
        setTimeout(() => {
            stream.style.animation = `streamFlow 3s ease-in-out infinite ${index * 1}s`;
        }, 1000);
    });
}

// Timeline Animations
function initializeTimelineAnimations() {
    const scrubber = document.getElementById('timeline-scrubber');
    const tracks = document.querySelectorAll('.timeline-track');
    
    if (!scrubber) return;
    
    // Animated scrubber movement
    let position = 0;
    const totalTime = 10000; // 10 seconds total
    const updateInterval = 50;
    
    function moveScrubber() {
        position += updateInterval;
        const percentage = (position / totalTime) * 100;
        
        if (percentage <= 100) {
            scrubber.style.left = `${percentage}%`;
            
            // Highlight active blocks
            tracks.forEach(track => {
                const blocks = track.querySelectorAll('.activity-block');
                blocks.forEach(block => {
                    const blockLeft = parseFloat(block.style.left);
                    const blockWidth = parseFloat(block.style.width);
                    const blockEnd = blockLeft + blockWidth;
                    
                    if (percentage >= blockLeft && percentage <= blockEnd) {
                        block.classList.add('active');
                    } else {
                        block.classList.remove('active');
                    }
                });
            });
            
            requestAnimationFrame(() => setTimeout(moveScrubber, updateInterval));
        } else {
            // Reset animation
            position = 0;
            setTimeout(moveScrubber, 2000);
        }
    }
    
    // Start timeline animation when visible
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(moveScrubber, 1000);
            }
        });
    }, { threshold: 0.5 });
    
    const timelineContainer = document.querySelector('.timeline-container');
    if (timelineContainer) {
        timelineObserver.observe(timelineContainer);
    }
}

// Doodle Animations
function initializeDoodleAnimations() {
    // Computer screen glow effect
    const screens = document.querySelectorAll('.screen-glow');
    screens.forEach(screen => {
        setInterval(() => {
            screen.style.animation = 'none';
            screen.offsetHeight; // Trigger reflow
            screen.style.animation = 'screenGlow 2s ease-in-out';
        }, 3000);
    });
    
    // Disk spinning animation
    const disks = document.querySelectorAll('.disk.spinning');
    disks.forEach(disk => {
        let rotationSpeed = 1;
        
        disk.addEventListener('mouseenter', () => {
            rotationSpeed = 3;
            disk.style.animationDuration = `${3/rotationSpeed}s`;
        });
        
        disk.addEventListener('mouseleave', () => {
            rotationSpeed = 1;
            disk.style.animationDuration = '3s';
        });
    });
    
    // Eye tracking effect
    const pupils = document.querySelectorAll('.pupil');
    pupils.forEach(pupil => {
        document.addEventListener('mousemove', (e) => {
            const eye = pupil.parentElement;
            const rect = eye.getBoundingClientRect();
            const eyeCenterX = rect.left + rect.width / 2;
            const eyeCenterY = rect.top + rect.height / 2;
            
            const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
            const distance = Math.min(15, Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY) * 0.1);
            
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            pupil.style.transform = `translate(${-50 + x}%, ${-50 + y}%)`;
        });
    });
}

// Particle Effects
function initializeParticleEffects() {
    // Data particles in flow animations
    const dataStreams = document.querySelectorAll('.data-stream');
    dataStreams.forEach(stream => {
        setInterval(createDataParticle, 1000);
        
        function createDataParticle() {
            const particle = document.createElement('div');
            particle.className = 'data-particle';
            particle.style.cssText = `
                position: absolute;
                width: 8px;
                height: 8px;
                background: var(--doodle-blue);
                border-radius: 50%;
                left: 0;
                top: 50%;
                transform: translateY(-50%);
                animation: particleMove 2s linear;
            `;
            
            stream.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2000);
        }
    });
    
    // Sparkle effects
    createSparkleEffects();
}

// Sparkle Effects
function createSparkleEffects() {
    const sparkleContainers = document.querySelectorAll('.sparkle');
    
    sparkleContainers.forEach(container => {
        setInterval(() => {
            createSparkle(container);
        }, 1500);
    });
    
    function createSparkle(container) {
        const sparkle = document.createElement('span');
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: absolute;
            pointer-events: none;
            font-size: ${Math.random() * 10 + 10}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: sparkleFloat 2s ease-out forwards;
            z-index: 10;
        `;
        
        container.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }
}

// Timeline Info Display
function showTimelineInfo(timeInfo, block) {
    // Remove existing info displays
    const existingInfo = document.querySelectorAll('.timeline-info');
    existingInfo.forEach(info => info.remove());
    
    // Create info display
    const infoDiv = document.createElement('div');
    infoDiv.className = 'timeline-info';
    infoDiv.innerHTML = `
        <div class="info-content">
            <div class="info-time">${timeInfo}</div>
            <div class="info-description">${getTimelineDescription(timeInfo)}</div>
        </div>
    `;
    
    infoDiv.style.cssText = `
        position: absolute;
        top: -60px;
        left: 50%;
        transform: translateX(-50%);
        background: white;
        border: 2px solid var(--doodle-blue);
        border-radius: 10px;
        padding: 1rem;
        z-index: 100;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        animation: infoAppear 0.3s ease-out;
        min-width: 200px;
    `;
    
    block.style.position = 'relative';
    block.appendChild(infoDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (infoDiv.parentNode) {
            infoDiv.remove();
        }
    }, 3000);
}

function getTimelineDescription(timeInfo) {
    const descriptions = {
        '0-50ms': 'Complete execution from start to visual perception',
        '2-40ms': 'Memory operations and data processing',
        '16-50ms': 'Graphics rendering and display output',
        '16-50ms': 'LCD panel updates and photon emission'
    };
    return descriptions[timeInfo] || 'Processing timeline event';
}

// Utility Functions
function addCustomCSS() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes magnifySearch {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        @keyframes tokenEnter {
            from { 
                opacity: 0; 
                transform: translateX(-50px) rotate(-10deg); 
            }
            to { 
                opacity: 1; 
                transform: translateX(0) rotate(-1deg); 
            }
        }
        
        @keyframes tokenHighlight {
            0% { transform: rotate(-1deg) scale(1); }
            50% { transform: rotate(0deg) scale(1.1); }
            100% { transform: rotate(-1deg) scale(1); }
        }
        
        @keyframes elementAppear {
            from { 
                opacity: 0; 
                transform: scale(0) rotate(-90deg); 
            }
            to { 
                opacity: 1; 
                transform: scale(1) rotate(0deg); 
            }
        }
        
        @keyframes particleMove {
            0% { 
                left: 0; 
                opacity: 1; 
            }
            100% { 
                left: 100%; 
                opacity: 0; 
            }
        }
        
        @keyframes sparkleFloat {
            0% { 
                opacity: 0; 
                transform: translateY(0) rotate(0deg) scale(0); 
            }
            50% { 
                opacity: 1; 
                transform: translateY(-20px) rotate(180deg) scale(1); 
            }
            100% { 
                opacity: 0; 
                transform: translateY(-40px) rotate(360deg) scale(0); 
            }
        }
        
        @keyframes infoAppear {
            from { 
                opacity: 0; 
                transform: translateX(-50%) translateY(10px); 
            }
            to { 
                opacity: 1; 
                transform: translateX(-50%) translateY(0); 
            }
        }
        
        @keyframes codeBreath {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }
        
        .timeline-track .activity-block.active {
            transform: scaleY(1.2);
            box-shadow: 0 0 20px rgba(52, 152, 219, 0.5);
            z-index: 5;
        }
        
        .nav-link.active {
            color: var(--doodle-blue);
            background: rgba(52, 152, 219, 0.1);
        }
        
        @keyframes expandFadeIn {
            0% { 
                opacity: 0;
                transform: translateY(-10px);
            }
            100% { 
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes collapseFadeOut {
            0% { 
                opacity: 1;
                transform: translateY(0);
            }
            100% { 
                opacity: 0;
                transform: translateY(-10px);
            }
        }
        
        @keyframes slideInFromLeft {
            0% { 
                opacity: 0;
                transform: translateX(-20px);
            }
            100% { 
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        .expandable-content .expand-btn {
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 0.5rem 1rem;
            border-radius: 8px;
            font-family: 'Architects Daughter', cursive;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.3s ease;
            margin: 1rem 0;
        }
        
        .expandable-content .expand-btn:hover {
            background: var(--accent-color);
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }
        
        .hidden-content {
            background: rgba(52, 152, 219, 0.05);
            border-left: 3px solid var(--primary-color);
            margin-top: 0.5rem;
        }
        
        .detail-list li {
            opacity: 0;
            transform: translateX(-20px);
        }
        
        .assembly-instruction, .syscall-step {
            opacity: 0;
            transform: translateX(-20px);
        }
    `;
    document.head.appendChild(style);
}

// Initialize custom CSS
addCustomCSS();

// Performance optimization
function optimizeAnimations() {
    // Reduce animations on slow devices
    const isSlowDevice = navigator.hardwareConcurrency < 4 || 
                        /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isSlowDevice) {
        document.documentElement.classList.add('reduced-motion');
        
        const style = document.createElement('style');
        style.textContent = `
            .reduced-motion * {
                animation-duration: 0.5s !important;
                animation-iteration-count: 1 !important;
            }
            
            .reduced-motion .mandala {
                animation: none !important;
            }
            
            .reduced-motion .spinning {
                animation-duration: 5s !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize performance optimizations
optimizeAnimations();

// Preload critical resources
function preloadResources() {
    const criticalFonts = [
        'https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&display=swap',
        'https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&display=swap',
        'https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500&display=swap'
    ];
    
    criticalFonts.forEach(font => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = font;
        link.as = 'style';
        document.head.appendChild(link);
    });
}

// Initialize resource preloading
preloadResources();

// Easter egg - Konami Code
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        triggerEasterEgg();
    }
});

function triggerEasterEgg() {
    // Secret animation mode
    document.body.style.animation = 'rainbow 2s ease-in-out infinite';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 10000);
    
    // Show secret message
    const message = document.createElement('div');
    message.innerHTML = '🎉 You found the secret! The real magic is in the details! 🎉';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--doodle-blue);
        color: white;
        padding: 2rem;
        border-radius: 20px;
        font-size: 1.5rem;
        font-weight: 700;
        z-index: 10000;
        animation: bounceIn 1s ease-out;
        text-align: center;
        box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.remove();
    }, 5000);
}

console.log('🚀 Hello World Journey initialized!');
console.log('💡 Tip: Try the Konami Code for a surprise!');
console.log('🎨 Made with ❤️ for curious minds');