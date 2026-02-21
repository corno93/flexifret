/**
 * Theme toggle functionality
 * Handles light/dark mode switching with localStorage persistence
 */

const THEME_KEY = 'flexifret-theme';
const DARK_MODE = 'dark-mode';
const LIGHT_MODE = 'light-mode';

// Theme colors for browser chrome
const THEME_COLORS = {
    [DARK_MODE]: '#121212',
    [LIGHT_MODE]: '#F8F9FA'
};

/**
 * Initialize theme from localStorage or system preference
 */
export function initTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);

    if (savedTheme) {
        // Use saved preference
        setTheme(savedTheme);
    } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(prefersDark ? DARK_MODE : LIGHT_MODE);
    }
}

/**
 * Set the theme on the body element and update meta theme-color
 * @param {string} theme - 'dark-mode' or 'light-mode'
 */
export function setTheme(theme) {
    document.body.classList.remove(DARK_MODE, LIGHT_MODE);
    document.body.classList.add(theme);
    localStorage.setItem(THEME_KEY, theme);

    // Update browser theme-color meta tags
    updateThemeColorMeta(THEME_COLORS[theme]);
}

/**
 * Update the theme-color meta tag(s) for browser chrome
 * @param {string} color - The color value to set
 */
function updateThemeColorMeta(color) {
    // Get all theme-color meta tags
    const themeColorMetas = document.querySelectorAll('meta[name="theme-color"]');

    if (themeColorMetas.length > 0) {
        // Update all existing theme-color meta tags
        themeColorMetas.forEach(meta => {
            meta.setAttribute('content', color);
        });
    } else {
        // Create one if it doesn't exist
        const meta = document.createElement('meta');
        meta.name = 'theme-color';
        meta.content = color;
        document.head.appendChild(meta);
    }
}

/**
 * Toggle between light and dark mode
 */
export function toggleTheme() {
    const currentTheme = document.body.classList.contains(LIGHT_MODE) ? LIGHT_MODE : DARK_MODE;
    const newTheme = currentTheme === DARK_MODE ? LIGHT_MODE : DARK_MODE;
    setTheme(newTheme);
}

/**
 * Set up the theme toggle button
 * @param {HTMLButtonElement} button - The toggle button element
 */
export function setupThemeToggle(button) {
    if (button) {
        button.addEventListener('click', toggleTheme);
    }
}
