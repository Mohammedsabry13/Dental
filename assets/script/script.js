

// Licensed under the MIT License.
// Credit required: Mohammed Sabry
// Source: github.com/Mohammedsabry13
//
// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNavbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hero slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const totalSlides = slides.length;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % totalSlides;
    slides[currentSlide].classList.add('active');
}

setInterval(nextSlide, 5000);

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#navbarNav') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                        toggle: true
                    });
                }
            }
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.service-card, .dentist-card, .testimonial-card, .feature-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const navbar = document.querySelector('.navbar');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navbarToggler = document.querySelector('.navbar-toggler');
    
    if (navbarCollapse.classList.contains('show') && 
        !navbar.contains(event.target) && 
        !navbarToggler.contains(event.target)) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
            toggle: true
        });
    }
});





/**
 * ==============================================
 * Helper Function: Counter Animation
 * ==============================================
 * Animates a numeric value from 0 up to a target value in a given element.
 * Supports non-numeric suffixes (like %, $).
 */
function animateCounterValue(element, targetValue, duration) {
    const startTimestamp = performance.now();
    // Extract the numeric part (e.g., '15000' from '$15,000+')
    const numericValue = parseInt(targetValue.replace(/\D/g, ''), 10);
    // Extract the non-numeric part (e.g., '$+,')
    const suffixText = targetValue.replace(/[0-9]/g, '');

    function updateCounterDisplay(currentTimestamp) {
        const elapsedTime = currentTimestamp - startTimestamp;
        const progressRatio = Math.min(elapsedTime / duration, 1);

        // Easing function: easeInOutCubic for smoother start and end
        const easedProgress = progressRatio < 0.5 ?
            4 * progressRatio * progressRatio * progressRatio :
            1 - Math.pow(-2 * progressRatio + 2, 3) / 2;

        const currentNumber = Math.floor(easedProgress * numericValue);
        element.textContent = currentNumber + suffixText;

        if (progressRatio < 1) {
            requestAnimationFrame(updateCounterDisplay);
        } else {
            // Ensure the final value is exactly the target string
            element.textContent = targetValue;
        }
    }

    requestAnimationFrame(updateCounterDisplay);
}


/**
 * ==============================================
 * Intersection Observer & Animation Logic
 * ==============================================
 * Manages when the counter animations start based on scroll position.
 */

const observerConfiguration = {
    threshold: 0.3, // Triggers when 30% of the element is visible
    rootMargin: '0px'
};

const statisticsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const targetCard = entry.target;
            const counterElement = targetCard.querySelector('.numerical-display-headline');
            const finalValue = counterElement.getAttribute('data-target-value');

            // Add reveal animation class with slight delay
            setTimeout(() => {
                targetCard.classList.add('animated-reveal-element');
            }, 50);

            // Start counter animation with another slight delay
            setTimeout(() => {
                animateCounterValue(counterElement, finalValue, 2000); // 2 second duration
            }, 300);

            // Stop observing this specific card once animated
            observer.unobserve(targetCard);
        }
    });
}, observerConfiguration);


/**
 * ==============================================
 * Initialization & Event Handlers
 * ==============================================
 * Runs when the DOM is fully loaded.
 */

document.addEventListener('DOMContentLoaded', () => {
    const achievementCards = document.querySelectorAll('.milestone-achievement-card');

    // --- 1. Prepare Cards for Animation ---
    achievementCards.forEach(card => {
        const numericHeadline = card.querySelector('.numerical-display-headline');
        if (numericHeadline) {
            // Store the original value in a data attribute
            numericHeadline.setAttribute('data-target-value', numericHeadline.textContent);
            // Initialize display text to '0' with the original suffix
            const suffix = numericHeadline.textContent.replace(/[0-9]/g, '');
            numericHeadline.textContent = '0' + suffix;
        }
    });

    // --- 2. Start Observing Elements for Visibility ---
    achievementCards.forEach(card => {
        statisticsObserver.observe(card);
    });

    // --- 3. Add Hover Effects (CSS approach is often cleaner, but kept as JS here) ---
    achievementCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
            this.style.transition = 'all 0.3s ease';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

