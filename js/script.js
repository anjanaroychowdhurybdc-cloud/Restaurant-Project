document.addEventListener('DOMContentLoaded', () => {

    // 1. Preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                // Trigger initial animations after loader hides
                triggerScrollAnimations();
            }, 500);
        }, 1000); // Artificial delay to show loader
    }

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar-custom');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Parallax Hero Effect
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            let offset = window.scrollY;
            // Move background slower than foreground
            heroBg.style.transform = `translateY(${offset * 0.4}px)`;
        });
    }

    // 4. Intersection Observer for Scroll Reveal Animations
    function triggerScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);

        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
        revealElements.forEach(el => observer.observe(el));
    }

    // Fallback if no preloader
    if (!preloader) triggerScrollAnimations();

    // 5. Booking Form Feedback
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = document.getElementById('submitBtn');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Reserving...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = 'Reservation Confirmed!';
                btn.style.backgroundColor = 'var(--accent-gold)';
                btn.style.color = '#000';
                form.reset();

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.backgroundColor = 'transparent';
                    btn.style.color = 'var(--accent-gold)';
                    btn.disabled = false;
                }, 4000);
            }, 2000);
        });
    }
});
