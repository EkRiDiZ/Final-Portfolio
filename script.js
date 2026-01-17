// ===============================
// MAIN JAVASCRIPT FILE
// ===============================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded - I solemnly swear I\'m up to no good');

    /* ========= DOM REFERENCES ========= */
    const entryScreen   = document.getElementById('entry-screen');
    const mainContent   = document.getElementById('main-content');
    const oathText      = document.getElementById('oath-text');
    const instruction   = document.getElementById('instruction');
    const sigil         = document.getElementById('sigil');
    const currentYear   = document.getElementById('current-year');

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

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
        .to(sigil, {
            opacity: 1,
            duration: 1,
            ease: "power2.out"
        }, "-=1");

    /* ========= SIGIL CLICK ========= */
    if (sigil) {
        sigil.addEventListener('click', activateConstellation);
    }

    function activateConstellation() {
        console.log('Constellation activated!');
        sigil.removeEventListener('click', activateConstellation);

        animateStars();
        animateLines();
        pulseCore();
        createExpandingRings();

        setTimeout(createMagicalBurst, 1500);
    }

    /* ========= CONSTELLATION EFFECTS ========= */
    function animateStars() {
        const stars = document.querySelectorAll('.star');
        stars.forEach((star, i) => {
            gsap.to(star, {
                duration: 0.8,
                attr: { r: 15 },
                fill: '#ffffff',
                delay: i * 0.1,
                ease: "power2.out"
            });
        });
    }

    function animateLines() {
        const lines = document.querySelectorAll('.constellation-line');
        lines.forEach(line => {
            gsap.to(line, {
                duration: 1,
                attr: { 'stroke-width': 4 },
                stroke: '#ffffff',
                ease: "power2.out"
            });
        });
    }

    function pulseCore() {
        const core = document.querySelector('.sigil-core');
        if (!core) return;

        gsap.to(core, {
            duration: 0.5,
            attr: { r: 20 },
            stroke: '#ffffff',
            repeat: 3,
            yoyo: true,
            ease: "power2.inOut"
        });
    }

    /* ========= EXPANDING RINGS ========= */
    function createExpandingRings() {
        for (let i = 0; i < 5; i++) {
            const ring = document.createElement('div');
            ring.className = 'magic-ring';
            document.body.appendChild(ring);

            gsap.to(ring, {
                duration: 1,
                width: 500,
                height: 500,
                opacity: 0,
                delay: i * 0.2,
                ease: "power2.out",
                onComplete: () => ring.remove()
            });
        }
    }

    /* ========= MAGICAL BURST ========= */
    function createMagicalBurst() {
        const burst = document.createElement('div');
        burst.className = 'magic-burst';
        document.body.appendChild(burst);

        gsap.to(burst, {
            duration: 1,
            width: '200vw',
            height: '200vh',
            opacity: 0,
            ease: "power3.out",
            onComplete: () => {
                burst.remove();
                revealMainContent();
            }
        });
    }

    /* ========= REVEAL MAIN CONTENT ========= */
    function revealMainContent() {
        entryScreen.style.display = 'none';
        mainContent.style.display = 'block';

        gsap.from(mainContent, {
            opacity: 0,
            duration: 1.5,
            ease: "power2.inOut"
        });

        initScrollTracking();
        initProjectHoverEffects();
        initPatronus();
        initFormSubmission();
        initMischiefButton();
    }

    /* ========= SCROLL TRACKING ========= */
    function initScrollTracking() {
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
                window.scrollTo({ 
                    top: target.offsetTop, 
                    behavior: 'smooth' 
                });
            });
        });

        window.addEventListener('scroll', updateActiveSection);
        updateActiveSection();
    }

    /* ========= PROJECT HOVER ========= */
    function initProjectHoverEffects() {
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
                    mainContent.style.display = 'none';
                    entryScreen.style.display = 'flex';
                    
                    gsap.set([oathText, instruction, sigil], { opacity: 0 });
                    
                    entryTimeline.restart();
                    
                    if (sigil) {
                        sigil.addEventListener('click', activateConstellation);
                    }
                }
            });
        });
    }

    /* ========= WINDOW RESIZE ========= */
    window.addEventListener('resize', () => {
        if (window.magicBackground) {
            window.magicBackground.onWindowResize();
        }
    });
});