/**
 * UI Selector population functions
 */

import { TUNINGS } from '../data/tunings.js';
import { SCALES, getScalesByCategory } from '../data/scales.js';
import { NOTES } from '../data/notes.js';

/**
 * Populate the tuning selector dropdown
 * @param {HTMLSelectElement} selector - The tuning select element
 */
export function populateTunings(selector) {
    selector.innerHTML = '';

    Object.entries(TUNINGS).forEach(([category, tunings]) => {
        const optGroup = document.createElement('optgroup');
        optGroup.label = formatCategoryName(category);

        tunings.forEach(tuning => {
            const option = document.createElement('option');
            option.value = tuning.name;
            option.textContent = tuning.name;
            option.dataset.notes = JSON.stringify(tuning.notes);
            optGroup.appendChild(option);
        });

        selector.appendChild(optGroup);
    });
}

/**
 * Populate the scale selector dropdown
 * @param {HTMLSelectElement} selector - The scale select element
 */
export function populateScales(selector) {
    selector.innerHTML = '';

    // Add "None" option
    const noneOption = document.createElement('option');
    noneOption.value = '';
    noneOption.textContent = '-- Select Scale --';
    selector.appendChild(noneOption);

    const categories = getScalesByCategory();

    Object.entries(categories).forEach(([category, scaleNames]) => {
        const optGroup = document.createElement('optgroup');
        optGroup.label = category;

        scaleNames.forEach(name => {
            const pattern = SCALES[name];
            if (pattern) {
                const option = document.createElement('option');
                option.value = pattern;
                option.textContent = name;
                optGroup.appendChild(option);
            }
        });

        selector.appendChild(optGroup);
    });
}

/**
 * Populate the key selector dropdown
 * @param {HTMLSelectElement} selector - The key select element
 */
export function populateKeys(selector) {
    selector.innerHTML = '';

    NOTES.forEach(note => {
        const option = document.createElement('option');
        option.value = note;
        option.textContent = note;
        selector.appendChild(option);
    });
}

/**
 * Populate the fret count selector
 * @param {HTMLSelectElement} selector - The fret count select element
 * @param {number} min - Minimum frets
 * @param {number} max - Maximum frets
 * @param {number} defaultValue - Default selection
 */
export function populateFretCounts(selector, min = 5, max = 24, defaultValue = 12) {
    selector.innerHTML = '';

    for (let i = min; i <= max; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `${i} frets`;
        if (i === defaultValue) {
            option.selected = true;
        }
        selector.appendChild(option);
    }
}

/**
 * Format category name for display
 * @param {string} category - Raw category name
 * @returns {string} - Formatted name
 */
function formatCategoryName(category) {
    return category
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, str => str.toUpperCase())
        .trim();
}
