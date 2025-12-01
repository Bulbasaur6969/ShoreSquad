/**
 * ShoreSquad - Main Application
 * Interactive features: crew management, mobile menu, event handling
 */

// ================================================
// Utility Functions
// ================================================

/**
 * Debounce function for performance optimization
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 */
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

/**
 * Throttle function for performance optimization
 * @param {Function} func - Function to throttle
 * @param {number} limit - Limit time in milliseconds
 */
const throttle = (func, limit) => {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// ================================================
// Mobile Menu Toggle
// ================================================

class MobileMenu {
    constructor() {
        this.menuToggle = document.getElementById('menuToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        if (this.menuToggle) {
            this.menuToggle.addEventListener('click', () => this.toggleMenu());
            this.navLinks.forEach(link => {
                link.addEventListener('click', () => this.closeMenu());
            });
        }
    }

    toggleMenu() {
        this.navMenu.classList.toggle('active');
        const isExpanded = this.navMenu.classList.contains('active');
        this.menuToggle.setAttribute('aria-expanded', isExpanded);
    }

    closeMenu() {
        this.navMenu.classList.remove('active');
        this.menuToggle.setAttribute('aria-expanded', false);
    }
}

// ================================================
// Crew Management System
// ================================================

class CrewManager {
    constructor() {
        this.crewForm = document.getElementById('crewForm');
        this.crewMembers = document.getElementById('crewMembers');
        this.crewNameInput = document.getElementById('crewName');
        this.crewEmailInput = document.getElementById('crewEmail');
        
        // Load crew from localStorage
        this.crew = this.loadCrew();
        
        if (this.crewForm) {
            this.crewForm.addEventListener('submit', (e) => this.addCrewMember(e));
            this.renderCrew();
        }
    }

    /**
     * Load crew data from localStorage
     * @returns {Array} Array of crew members
     */
    loadCrew() {
        const savedCrew = localStorage.getItem('shorequad_crew');
        return savedCrew ? JSON.parse(savedCrew) : [];
    }

    /**
     * Save crew data to localStorage
     */
    saveCrew() {
        localStorage.setItem('shorequad_crew', JSON.stringify(this.crew));
    }

    /**
     * Add a new crew member
     * @param {Event} e - Form submit event
     */
    addCrewMember(e) {
        e.preventDefault();
        
        const name = this.crewNameInput.value.trim();
        const email = this.crewEmailInput.value.trim();
        
        if (name && email) {
            const member = {
                id: Date.now(),
                name: name,
                email: email,
                joinDate: new Date().toLocaleDateString()
            };
            
            this.crew.push(member);
            this.saveCrew();
            this.renderCrew();
            
            // Reset form
            this.crewForm.reset();
            this.crewNameInput.focus();
            
            // Show success message
            this.showNotification(`${name} added to your crew! 🎉`);
        }
    }

    /**
     * Remove a crew member
     * @param {number} memberId - Member ID to remove
     */
    removeCrewMember(memberId) {
        this.crew = this.crew.filter(member => member.id !== memberId);
        this.saveCrew();
        this.renderCrew();
        this.showNotification('Crew member removed');
    }

    /**
     * Render crew members list
     */
    renderCrew() {
        if (this.crew.length === 0) {
            this.crewMembers.innerHTML = '<li class="empty-state">No crew members yet. Add your first eco-warrior!</li>';
            return;
        }

        this.crewMembers.innerHTML = this.crew.map(member => `
            <li class="crew-member-item">
                <div class="crew-member-info">
                    <strong>${this.escapeHtml(member.name)}</strong>
                    <span class="crew-member-email">${this.escapeHtml(member.email)}</span>
                    <span class="crew-member-date">Joined: ${member.joinDate}</span>
                </div>
                <button class="crew-remove-btn" data-id="${member.id}" aria-label="Remove ${this.escapeHtml(member.name)} from crew">×</button>
            </li>
        `).join('');

        // Add event listeners to remove buttons
        document.querySelectorAll('.crew-remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const memberId = parseInt(e.target.dataset.id);
                this.removeCrewMember(memberId);
            });
        });
    }

    /**
     * Escape HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Show notification
     * @param {string} message - Message to display
     */
    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.setAttribute('role', 'status');
        notification.setAttribute('aria-live', 'polite');
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// ================================================
// Smooth Scroll & Button Interactions
// ================================================

