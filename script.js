/**
 * INMOBILIARIA SCHILMAN - JAVASCRIPT
 */

document.addEventListener("DOMContentLoaded", function() {
    
    // Header sticky con efecto de scroll
    const mainHeader = document.querySelector(".main-header");
    
    window.addEventListener("scroll", function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            mainHeader.classList.add("scrolled");
        } else {
            mainHeader.classList.remove("scrolled");
        }
    });
    
    // Animaciones de entrada
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate-in");
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    const animateElements = document.querySelectorAll(".hero-text, .full-width-image");
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Tracking de clics (opcional para analytics)
    function trackClick(action, label) {
        console.log("Click tracked:", action, label);
    }
    
    // Tracking de enlaces sociales
    const socialLinks = document.querySelectorAll(".social-links a, .footer-social a");
    socialLinks.forEach(link => {
        link.addEventListener("click", function() {
            const platform = this.textContent.trim();
            trackClick("social_click", platform);
        });
    });
    
    console.log("🏢 Inmobiliaria Schilman - Sitio cargado correctamente");
    
});
