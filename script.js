// ========================================
// Playful Vibrant Theme - Fun Interactions
// Button animations, particle effects, confetti
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    setupButtonInteractions();
    setupLinkAnimations();
    addParticleEffects();
});

/**
 * Setup button interactions with animations
 */
function setupButtonInteractions() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            if (this.dataset.loading === 'true') return;
            
            // Create particles
            createParticles(e, this);
            
            // Start loading
            startLoadingState(this);
        });
        
        // Hover animation
        button.addEventListener('mouseenter', function () {
            this.style.animationPlayState = 'paused';
        });
        
        button.addEventListener('mouseleave', function () {
            this.style.animationPlayState = 'running';
        });
    });
}

/**
 * Create particle burst effect on click
 */
function createParticles(event, button) {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Create 6-8 particles
    const particleCount = 6 + Math.floor(Math.random() * 3);
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('span');
        const angle = (i / particleCount) * Math.PI * 2;
        const velocity = 4 + Math.random() * 3;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.style.position = 'absolute';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.backgroundColor = getRandomColor();
        particle.style.animation = `particle-burst ${0.6 + Math.random() * 0.3}s ease-out forwards`;
        particle.style.setProperty('--vx', vx);
        particle.style.setProperty('--vy', vy);
        
        button.appendChild(particle);
        
        setTimeout(() => particle.remove(), 900);
    }
}

/**
 * Get random color from theme palette
 */
function getRandomColor() {
    const colors = [
        '#6BCB77', // Green
        '#FF006E', // Pink
        '#FFD93D', // Yellow
        '#4D96FF'  // Blue
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

/**
 * Start loading state animation
 */
function startLoadingState(button) {
    button.dataset.loading = 'true';
    button.classList.add('loading');
    
    // Random duration
    const duration = 1200 + Math.random() * 1300;
    
    setTimeout(() => {
        button.dataset.loading = 'false';
        button.classList.remove('loading');
        
        // Success feedback
        showSuccessAnimation(button);
    }, duration);
}

/**
 * Show success animation with confetti
 */
function showSuccessAnimation(button) {
    const textEl = button.querySelector('.btn-text');
    const originalText = textEl.textContent;
    
    textEl.textContent = '✓ Success!';
    
    // Confetti burst
    createConfetti(button);
    
    setTimeout(() => {
        textEl.textContent = originalText;
    }, 1200);
}

/**
 * Create confetti particles (celebratory)
 */
function createConfetti(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        const angle = Math.random() * Math.PI * 2;
        const velocity = 5 + Math.random() * 5;
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity - 2;
        
        confetti.style.position = 'fixed';
        confetti.style.left = centerX + 'px';
        confetti.style.top = centerY + 'px';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.zIndex = '9999';
        confetti.style.setProperty('--x', x);
        confetti.style.setProperty('--y', y);
        confetti.style.animation = 'confetti-fall 1.5s ease-in forwards';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 1500);
    }
}

/**
 * Setup link button hover animations
 */
function setupLinkAnimations() {
    const linkButtons = document.querySelectorAll('.link-button');
    
    linkButtons.forEach((btn, index) => {
        btn.style.animationDelay = (0.35 + index * 0.05) + 's';
        
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            // Create ripple
            createRipple(e, this);
        });
    });
}

/**
 * Create ripple effect
 */
function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.position = 'absolute';
    ripple.style.width = size + 'px';
    ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.6)';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'ripple-expand 0.6s ease-out forwards';
    
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

/**
 * Add floating particles to background
 */
function addParticleEffects() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '0';
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    
    // Initialize particles
    for (let i = 0; i < 30; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 0.3,
            speedY: (Math.random() - 0.5) * 0.3,
            opacity: Math.random() * 0.3 + 0.1,
            color: getRandomColor()
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Bounce off edges
            if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
            
            // Draw
            ctx.fillStyle = particle.color;
            ctx.globalAlpha = particle.opacity;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
        });
        
        requestAnimationFrame(animate);
    }
    
    // Only add particle canvas if not on mobile for performance
    if (window.innerWidth > 768) {
        document.body.insertBefore(canvas, document.body.firstChild);
        animate();
    }
    
    // Handle window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes particle-burst {
        to {
            transform: translate(calc(var(--vx) * 100px), calc(var(--vy) * 100px));
            opacity: 0;
        }
    }
    
    @keyframes confetti-fall {
        to {
            transform: translate(calc(var(--x) * 80px), calc(var(--y) * 150px));
            opacity: 0;
        }
    }
    
    @keyframes ripple-expand {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .btn {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);
