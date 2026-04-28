// script.js - Futuristic Portfolio

document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       CUSTOM CURSOR TRACKING
       ========================================= */
    const cursorGlow = document.getElementById('cursor-glow');
    
    // Create inner pointer
    const pointer = document.createElement('div');
    pointer.classList.add('custom-pointer');
    document.body.appendChild(pointer);

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        
        // Use requestAnimationFrame for smoother performance
        requestAnimationFrame(() => {
            cursorGlow.style.left = `${x}px`;
            cursorGlow.style.top = `${y}px`;
            
            pointer.style.left = `${x}px`;
            pointer.style.top = `${y}px`;
        });
    });

    // Add hover effect for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .stat-box, .skill-tag, .contact-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorGlow.classList.add('hover-active');
            pointer.classList.add('hover-active');
        });
        
        el.addEventListener('mouseleave', () => {
            cursorGlow.classList.remove('hover-active');
            pointer.classList.remove('hover-active');
        });
    });

    /* =========================================
       TYPING EFFECT
       ========================================= */
    const typingText = "I build things that make money.";
    const typingSpan = document.getElementById('typing-text');
    let charIndex = 0;
    
    function type() {
        if (charIndex < typingText.length) {
            typingSpan.textContent += typingText.charAt(charIndex);
            charIndex++;
            setTimeout(type, Math.random() * 50 + 50); // Random delay for realistic effect
        } else {
            // Optional: blinking cursor logic is handled in CSS
        }
    }

    // Start typing after a short delay
    setTimeout(type, 1000);

    /* =========================================
       SCROLL REVEAL & HEADER
       ========================================= */
    const header = document.querySelector('header');
    const sections = document.querySelectorAll('.section');
    
    const checkScroll = () => {
        // Transparent to solid header transition
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Section Reveal
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight * 0.85) {
                section.classList.add('visible');
            }
        });
    };

    window.addEventListener('scroll', checkScroll);
    // Trigger once on load
    checkScroll();

    /* =========================================
       PARTICLE CANVAS BACKGROUND
       ========================================= */
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particlesArray;

    // Resize canvas
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles(); // Re-initialize on resize
    });

    // Create particle
    class Particle {
        constructor(x, y, dx, dy, size, color) {
            this.x = x;
            this.y = y;
            this.dx = dx;
            this.dy = dy;
            this.size = size;
            this.color = color;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        
        update() {
            // Bounce off edges
            if (this.x > canvas.width || this.x < 0) this.dx = -this.dx;
            if (this.y > canvas.height || this.y < 0) this.dy = -this.dy;
            
            this.x += this.dx;
            this.y += this.dy;
            
            this.draw();
        }
    }

    // Initialize particle array
    function initParticles() {
        particlesArray = [];
        // Adjust particle count based on screen size
        const numberOfParticles = (canvas.width * canvas.height) / 15000;
        
        for (let i = 0; i < numberOfParticles; i++) {
            const size = Math.random() * 2 + 0.5;
            const x = Math.random() * (canvas.width - size * 2) + size;
            const y = Math.random() * (canvas.height - size * 2) + size;
            
            // Slow movement
            const dx = (Math.random() - 0.5) * 0.5;
            const dy = (Math.random() - 0.5) * 0.5;
            
            // Neon colors
            const colors = ['rgba(0, 243, 255, 0.5)', 'rgba(176, 0, 255, 0.3)'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            particlesArray.push(new Particle(x, y, dx, dy, size, color));
        }
    }

    // Animation loop and connecting lines
    function animateParticles() {
        requestAnimationFrame(animateParticles);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        
        connectParticles();
    }

    // Draw lines between close particles
    function connectParticles() {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                const distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) + 
                                 ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                
                // Connect if distance is small
                if (distance < (canvas.width / 10) * (canvas.height / 10)) {
                    opacityValue = 1 - (distance / 20000); // Fades out as they get further
                    ctx.strokeStyle = `rgba(0, 243, 255, ${opacityValue * 0.1})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Start background animation
    initParticles();
    animateParticles();

    /* =========================================
       SMOOTH SCROLLING FOR NAV LINKS
       ========================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
