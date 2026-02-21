/**
 * Theme toggle functionality
 * Handles light/dark mode switching with localStorage persistence
 */

const THEME_KEY = 'flexifret-theme';
const DARK_MODE = 'dark-mode';
const LIGHT_MODE = 'light-mode';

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
 * Set the theme on the body element
 * @param {string} theme - 'dark-mode' or 'light-mode'
 */
export function setTheme(theme) {
    document.body.classList.remove(DARK_MODE, LIGHT_MODE);
    document.body.classList.add(theme);
    localStorage.setItem(THEME_KEY, theme);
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
