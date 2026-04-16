// LUXORA - Interactive Features

document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-links a, .btn-gold[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href;
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 50,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 2. Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal effect to sections and cards
    const revealElements = document.querySelectorAll('.perfume-card, .section h2, .about-text, .testimonial-card');
    
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // 3. Simple Newsletter Submission Simulation
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email-input').value;
            const button = newsletterForm.querySelector('button');
            
            button.textContent = 'Enrolled';
            button.style.backgroundColor = '#1A1A1A';
            newsletterForm.querySelector('input').value = '';
            
            alert(`Welcome to the inner circle, ${email}. Your luxury journey begins.`);
        });
    }

    // 4. Change Nav Background on Scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 100) {
            nav.style.backgroundColor = 'rgba(249, 246, 238, 0.95)';
            nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
            nav.style.padding = '15px 5%';
        } else {
            nav.style.backgroundColor = 'transparent';
            nav.style.boxShadow = 'none';
            nav.style.padding = '30px 5%';
        }
    });
});
