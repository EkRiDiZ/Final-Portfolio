// ===============================
// DEATHLY HALLOWS INITIATION - FIXED
// ===============================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded - Master of Death');

    /* ========= DOM REFERENCES ========= */
    const entryScreen = document.getElementById('entry-screen');
    const mainContent = document.getElementById('main-content');
    const oathText = document.getElementById('oath-text');
    const instruction = document.getElementById('instruction');
    const hallowsSigil = document.getElementById('hallows-sigil');
    const hallowCount = document.getElementById('hallow-count');
    const centerGlow = document.getElementById('center-glow');
    const currentYear = document.getElementById('current-year');

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    /* ========= STATE VARIABLES ========= */
    let activatedHallows = 0;
    let hallowsActivated = {
        wand: false,
        cloak: false,
        stone: false
    };

    /* ========= ENTRY TIMELINE ========= */
    const entryTimeline = gsap.timeline();

    entryTimeline
        .to(oathText, {
            opacity: 1,
            duration: 2,
            ease: "power2.out"
        })
        .to(instruction, {
            opacity: 1,
            duration: 1.5,
            ease: "power2.out"
        }, "-=1.5")
        .to(hallowsSigil, {
            opacity: 1,
            duration: 1.5,
            ease: "power2.out"
        }, "-=1")
        .to('.hallow-counter', {
            opacity: 1,
            duration: 1,
            ease: "power2.out"
        }, "-=0.5");

    /* ========= INITIALIZE HALLOWS ========= */
    function initializeHallows() {
        const dotGroups = document.querySelectorAll('.hallow-dot-group');
        
        dotGroups.forEach(group => {
            const dot = group.querySelector('.hallow-dot');
            
            // Reset state
            dot.classList.remove('activated');
            dot.style.cursor = 'pointer';
            
            // Add click event
            group.addEventListener('click', (e) => {
                if (!dot.classList.contains('activated')) {
                    const hallowType = group.dataset.hallow;
                    activateHallow(dot, hallowType);
                }
                e.stopPropagation();
            });
            
            // Enhanced hover effects
            group.addEventListener('mouseenter', () => {
                if (!dot.classList.contains('activated')) {
                    gsap.to(dot, {
                        duration: 0.3,
                        fill: 'rgba(255, 255, 255, 0.9)',
                        stroke: '#ffffff',
                        ease: "power2.out"
                    });
                    
                    // Create gentle pulse effect
                    createHoverPulse(group);
                }
            });
            
            group.addEventListener('mouseleave', () => {
                if (!dot.classList.contains('activated')) {
                    gsap.to(dot, {
                        duration: 0.3,
                        fill: 'rgba(136, 136, 136, 0.8)',
                        stroke: 'rgba(192, 192, 192, 0.5)',
                        ease: "power2.out"
                    });
                }
            });
        });
        
        // Reset connection paths
        document.querySelectorAll('.connection-path').forEach(path => {
            path.classList.remove('active');
        });
        
        // Reset pulse waves
        document.querySelectorAll('.pulse-wave').forEach(wave => {
            wave.classList.remove('active');
        });
        
        // Reset light beams
        document.querySelectorAll('.light-beam').forEach(beam => {
            beam.classList.remove('active');
        });
        
        // Reset background glow
        if (document.getElementById('background-glow')) {
            document.getElementById('background-glow').classList.remove('active');
        }
        
        // Reset sigil
        hallowsSigil.classList.remove('fully-activated');
    }

    /* ========= ACTIVATE A HALLOW ========= */
    function activateHallow(dot, hallowType) {
        if (hallowsActivated[hallowType]) return;
        
        hallowsActivated[hallowType] = true;
        dot.classList.add('activated');
        activatedHallows++;
        
        // Update counter with silver color
        hallowCount.textContent = activatedHallows;
        hallowCount.style.color = '#ffffff';
        hallowCount.style.textShadow = '0 0 10px #ffffff';
        
        // Create cinematic particle effect based on hallow type
        createHallowActivationEffect(dot, hallowType);
        
        // Activate connection paths
        activateConnectionPaths();
        
        // Start pulse waves
        if (activatedHallows === 1) {
            document.getElementById('pulse-1').classList.add('active');
        } else if (activatedHallows === 2) {
            document.getElementById('pulse-2').classList.add('active');
        } else if (activatedHallows === 3) {
            document.getElementById('pulse-3').classList.add('active');
        }
        
        // Update instruction text with silver theme
        if (activatedHallows === 1) {
            instruction.textContent = `${hallowType.charAt(0).toUpperCase() + hallowType.slice(1)} awakened...`;
            instruction.style.color = '#c0c0c0';
            instruction.style.textShadow = '0 0 8px rgba(255, 255, 255, 0.5)';
        } else if (activatedHallows === 2) {
            instruction.textContent = 'The Hallows stir...';
            instruction.style.color = '#e8e8e8';
            instruction.style.textShadow = '0 0 10px rgba(255, 255, 255, 0.7)';
        } else if (activatedHallows === 3) {
            instruction.textContent = 'MASTER OF DEATH!';
            instruction.style.color = '#ffffff';
            instruction.style.textShadow = '0 0 15px rgba(255, 255, 255, 0.9)';
            setTimeout(() => activateAllHallows(), 1000);
        }
    }

    /* ========= HALLOW ACTIVATION EFFECTS ========= */
    function createHallowActivationEffect(dot, hallowType) {
        const rect = dot.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        // Different particle colors for each hallow (all silver variations)
        const particleColors = {
            wand: ['#ffffff', '#e8e8e8', '#c0c0c0'],
            cloak: ['#e8e8e8', '#c0c0c0', '#a8a8a8'],
            stone: ['#c0c0c0', '#a8a8a8', '#888888']
        };
        
        // Create particle burst
        for (let i = 0; i < 25; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                background: ${particleColors[hallowType][Math.floor(Math.random() * 3)]};
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                z-index: 999;
                box-shadow: 0 0 8px rgba(255, 255, 255, 0.7);
            `;
            document.body.appendChild(particle);
            
            const angle = Math.random() * Math.PI * 2;
            const distance = 40 + Math.random() * 60;
            const speed = 0.5 + Math.random() * 0.5;
            
            gsap.to(particle, {
                duration: speed,
                x: Math.cos(angle) * distance,
                y: Math.sin(angle) * distance,
                opacity: 0,
                ease: "power2.out",
                onComplete: () => particle.remove()
            });
        }
        
        // Create expanding ring
        const ring = document.createElement('div');
        ring.style.cssText = `
            position: fixed;
            top: ${y}px;
            left: ${x}px;
            width: 0;
            height: 0;
            border: 2px solid #ffffff;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            z-index: 998;
            opacity: 0.8;
            box-shadow: 0 0 15px #ffffff;
        `;
        document.body.appendChild(ring);
        
        gsap.to(ring, {
            duration: 1,
            width: 150,
            height: 150,
            opacity: 0,
            ease: "power2.out",
            onComplete: () => ring.remove()
        });
    }

    function createHoverPulse(group) {
        const dot = group.querySelector('.hallow-dot');
        const rect = dot.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        const pulse = document.createElement('div');
        pulse.style.cssText = `
            position: fixed;
            top: ${y}px;
            left: ${x}px;
            width: 0;
            height: 0;
            border: 1px solid rgba(192, 192, 192, 0.3);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            z-index: 997;
        `;
        document.body.appendChild(pulse);
        
        gsap.to(pulse, {
            duration: 0.8,
            width: 40,
            height: 40,
            opacity: 0,
            ease: "power2.out",
            onComplete: () => pulse.remove()
        });
    }

    function activateConnectionPaths() {
        if (activatedHallows >= 1) {
            document.getElementById('path-wand-cloak').classList.add('active');
        }
        if (activatedHallows >= 2) {
            document.getElementById('path-cloak-stone').classList.add('active');
        }
        if (activatedHallows === 3) {
            document.getElementById('path-stone-wand').classList.add('active');
        }
    }

    /* ========= ACTIVATE ALL HALLOWS ========= */
    /* ========= ACTIVATE ALL HALLOWS ========= */
    function activateAllHallows() {
    console.log('MASTER OF DEATH - Initiating cinematic transition...');
    
    // Disable further clicks
    document.querySelectorAll('.hallow-dot-group').forEach(group => {
        group.style.pointerEvents = 'none';
    });
    
    // Add activated class to sigil for subtle pulse
    hallowsSigil.classList.add('activated');
    
    // Update text
    instruction.textContent = 'The Master of Death Approaches...';
    instruction.style.color = '#ffffff';
    instruction.style.textShadow = '0 0 8px rgba(255, 255, 255, 0.6)';
    instruction.style.letterSpacing = '1px';
    
    // Activate full sigil glow
    hallowsSigil.classList.add('fully-activated');
    
    // Pause for dramatic effect
    setTimeout(() => {
        // Create subtle vibration effect
        gsap.to(hallowsSigil, {
            duration: 0.5,
            x: 5,
            yoyo: true,
            repeat: 3,
            ease: "power1.inOut"
        });
        
        // Start the cloud transition after vibration
        setTimeout(() => {
            createCloudTransition();
        }, 1500);
    }, 1000);
}

/* ========= DARK CLOUD TRANSITION ========= */
/* ========= REALISTIC CLOUD TRANSITION ========= */
/* ========= REALISTIC CLOUD TRANSITION ========= */
function createCloudTransition() {
    console.log('Starting cinematic cloud transition...');
    
    // Create cloud system container
    const cloudSystem = document.createElement('div');
    cloudSystem.className = 'cloud-system';
    document.body.appendChild(cloudSystem);
    
    // Create multiple cloud layers with different properties
    const cloudLayers = [
        { className: 'cloud-layer cloud-layer-1', delay: 0, duration: 2.5 },
        { className: 'cloud-layer cloud-layer-2', delay: 0.3, duration: 3 },
        { className: 'cloud-layer cloud-layer-3', delay: 0.6, duration: 3.5 }
    ];
    
    cloudLayers.forEach((layer, index) => {
        const cloudLayer = document.createElement('div');
        cloudLayer.className = layer.className;
        cloudSystem.appendChild(cloudLayer);
        
        // Animate each layer with different timing
        gsap.to(cloudLayer, {
            opacity: 1,
            y: 0,
            duration: layer.duration,
            delay: layer.delay,
            ease: "power2.out",
            onComplete: index === cloudLayers.length - 1 ? createThunderEffect : null
        });
    });
    
    // Add mist layer
    const mistLayer = document.createElement('div');
    mistLayer.className = 'mist-layer';
    cloudSystem.appendChild(mistLayer);
    
    gsap.to(mistLayer, {
        opacity: 0.4,
        duration: 4,
        delay: 0.8,
        ease: "sine.inOut"
    });
    
    // Create weather particles (subtle rain/snow)
    createWeatherParticles(cloudSystem);
    
    // Create dark overlay
    const darkOverlay = document.createElement('div');
    darkOverlay.className = 'dark-overlay';
    document.body.appendChild(darkOverlay);
    
    gsap.to(darkOverlay, {
        opacity: 1,
        duration: 3,
        delay: 1,
        ease: "power2.inOut"
    });
    
    // Make Hallows symbol pulse before being covered
    gsap.to(hallowsSigil, {
        scale: 1.1,
        duration: 1,
        yoyo: true,
        repeat: 2,
        ease: "power2.inOut"
    });
    
    // After clouds fully cover the screen, reveal main content
    setTimeout(() => {
        revealMainContent();
        
        // Animate clouds rolling out
        setTimeout(() => {
            cloudRollOut(cloudSystem, darkOverlay);
        }, 1000);
    }, 3000);
}

function createThunderEffect() {
    // Create lightning flash
    const lightning = document.createElement('div');
    lightning.className = 'lightning-flash';
    document.body.appendChild(lightning);
    
    // Animate lightning strikes
    const timeline = gsap.timeline();
    
    timeline
        .to(lightning, {
            opacity: 0.9,
            duration: 0.05,
            ease: "power4.out"
        })
        .to(lightning, {
            opacity: 0.3,
            duration: 0.1,
            ease: "power2.in"
        })
        .to(lightning, {
            opacity: 0.7,
            duration: 0.05,
            ease: "power4.out"
        })
        .to(lightning, {
            opacity: 0,
            duration: 0.2,
            ease: "power2.in",
            onComplete: () => lightning.remove()
        });
    
    // Add thunder shake to the entire screen
    gsap.to('body', {
        duration: 0.1,
        x: 5,
        yoyo: true,
        repeat: 5,
        ease: "power1.inOut"
    });
    
    // Add sound effect visualization (just visual representation)
    createSoundWaveEffect();
}

function createWeatherParticles(container) {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'weather-particles';
    container.appendChild(particlesContainer);
    
    const particleCount = 200;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'weather-particle';
        
        // Random properties
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const opacity = Math.random() * 0.3 + 0.1;
        const fallDuration = Math.random() * 10 + 10;
        const fallDelay = Math.random() * 5;
        
        particle.style.cssText = `
            left: ${left}%;
            top: ${top}%;
            opacity: ${opacity};
            transform: rotate(${Math.random() * 30 - 15}deg);
        `;
        
        particlesContainer.appendChild(particle);
        
        // Animate falling
        gsap.to(particle, {
            top: `${top + 100}%`,
            duration: fallDuration,
            delay: fallDelay,
            ease: "none",
            repeat: -1
        });
    }
}

function createSoundWaveEffect() {
    // Create subtle sound wave circles around the Hallows symbol
    const sigilRect = hallowsSigil.getBoundingClientRect();
    const centerX = sigilRect.left + sigilRect.width / 2;
    const centerY = sigilRect.top + sigilRect.height / 2;
    
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const wave = document.createElement('div');
            wave.style.cssText = `
                position: fixed;
                top: ${centerY}px;
                left: ${centerX}px;
                width: 10px;
                height: 10px;
                border: 1px solid rgba(255, 255, 255, 0.2);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                pointer-events: none;
                z-index: 9998;
            `;
            document.body.appendChild(wave);
            
            gsap.to(wave, {
                width: 500,
                height: 500,
                opacity: 0,
                duration: 2,
                ease: "power2.out",
                onComplete: () => wave.remove()
            });
        }, i * 200);
    }
}

function cloudRollOut(cloudSystem, darkOverlay) {
    // Reverse the cloud layers
    const cloudLayers = cloudSystem.querySelectorAll('.cloud-layer');
    
    // Animate clouds rolling out in reverse order
    gsap.to(cloudLayers, {
        x: '-100%',
        opacity: 0,
        duration: 2,
        stagger: 0.2,
        ease: "power2.in",
        onComplete: () => {
            // Remove elements
            cloudSystem.remove();
            darkOverlay.remove();
        }
    });
    
    // Fade out mist layer
    const mistLayer = cloudSystem.querySelector('.mist-layer');
    if (mistLayer) {
        gsap.to(mistLayer, {
            opacity: 0,
            duration: 1.5,
            ease: "power2.in"
        });
    }
    
    // Fade out dark overlay
    gsap.to(darkOverlay, {
        opacity: 0,
        duration: 2,
        ease: "power2.out"
    });
}


function createThunderEffect() {
    // Create thunder flash
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const flash = document.createElement('div');
            flash.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(255, 255, 255, ${0.05 + i * 0.02});
                z-index: 9998;
                pointer-events: none;
            `;
            document.body.appendChild(flash);
            
            gsap.to(flash, {
                opacity: 0,
                duration: 0.2,
                ease: "power2.out",
                onComplete: () => flash.remove()
            });
            
            // Add thunder rumble effect to the sigil
            if (i === 1) {
                gsap.to(hallowsSigil, {
                    duration: 0.1,
                    scale: 1.05,
                    yoyo: true,
                    repeat: 2,
                    ease: "power2.inOut"
                });
            }
        }, i * 300 + 500);
    }
}

    function createSilverExplosion() {
        // Create multiple expanding rings
        for (let i = 0; i < 8; i++) {
            const ring = document.createElement('div');
            ring.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                width: 50px;
                height: 50px;
                border: ${1 + i * 0.5}px solid rgba(255, 255, 255, ${0.8 - i * 0.1});
                border-radius: 50%;
                transform: translate(-50%, -50%);
                z-index: 9997;
                box-shadow: 0 0 ${10 + i * 5}px rgba(255, 255, 255, 0.7);
            `;
            document.body.appendChild(ring);
            
            gsap.to(ring, {
                duration: 1.5,
                width: 800 + i * 100,
                height: 800 + i * 100,
                opacity: 0,
                delay: i * 0.1,
                ease: "power3.out",
                onComplete: () => ring.remove()
            });
        }
        
        // Create silver particles
        for (let i = 0; i < 100; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * 6 + 2;
            particle.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                width: ${size}px;
                height: ${size}px;
                background: linear-gradient(135deg, #ffffff, #c0c0c0);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                z-index: 9998;
                box-shadow: 0 0 15px rgba(255, 255, 255, 0.9);
            `;
            document.body.appendChild(particle);
            
            const angle = Math.random() * Math.PI * 2;
            const distance = 300 + Math.random() * 200;
            const speed = 1 + Math.random() * 0.5;
            
            gsap.to(particle, {
                duration: speed,
                x: Math.cos(angle) * distance,
                y: Math.sin(angle) * distance,
                opacity: 0,
                delay: Math.random() * 0.3,
                ease: "power3.out",
                onComplete: () => particle.remove()
            });
        }
    }

    /* ========= REVEAL MAIN CONTENT - FIXED ========= */
    function revealMainContent() {
    console.log('Revealing main content with atmospheric mist...');
    
    // First hide the entry screen
    entryScreen.style.display = 'none';
    
    // Add subtle mist to background
    const magicCanvas = document.getElementById('magic-canvas');
    if (magicCanvas && window.magicBackground) {
        // Add fog effect to the existing canvas
        const ctx = magicCanvas.getContext('2d');
        
        // Create fog animation
        function drawFog() {
            if (!window.magicBackground || !window.magicBackground.ctx) return;
            
            const ctx = window.magicBackground.ctx;
            const canvas = window.magicBackground.canvas;
            
            // Create fog gradient
            const fogGradient = ctx.createRadialGradient(
                canvas.width / 2, 
                canvas.height / 2, 
                0,
                canvas.width / 2, 
                canvas.height / 2, 
                canvas.width * 0.8
            );
            
            fogGradient.addColorStop(0, 'rgba(192, 192, 192, 0.02)');
            fogGradient.addColorStop(0.5, 'rgba(136, 136, 136, 0.01)');
            fogGradient.addColorStop(1, 'transparent');
            
            ctx.fillStyle = fogGradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        
        // Add fog drawing to the magic background system
        if (window.magicBackground.drawFog === undefined) {
            window.magicBackground.drawFog = drawFog;
        }
    }
    
    // Make sure main content is visible
    mainContent.style.display = 'block';
    mainContent.style.opacity = '0';
    mainContent.style.visibility = 'visible';
    
    // Animate main content in with misty effect
    gsap.to(mainContent, {
        opacity: 1,
        duration: 3,
        ease: "power2.inOut",
        onComplete: () => {
            console.log('Main content fully visible with atmospheric effects');
            // Initialize all main content features
            initScrollTracking();
            initProjectHoverEffects();
            initPatronus();
            initFormSubmission();
            initMischiefButton();
            initPortraitFlip();
        }
    });
    
    // Resize canvas if needed
    if (window.magicBackground && window.magicBackground.onWindowResize) {
        window.magicBackground.onWindowResize();
    }
}

    /* ========= SCROLL TRACKING ========= */
    function initScrollTracking() {
        console.log('Initializing scroll tracking');
        const sections = document.querySelectorAll('.section');
        const dots = document.querySelectorAll('.progress-dot');

        function updateActiveSection() {
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (window.scrollY >= sectionTop - sectionHeight / 3) {
                    current = section.id;
                }
            });

            dots.forEach(dot => {
                dot.classList.toggle('active', dot.dataset.section === current);
            });
        }

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const target = document.getElementById(dot.dataset.section);
                if (target) {
                    window.scrollTo({ 
                        top: target.offsetTop, 
                        behavior: 'smooth' 
                    });
                }
            });
        });

        window.addEventListener('scroll', updateActiveSection);
        updateActiveSection();
    }

    /* ========= PROJECT HOVER ========= */
    function initProjectHoverEffects() {
        console.log('Initializing project hover effects');
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const effect = card.dataset.effect;
                if (window.magicBackground) {
                    window.magicBackground.triggerEffect(effect);
                }
                
                if (effect === 'avada') {
                    card.style.boxShadow = '0 0 30px rgba(0, 255, 157, 0.5)';
                }
            });

            card.addEventListener('mouseleave', () => {
                if (window.magicBackground) {
                    window.magicBackground.triggerEffect('normal');
                }
                card.style.boxShadow = '';
            });
        });
    }

    /* ========= PATRONUS ========= */
    function initPatronus() {
        console.log('Initializing patronus');
        const patronus = document.getElementById('patronus');
        if (!patronus) return;

        function showPatronus() {
            gsap.to(patronus, { 
                opacity: 0.7, 
                duration: 1 
            });

            const x = Math.random() * (window.innerWidth - 200);
            const y = Math.random() * (window.innerHeight - 200);
            
            gsap.to(patronus, {
                x: x,
                y: y,
                duration: 4,
                ease: "power1.inOut"
            });

            gsap.delayedCall(3, () => {
                gsap.to(patronus, { 
                    opacity: 0, 
                    duration: 1 
                });
            });

            gsap.delayedCall(30, showPatronus);
        }

        gsap.delayedCall(5, showPatronus);
    }

    /* ========= FORM ========= */
    function initFormSubmission() {
        console.log('Initializing form submission');
        const form = document.getElementById('owl-form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const btn = form.querySelector('.send-btn');
            const originalHTML = btn.innerHTML;

            btn.innerHTML = '<i class="fas fa-feather-alt"></i> Sending Owl...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Owl Sent!';
                btn.style.background = 'linear-gradient(135deg, #00ff9d, #008055)';
                
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.disabled = false;
                    btn.style.background = '';
                    form.reset();
                }, 2000);
            }, 1500);
        });
    }


    /* ========= MISCHIEF MANAGED ========= */
    function initMischiefButton() {
        console.log('Initializing mischief button');
        const btn = document.getElementById('mischief-btn');
        if (!btn) return;

        btn.addEventListener('click', () => {
            const sections = document.querySelectorAll('.section');
            
            gsap.to(sections, {
                opacity: 0,
                y: 50,
                duration: 0.5,
                stagger: 0.1,
                ease: "power2.in"
            });

            gsap.to(mainContent, {
                opacity: 0,
                duration: 1,
                ease: "power2.in",
                onComplete: () => {
                    // Reset everything
                    mainContent.style.display = 'none';
                    mainContent.style.opacity = '0';
                    entryScreen.style.display = 'flex';
                    
                    // Reset Hallows
                    activatedHallows = 0;
                    hallowsActivated = { wand: false, cloak: false, stone: false };
                    hallowCount.textContent = '0';
                    hallowCount.style.color = '';
                    hallowCount.style.textShadow = '';
                    
                    // Reset connection paths
                    document.querySelectorAll('.connection-path').forEach(path => {
                        path.classList.remove('active');
                    });
                    
                    // Reset pulse waves
                    document.querySelectorAll('.pulse-wave').forEach(wave => {
                        wave.classList.remove('active');
                    });
                    
                    // Reset light beams
                    document.querySelectorAll('.light-beam').forEach(beam => {
                        beam.classList.remove('active');
                    });
                    
                    // Reset binary ring
                    const binaryRing = document.querySelector('.binary-ring');
                    if (binaryRing) binaryRing.classList.remove('active');
                    
                    // Reset instruction
                    instruction.textContent = 'Awaken the Hallows to begin your mischief';
                    instruction.style.color = '';
                    instruction.style.textShadow = '';
                    instruction.style.letterSpacing = '';
                    
                    // Reset animation
                    gsap.set([oathText, instruction, hallowsSigil, '.hallow-counter'], { opacity: 0 });
                    entryTimeline.restart();
                    
                    // Reinitialize Hallows after a delay
                    setTimeout(initializeHallows, 1000);
                }
            });
        });
    }

    /* ========= WINDOW RESIZE ========= */
    window.addEventListener('resize', () => {
        if (window.magicBackground && window.magicBackground.onWindowResize) {
            window.magicBackground.onWindowResize();
        }
    });

    
/* ========= PORTRAIT FLIP ========= */
function initPortraitFlip() {
    console.log('Initializing portrait flip');
    const card = document.getElementById('portraitCard');
    if (!card) {
        console.error('Portrait card not found!');
        return;
    }
    
    card.addEventListener('click', function() {
        console.log('Card clicked!');
        this.classList.toggle('flipped');
    });
}

    /* ========= INITIALIZE EVERYTHING ========= */
    initializeHallows();
});