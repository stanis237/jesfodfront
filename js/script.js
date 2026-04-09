// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const expanded = navMenu.classList.contains('active');
    menuToggle.setAttribute('aria-expanded', expanded);
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

// SPA Navigation: Show section based on data-section or hash
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
    if (activeLink) activeLink.classList.add('active');
    
    // Update URL hash for SEO/sharing
    window.location.hash = sectionId;
}

// Nav links
document.querySelectorAll('.nav-link[data-section]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.dataset.section;
        showSection(sectionId);
    });
});

// Hash change listener for direct links / browser back/forward (SEO friendly)
window.addEventListener('hashchange', () => {
    const sectionId = window.location.hash.slice(1) || 'accueil';
    if (document.getElementById(sectionId)) {
        showSection(sectionId);
    }
});

// Init on load
document.addEventListener('DOMContentLoaded', () => {
    // Default to accueil
    showSection('accueil');
    
    // Handle initial hash
    if (window.location.hash) {
        const sectionId = window.location.hash.slice(1);
        if (document.getElementById(sectionId)) {
            showSection(sectionId);
        }
    }
});

// Simple Carousel for Actualités (3 items demo)
const carouselTrack = document.querySelector('.carousel-track');
if (carouselTrack) {
    let currentIndex = 0;
    const cards = carouselTrack.children;
    const totalCards = cards.length;
    
    // Auto or manual? Simple buttons or auto
    setInterval(() => {
        currentIndex = (currentIndex + 1) % totalCards;
        carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    }, 4000); // Change every 4s
}

// Smooth scroll for anchor links outside nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for animations (performance)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card').forEach(card => {
    observer.observe(card);
});

// Contact form handler
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation (HTML5 + custom)
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }
            
            // Get data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Demo: Alert (replace with EmailJS/Fetch to server)
            alert(`Message envoyé ! Merci ${data.nom} (${data.email}). Sujet: ${data.sujet || 'Général'}\nMessage: ${data.message}`);
            
            // Reset form
            form.reset();
            
            // Success message
            const button = form.querySelector('button[type="submit"]');
            const originalText = button.textContent;
            button.textContent = 'Envoyé !';
            button.style.background = '#28a745';
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '';
            }, 3000);
        });
    }
});


if ('loading' in HTMLImageElement.prototype) {
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    // Fallback for older browsers
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.head.appendChild(script);
}