class ButtonActions {
    constructor() {
        this.startBtn = document.getElementById('startBtn');
        this.learnBtn = document.getElementById('learnBtn');
        
        if (this.startBtn) {
            this.startBtn.addEventListener('click', () => this.scrollToSection('crew'));
        }
        
        if (this.learnBtn) {
            this.learnBtn.addEventListener('click', () => this.scrollToSection('map'));
        }
    }

    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

// ================================================
// Performance Monitoring
// ================================================

class PerformanceMonitor {
    constructor() {
        if ('PerformanceObserver' in window) {
            this.observeLongTasks();
        }
    }

    observeLongTasks() {
        try {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    console.warn('Long task detected:', entry.duration, 'ms');
                }
            });
            
            observer.observe({ entryTypes: ['longtask'] });
        } catch (e) {
            console.info('Long task API not supported');
        }
    }
}

// ================================================
// Lazy Loading Images
// ================================================

class LazyImageLoader {
    constructor() {
        if ('IntersectionObserver' in window) {
            this.initIntersectionObserver();
        }
    }

    initIntersectionObserver() {
        const imageElements = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        imageElements.forEach(img => imageObserver.observe(img));
    }
}

// ================================================
// API Integration Stubs
// ================================================

class WeatherService {
    /**
     * Fetch weather data (stub for API integration)
     * @param {number} lat - Latitude
     * @param {number} lon - Longitude
     */
    static async getWeather(lat, lon) {
        // Replace with actual OpenWeatherMap API call
        console.log(`Fetching weather for coordinates: ${lat}, ${lon}`);
        // Example: const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=YOUR_API_KEY`);
    }
}

class MapService {
    /**
     * Initialize map (stub for Leaflet/Mapbox integration)
     */
    static initMap() {
        // Replace with actual map library integration
        console.log('Initializing map...');
        // Example: L.map('mapElement').setView([51.505, -0.09], 13);
    }
}

// ================================================
// Accessibility Helpers
// ================================================

class AccessibilityHelper {
    constructor() {
        this.enhanceFormAccessibility();
        this.addSkipLink();
    }

    enhanceFormAccessibility() {
        const formInputs = document.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('invalid', (e) => {
                e.preventDefault();
                this.showFormError(input, 'This field is required and must be valid');
            });
        });
    }

    showFormError(input, message) {
        if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('error-message')) {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.setAttribute('role', 'alert');
            errorDiv.textContent = message;
            input.parentNode.insertBefore(errorDiv, input.nextSibling);
        }
    }

    addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        document.body.insertBefore(skipLink, document.body.firstChild);
    }
}

// ================================================
// Theme Toggle (Optional)
// ================================================

class ThemeToggle {
    constructor() {
        this.prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
        this.applyTheme();
    }

    applyTheme() {
        if (this.prefersDark.matches) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
        }

        this.prefersDark.addEventListener('change', () => this.applyTheme());
    }
}

// ================================================
// Analytics Stub
// ================================================

class Analytics {
    /**
     * Track user events (stub for analytics integration)
     * @param {string} eventName - Event name
     * @param {Object} eventData - Event data
     */
    static trackEvent(eventName, eventData = {}) {
        console.log(`Event tracked: ${eventName}`, eventData);
        // Example: gtag('event', eventName, eventData);
    }
}

// ================================================
// Application Initialization
// ================================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🏖️ ShoreSquad App Initializing...');

    // Initialize all modules
    new MobileMenu();
    new CrewManager();
    new ButtonActions();
    new PerformanceMonitor();
    new LazyImageLoader();
    new AccessibilityHelper();
    new ThemeToggle();

    // Track page load
    Analytics.trackEvent('page_load', {
        timestamp: new Date().toISOString()
    });

    console.log('✅ ShoreSquad App Ready!');

    // Initialize map and weather when API keys are available
    // MapService.initMap();
    // WeatherService.getWeather(latitude, longitude);
});

// ================================================
// Service Worker Registration (PWA Support)
// ================================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when service worker is created
        // navigator.serviceWorker.register('./js/service-worker.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

// ================================================
// Keyboard Navigation Enhancements
// ================================================

document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('navMenu');
        const menuToggle = document.getElementById('menuToggle');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', false);
        }
    }
});

// ================================================
// Console Easter Egg
// ================================================

console.log(
    '%c🏖️ Welcome to ShoreSquad! 🏖️',
    'font-size: 24px; font-weight: bold; color: #00A878;'
);
console.log(
    '%cRally your crew, track weather, and hit the next beach cleanup!',
    'font-size: 14px; color: #FF6B5B;'
);
console.log(
    '%cVisit our source code or learn more at https://github.com/shorequad',
    'font-size: 12px; color: #FFD700;'
);
