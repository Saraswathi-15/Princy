/* Simple JavaScript for Mobile Menu and Sticky Nav Interaction */

document.addEventListener('DOMContentLoaded', function () {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', function () {
            navLinks.classList.toggle('active');

            // Animate hamburger icon (simple text switch for now, could be improved)
            if (navLinks.classList.contains('active')) {
                hamburger.innerHTML = '<i class="fas fa-times"></i>';
            } else {
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }

    // Close mobile menu when a link is clicked
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });

    // Sticky Scroll Effect (Optional: add shadow or shrink on scroll)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '1rem 0';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });

    // Learn More Expansion Logic
    const learnMoreBtn = document.getElementById('learn-more-about');
    const extraContent = document.getElementById('extra-about-text');

    if (learnMoreBtn && extraContent) {
        learnMoreBtn.addEventListener('click', function () {
            if (extraContent.style.display === 'none') {
                extraContent.style.display = 'block';
                learnMoreBtn.textContent = 'Show Less';
            } else {
                extraContent.style.display = 'none';
                learnMoreBtn.textContent = 'Learn More';
            }
        });
    }

    // Form Submission Handling (Mockup)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Thank you for your message! We will contact you shortly.');
            contactForm.reset();
        });
    }

    // Event Interaction Modal Logic
    const modal = document.getElementById('event-modal');
    const closeBtn = document.getElementById('close-modal');
    const eventBtns = document.querySelectorAll('.event-btn');
    const formContents = document.querySelectorAll('.event-form-content');
    const eventForms = document.querySelectorAll('.event-form-content form');
    const successScreen = document.getElementById('success-screen');
    const successClose = document.getElementById('success-close');

    if (modal && eventBtns.length > 0) {
        eventBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetFormId = `form-${btn.getAttribute('data-form')}`;

                // Reset views
                formContents.forEach(content => content.classList.remove('active'));

                // Show selected form
                const targetForm = document.getElementById(targetFormId);
                if (targetForm) {
                    targetForm.classList.add('active');
                    modal.style.display = 'flex';
                    document.body.style.overflow = 'hidden'; // Prevent scrolling
                }
            });
        });

        const closeModal = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        };

        closeBtn.addEventListener('click', closeModal);
        successClose.addEventListener('click', closeModal);

        // Close on outside click
        window.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        // Form Submission Mockup
        eventForms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                // Hide current form
                form.parentElement.classList.remove('active');

                // Show success screen
                successScreen.classList.add('active');
                form.reset();
            });
        });
    }

    // Gallery Video Animation Trigger
    const galleryVideo = document.getElementById('gallery-video');
    const galleryGrid = document.querySelector('.gallery-grid');

    if (galleryVideo && galleryGrid) {
        galleryVideo.addEventListener('ended', function () {
            // Trigger image entrance animation
            galleryGrid.classList.add('animate-start');

            // Start looping the video after the first play
            galleryVideo.loop = true;
            galleryVideo.play();
        }, { once: true });
    }

    // --- Golf Rain Effect (Reusable) ---
    const initGolfRain = (containerId, sectionId) => {
        const rainContainer = document.getElementById(containerId);
        const targetSection = document.getElementById(sectionId);

        if (rainContainer && targetSection) {
            const spawnRate = 900;
            let rainInterval = null;

            const createRainElement = () => {
                const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (isReducedMotion) return;

                const element = document.createElement('div');
                element.className = 'rain-element';
                const iconClass = Math.random() > 0.5 ? 'fa-solid fa-golf-ball-tee' : 'fa-solid fa-flag';
                element.innerHTML = `<i class="${iconClass}"></i>`;

                const left = Math.random() * 100;
                const size = 0.5 + Math.random() * 1.0;
                const duration = 7 + Math.random() * 7;

                element.style.left = `${left}%`;
                element.style.fontSize = `${size}rem`;
                element.style.animationDuration = `${duration}s`;

                rainContainer.appendChild(element);
                setTimeout(() => element.remove(), duration * 1000);
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        if (!rainInterval) rainInterval = setInterval(createRainElement, spawnRate);
                    } else {
                        clearInterval(rainInterval);
                        rainInterval = null;
                    }
                });
            }, { threshold: 0.1 });

            observer.observe(targetSection);
        }
    };

    // Initialize rain effect for available pages
    initGolfRain('golf-rain-bg', 'membership-lifestyle');
    initGolfRain('events-golf-rain', 'events-lifestyle');
    initGolfRain('contact-golf-rain', 'contact-lifestyle');
});
