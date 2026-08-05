/**
 * script.js - Dewansh Garg's Premium Portfolio
 * Complete JavaScript implementation
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Loading Screen & 11. Hero Content Reveal
    // ==========================================
    window.addEventListener('load', () => {
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
            }
            
            // 11. Reveal Hero Content
            setTimeout(() => {
                const heroContent = document.querySelector('.hero-content');
                if (heroContent) {
                    heroContent.classList.add('revealed');
                }
            }, 200); // Small delay after loading screen hides (1800 + 200 = 2000 total)
        }, 1800); // Show loader for 1.8s
    });

    // ==========================================
    // 2. Navbar Scroll Effect & 3. Active Nav Link Highlighting
    // ==========================================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const handleScroll = () => {
        // Navbar Scrolled Class
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === currentSection) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // ==========================================
    // 4. Mobile Nav Toggle
    // ==========================================
    const navToggle = document.querySelector('.nav-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (navToggle && navLinksContainer) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
            
            if (navLinksContainer.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ==========================================
    // 5. Smooth Scrolling & 14. Navbar Logo Click
    // ==========================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const navLogo = document.querySelector('.nav-logo');
    if (navLogo) {
        navLogo.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================
    // 6. Scroll Reveal (Intersection Observer)
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================
    // 7. Animated Progress Bars
    // ==========================================
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const percent = bar.getAttribute('data-percent');
                if (percent) {
                    bar.style.width = percent + '%';
                }
                observer.unobserve(bar);
            }
        });
    }, {
        threshold: 0.3
    });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

    // ==========================================
    // 8. Card Tilt Effect
    // ==========================================
    const tiltCards = document.querySelectorAll('[data-tilt]');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation (max ±5deg)
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.5s ease-out';
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.1s ease-out';
        });
    });

    // ==========================================
    // 9. Magnetic Buttons
    // ==========================================
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const offsetX = (x - centerX) * 0.3;
            const offsetY = (y - centerY) * 0.3;
            
            btn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transition = 'transform 0.3s ease-out';
            btn.style.transform = 'translate(0px, 0px)';
        });

        btn.addEventListener('mouseenter', () => {
            btn.style.transition = 'transform 0.1s ease-out';
        });
    });

    // ==========================================
    // 10. Hero Particle System (Canvas)
    // ==========================================
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationFrameId;
        let isHeroVisible = true;

        const heroSection = document.getElementById('hero');

        const initCanvas = () => {
            canvas.width = heroSection.clientWidth;
            canvas.height = heroSection.clientHeight;
            createParticles();
        };

        const createParticles = () => {
            particles = [];
            const numParticles = 60;
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    radius: Math.random() * 2 + 1, // 1 to 3px
                    opacity: Math.random() * 0.5 + 0.2, // 0.2 to 0.7
                    speedX: Math.random() * 0.6 - 0.3, // -0.3 to 0.3
                    speedY: Math.random() * 0.6 - 0.3
                });
            }
        };

        const drawParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach((p, index) => {
                // Update position
                p.x += p.speedX;
                p.y += p.speedY;

                // Wrap around edges
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                // Draw particle
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`; // Gold color
                ctx.fill();

                // Draw connections
                for (let j = index + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        const lineOpacity = (1 - distance / 120) * 0.15;
                        ctx.strokeStyle = `rgba(212, 175, 55, ${lineOpacity})`;
                        ctx.stroke();
                    }
                }
            });

            if (isHeroVisible) {
                animationFrameId = requestAnimationFrame(drawParticles);
            }
        };

        // Resize handler with debounce
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                initCanvas();
            }, 250);
        });

        // Intersection Observer for performance
        const canvasObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                isHeroVisible = entry.isIntersecting;
                if (isHeroVisible) {
                    drawParticles();
                } else {
                    cancelAnimationFrame(animationFrameId);
                }
            });
        }, { threshold: 0 });

        canvasObserver.observe(heroSection);

        // Initial setup
        initCanvas();
    }

    // ==========================================
    // 12. Contact Form Handling
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name')?.value.trim();
            const email = document.getElementById('email')?.value.trim();
            const subject = document.getElementById('subject')?.value.trim();
            const message = document.getElementById('message')?.value.trim();
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields.');
                return;
            }

            // Email regex validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Construct mailto link
            const mailtoBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
            const mailtoLink = `mailto:dewanshgarg32@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
            
            // Open mailto
            window.location.href = mailtoLink;
            
            // Optional: Show success message/animation
            const btn = contactForm.querySelector('button[type="submit"]');
            if (btn) {
                const originalText = btn.innerHTML;
                btn.innerHTML = 'Message Sent! ✓';
                btn.classList.add('sent');
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.remove('sent');
                    contactForm.reset();
                }, 3000);
            }
        });
    }

    // ==========================================
    // 13. Counter Animation (optional enhancement)
    // ==========================================
    const counters = document.querySelectorAll('.grade-value');
    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const text = counter.innerText;
                    const isPercentage = text.includes('%');
                    const target = parseFloat(text.replace('%', ''));
                    
                    let current = 0;
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps approx
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            if (isPercentage) {
                                counter.innerText = Math.round(current * 10) / 10 + '%';
                            } else {
                                counter.innerText = (Math.round(current * 100) / 100).toFixed(2);
                            }
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = text; // Set exactly to target
                        }
                    };
                    
                    updateCounter();
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

});
