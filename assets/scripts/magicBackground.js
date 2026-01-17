// ===============================
// MAGIC BACKGROUND SYSTEM - FIXED
// ===============================

class MagicBackground {
    constructor() {
        console.log('Magic Background initialized');
        
        // Create canvas
        this.canvas = document.getElementById('magic-canvas');
        if (!this.canvas) {
            console.error('Canvas not found!');
            return;
        }
        
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        
        // Stars
        this.stars = [];
        this.initStars();
        
        // Effects state
        this.activeEffect = 'normal';
        this.effects = {
            avada: { 
                active: false, 
                particles: [], 
                color: '#00ff9d',
                duration: 0,
                maxDuration: 1000 // 1 second
            },
            smoke: { 
                active: false, 
                particles: [], 
                color: '#888888',
                duration: 0,
                maxDuration: 1000
            },
            map: { 
                active: false, 
                particles: [], 
                color: '#c0c0c0',
                duration: 0,
                maxDuration: 1000
            }
        };
        
        // Animation
        this.animationId = null;
        this.lastTime = 0;
        
        // Event listeners
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Start animation
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.initStars(); // Reinitialize stars for new size
    }
    
    initStars() {
        this.stars = [];
        const starCount = 300;
        
        for (let i = 0; i < starCount; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 1.5 + 0.5,
                speed: Math.random() * 0.2 + 0.05,
                brightness: Math.random() * 0.5 + 0.5,
                twinkleSpeed: Math.random() * 0.03 + 0.01,
                twinkleOffset: Math.random() * Math.PI * 2
            });
        }
    }
    
    triggerEffect(effectName) {
        if (this.effects[effectName]) {
            this.effects[effectName].active = true;
            this.effects[effectName].duration = 0;
            
            // Create particles for the effect
            this.createEffectParticles(effectName);
            
            console.log(`Effect triggered: ${effectName}`);
        }
    }
    
    createEffectParticles(effectName) {
        const effect = this.effects[effectName];
        const particleCount = effectName === 'avada' ? 80 : 40;
        
        // Clear existing particles
        effect.particles = [];
        
        for (let i = 0; i < particleCount; i++) {
            effect.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * (effectName === 'avada' ? 8 : 4) + 2,
                speedX: (Math.random() - 0.5) * 12,
                speedY: (Math.random() - 0.5) * 12,
                life: 1,
                decay: Math.random() * 0.015 + 0.01,
                color: effect.color,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.1
            });
        }
    }
    
    drawStars(time) {
        this.stars.forEach(star => {
            // Calculate twinkle
            const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.3 + 0.7;
            const brightness = star.brightness * twinkle;
            
            // Draw star with glow
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size * 1.5, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${brightness * 0.2})`;
            this.ctx.fill();
            
            // Draw star core
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${brightness * 0.9})`;
            this.ctx.fill();
            
            // Move star
            star.y += star.speed;
            if (star.y > this.canvas.height) {
                star.y = 0;
                star.x = Math.random() * this.canvas.width;
            }
        });
    }
    
    drawEffects(time) {
        Object.entries(this.effects).forEach(([effectName, effect]) => {
            if (!effect.active || effect.particles.length === 0) return;
            
            // Update effect duration
            effect.duration += 16; // Assuming 60fps
            
            effect.particles.forEach((particle, index) => {
                // Update particle
                particle.x += particle.speedX;
                particle.y += particle.speedY;
                particle.life -= particle.decay;
                particle.rotation += particle.rotationSpeed;
                
                // Calculate opacity based on life
                const opacity = particle.life * 0.8;
                
                // Save context for rotation
                this.ctx.save();
                this.ctx.translate(particle.x, particle.y);
                this.ctx.rotate(particle.rotation);
                
                // Draw particle with gradient for Avada Kedavra
                if (effectName === 'avada') {
                    const gradient = this.ctx.createRadialGradient(0, 0, 0, 0, 0, particle.size);
                    gradient.addColorStop(0, '#ffffff');
                    gradient.addColorStop(0.5, effect.color);
                    gradient.addColorStop(1, 'transparent');
                    
                    this.ctx.fillStyle = gradient;
                    this.ctx.globalAlpha = opacity;
                    this.ctx.fillRect(-particle.size, -particle.size, particle.size * 2, particle.size * 2);
                } else {
                    // For smoke and map effects
                    this.ctx.beginPath();
                    this.ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
                    
                    const gradient = this.ctx.createRadialGradient(0, 0, 0, 0, 0, particle.size);
                    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
                    gradient.addColorStop(0.7, effect.color);
                    gradient.addColorStop(1, 'transparent');
                    
                    this.ctx.fillStyle = gradient;
                    this.ctx.globalAlpha = opacity;
                    this.ctx.fill();
                }
                
                this.ctx.restore();
                this.ctx.globalAlpha = 1;
                
                // Remove dead particles
                if (particle.life <= 0) {
                    effect.particles.splice(index, 1);
                }
            });
            
            // Deactivate effect after duration
            if (effect.duration > effect.maxDuration) {
                effect.active = false;
                effect.particles = [];
                effect.duration = 0;
            }
        });
    }
            // Add this method to the MagicBackground class
        drawFog() {
            // Create subtle mist overlay
            const fogGradient = this.ctx.createRadialGradient(
                this.canvas.width / 2, 
                this.canvas.height / 2, 
                0,
                this.canvas.width / 2, 
                this.canvas.height / 2, 
                this.canvas.width * 0.8
            );
            
            fogGradient.addColorStop(0, 'rgba(192, 192, 192, 0.02)');
            fogGradient.addColorStop(0.5, 'rgba(136, 136, 136, 0.01)');
            fogGradient.addColorStop(1, 'transparent');
            
            this.ctx.globalAlpha = 0.7;
            this.ctx.fillStyle = fogGradient;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.globalAlpha = 1;
        }

        // Then call it in the animate() method after drawing stars:
        animate(currentTime = 0) {
            // ... existing code ...
            
            // Draw everything
            this.drawBackground();
            this.drawNebula(currentTime);
            this.drawStars(currentTime);
            this.drawFog(); // Add this line
            this.drawEffects(deltaTime);
            
            // ... rest of the method ...
        }
    drawNebula(time) {
        // Create subtle nebula clouds
        const nebulaCount = 4;
        
        for (let i = 0; i < nebulaCount; i++) {
            const x = this.canvas.width * (0.2 + 0.6 * (i / nebulaCount));
            const y = this.canvas.height * (0.3 + Math.sin(time * 0.0001 + i) * 0.1);
            const radius = 150 + Math.sin(time * 0.0002 + i) * 30;
            
            const gradient = this.ctx.createRadialGradient(
                x, y, 0,
                x, y, radius
            );
            gradient.addColorStop(0, `rgba(192, 192, 192, ${0.03 + Math.sin(time * 0.0003 + i) * 0.02})`);
            gradient.addColorStop(0.5, `rgba(136, 136, 136, ${0.01 + Math.sin(time * 0.0004 + i) * 0.01})`);
            gradient.addColorStop(1, 'transparent');
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, radius, 0, Math.PI * 2);
            this.ctx.fillStyle = gradient;
            this.ctx.fill();
        }
    }
    
    drawBackground() {
        // Create deep space gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#050505');
        gradient.addColorStop(0.3, '#0a0a0a');
        gradient.addColorStop(0.7, '#121212');
        gradient.addColorStop(1, '#0a0a0a');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    animate(currentTime = 0) {
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw everything
        this.drawBackground();
        this.drawNebula(currentTime);
        this.drawStars(currentTime);
        this.drawEffects(deltaTime);
        
        // Continue animation loop
        this.animationId = requestAnimationFrame((time) => this.animate(time));
    }
    
    onWindowResize() {
        this.resize();
    }
    
    // Cleanup method
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing Magic Background...');
    try {
        window.magicBackground = new MagicBackground();
        console.log('Magic Background initialized successfully');
    } catch (error) {
        console.error('Failed to initialize Magic Background:', error);
        
        // Fallback: Create a simple background
        const canvas = document.getElementById('magic-canvas');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            // Simple dark gradient
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, '#0a0a0a');
            gradient.addColorStop(1, '#121212');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Add stars
            for (let i = 0; i < 100; i++) {
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height;
                const size = Math.random() * 1.5;
                
                ctx.beginPath();
                ctx.arc(x, y, size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                ctx.fill();
            }
            
            // Create fallback object
            window.magicBackground = {
                triggerEffect: function(effectName) {
                    console.log('Fallback effect:', effectName);
                },
                onWindowResize: function() {
                    canvas.width = window.innerWidth;
                    canvas.height = window.innerHeight;
                }
            };
        }
    }
});

// Handle window resize globally
window.addEventListener('resize', function() {
    if (window.magicBackground && window.magicBackground.onWindowResize) {
        window.magicBackground.onWindowResize();
    }
});