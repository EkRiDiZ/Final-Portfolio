// Three.js Background System
class MagicBackground {
    constructor() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({
            canvas: document.getElementById('magic-canvas'),
            alpha: true,
            antialias: true
        });
        
        this.particles = null;
        this.effects = {};
        this.activeEffect = 'normal';
        
        this.init();
    }
    
    init() {
        // Setup renderer
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        // Camera position
        this.camera.position.z = 5;
        
        // Create starfield
        this.createStarfield();
        
        // Create effects
        this.createEffects();
        
        // Start animation loop
        this.animate();
        
        // Handle resize
        window.addEventListener('resize', this.onWindowResize.bind(this));
    }
    
    createStarfield() {
        const particlesGeometry = new THREE.BufferGeometry();
        const count = 5000;
        
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        
        for (let i = 0; i < count * 3; i += 3) {
            // Positions
            positions[i] = (Math.random() - 0.5) * 50;
            positions[i + 1] = (Math.random() - 0.5) * 50;
            positions[i + 2] = (Math.random() - 0.5) * 50;
            
            // Colors (silver/white)
            colors[i] = 0.75 + Math.random() * 0.25;     // R
            colors[i + 1] = 0.75 + Math.random() * 0.25; // G
            colors[i + 2] = 0.75 + Math.random() * 0.25; // B
        }
        
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.05,
            vertexColors: true,
            transparent: true,
            opacity: 0.8
        });
        
        this.particles = new THREE.Points(particlesGeometry, particlesMaterial);
        this.scene.add(this.particles);
    }
    
    createEffects() {
        // Avada Kedavra effect
        this.effects.avada = {
            particles: null,
            active: false,
            init: function() {
                const geometry = new THREE.BufferGeometry();
                const vertices = [];
                
                for (let i = 0; i < 1000; i++) {
                    vertices.push(
                        Math.random() * 2 - 1,
                        Math.random() * 2 - 1,
                        Math.random() * 2 - 1
                    );
                }
                
                geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
                
                const material = new THREE.PointsMaterial({
                    color: 0x00ff9d,
                    size: 0.1,
                    transparent: true
                });
                
                this.particles = new THREE.Points(geometry, material);
                this.particles.visible = false;
                window.magicBackground.scene.add(this.particles);
            },
            trigger: function() {
                this.particles.visible = true;
                this.active = true;
                
                // Animate
                gsap.to(this.particles.material, {
                    duration: 0.5,
                    opacity: 0.7,
                    yoyo: true,
                    repeat: 1,
                    onComplete: () => {
                        this.particles.visible = false;
                        this.active = false;
                    }
                });
            }
        };
        
        // Death Eater smoke effect
        this.effects.smoke = {
            particles: null,
            active: false,
            init: function() {
                // Similar structure for smoke
            }
        };
        
        // Initialize all effects
        Object.values(this.effects).forEach(effect => effect.init && effect.init());
    }
    
    triggerEffect(effectName) {
        if (this.effects[effectName] && !this.effects[effectName].active) {
            this.effects[effectName].trigger();
        }
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    animate() {
        requestAnimationFrame(this.animate.bind(this));
        
        // Rotate starfield slowly
        if (this.particles) {
            this.particles.rotation.x += 0.0001;
            this.particles.rotation.y += 0.0002;
        }
        
        // Update active effects
        Object.values(this.effects).forEach(effect => {
            if (effect.active && effect.particles) {
                effect.particles.rotation.y += 0.01;
            }
        });
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.magicBackground = new MagicBackground();
});