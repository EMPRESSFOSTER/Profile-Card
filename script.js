/**
 * Profile Card Component - Dynamic Features
 * Handles time updates, keyboard navigation, and interactive elements
 */

class ProfileCard {
    constructor() {
        this.timeElement = document.querySelector('[data-testid="test-user-time"]');
        this.updateInterval = null;
        this.init();
    }

    init() {
        // Initial time update
        this.updateTime();
        
        // Set up interval to update time every 1000ms (1 second)
        this.updateInterval = setInterval(() => this.updateTime(), 1000);
        
        // Set up keyboard navigation
        this.setupKeyboardNavigation();
        
        // Cleanup on page unload
        window.addEventListener('beforeunload', () => this.destroy());
    }

    /**
     * Update the current time display to Date.now() in milliseconds
     */
    updateTime() {
        if (this.timeElement) {
            const currentTime = Date.now();
            this.timeElement.textContent = currentTime.toString();
        }
    }

    /**
     * Set up keyboard navigation for all interactive elements
     */
    setupKeyboardNavigation() {
        const profileCard = document.querySelector('[data-testid="test-profile-card"]');
        if (!profileCard) return;

        // Get all focusable elements
        const focusableElements = profileCard.querySelectorAll(
            'a, button, [tabindex]:not([tabindex="-1"])'
        );

        // Ensure all interactive elements are keyboard focusable
        focusableElements.forEach((element) => {
            if (!element.hasAttribute('tabindex')) {
                element.setAttribute('tabindex', '0');
            }
        });

        // Add focus management
        profileCard.addEventListener('keydown', (event) => {
            this.handleKeyboardNavigation(event, focusableElements);
        });
    }

    /**
     * Handle keyboard navigation within the card
     * @param {KeyboardEvent} event
     * @param {NodeList} focusableElements
     */
    handleKeyboardNavigation(event, focusableElements) {
        const { key } = event;
        const currentElement = document.activeElement;
        
        if (key !== 'Tab' && key !== 'ArrowRight' && key !== 'ArrowLeft') {
            return;
        }

        const focusableArray = Array.from(focusableElements);
        const currentIndex = focusableArray.indexOf(currentElement);

        if (key === 'Tab' || key === 'ArrowRight') {
            // Move to next focusable element
            if (event.shiftKey) {
                // Shift+Tab or ArrowLeft - previous
                const prevIndex = currentIndex === 0 ? focusableArray.length - 1 : currentIndex - 1;
                focusableArray[prevIndex]?.focus();
            } else {
                // Tab or ArrowRight - next
                const nextIndex = (currentIndex + 1) % focusableArray.length;
                focusableArray[nextIndex]?.focus();
            }
        }
    }

    /**
     * Clean up resources
     */
    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
    }
}

/**
 * Initialize the Profile Card when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    new ProfileCard();
});

/**
 * Enhanced accessibility: Announce time updates to screen readers
 * This is handled via aria-live="polite" in the HTML, but we can enhance it further
 */
const announceTimeToScreenReaders = () => {
    const timeElement = document.querySelector('[data-testid="test-user-time"]');
    if (timeElement && timeElement.getAttribute('aria-live')) {
        // The aria-live attribute will automatically announce changes
        // No additional code needed, but this shows intent
        console.debug('Time updates are announced via aria-live="polite"');
    }
};

// Ensure all links have proper semantics for screen readers
window.addEventListener('load', () => {
    const socialLinks = document.querySelectorAll('[data-testid^="test-user-social-"]');
    socialLinks.forEach((link) => {
        if (link.target === '_blank' && !link.getAttribute('aria-label')) {
            const text = link.textContent.trim();
            link.setAttribute('aria-label', `Visit our ${text} profile (opens in new window)`);
        }
    });
});

// Utility: Test function to verify all required elements exist
function verifyProfileCardElements() {
    const requiredElements = [
        'test-profile-card',
        'test-user-name',
        'test-user-bio',
        'test-user-time',
        'test-user-avatar',
        'test-user-social-links',
        'test-user-hobbies',
        'test-user-dislikes'
    ];

    const results = {};
    requiredElements.forEach((testId) => {
        const element = document.querySelector(`[data-testid="${testId}"]`);
        results[testId] = !!element;
        if (!element) {
            console.warn(`Missing element: ${testId}`);
        }
    });

    const allPresent = Object.values(results).every(Boolean);
    console.log('Profile Card Elements Verification:', results);
    console.log('All required elements present:', allPresent);
    return results;
}

// Utility: Verify semantic HTML structure
function verifySemanticStructure() {
    const checks = {
        hasArticleTag: !!document.querySelector('article[data-testid="test-profile-card"]'),
        hasFigureTag: !!document.querySelector('figure'),
        hasNavigationTag: !!document.querySelector('nav'),
        hasSectionTags: document.querySelectorAll('section').length >= 2,
        hasHeaderTag: !!document.querySelector('header'),
        hasHeadings: document.querySelectorAll('h1, h2, h3, h4, h5, h6').length > 0
    };

    console.log('Semantic Structure Verification:', checks);
    return checks;
}

// Export for testing if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ProfileCard, verifyProfileCardElements, verifySemanticStructure };
}
