/**
 * FlexiFret - Interactive Fretboard
 * Main entry point
 */

import { Fretboard } from './core/fretboard.js';
import { populateTunings, populateScales, populateKeys, populateFretCounts } from './ui/selectors.js';
import { setupEventHandlers, setupStringControls, setupFretControls } from './ui/handlers.js';

// DOM Elements
const elements = {
    fretboard: document.querySelector('.fretboard'),
    tuningSelector: document.querySelector('#tuning-selector'),
    scaleSelector: document.querySelector('#scale-selector'),
    keySelector: document.querySelector('#key-selector'),
    fretCountSelector: document.querySelector('#fret-count-selector'),
    addStringBtn: document.querySelector('#add-string-btn'),
    removeStringBtn: document.querySelector('#remove-string-btn'),
    addFretBtn: document.querySelector('#add-fret-btn'),
    removeFretBtn: document.querySelector('#remove-fret-btn')
};

/**
 * Initialize the application
 */
function init() {
    // Create fretboard instance
    const fretboard = new Fretboard(elements.fretboard);

    // Populate all selectors
    populateTunings(elements.tuningSelector);
    populateScales(elements.scaleSelector);
    populateKeys(elements.keySelector);
    populateFretCounts(elements.fretCountSelector, 5, 24, 12);

    // Set default key to A
    elements.keySelector.value = 'A';

    // Set default scale to Minor Pentatonic and get its pattern
    const minorPentatonicOption = Array.from(elements.scaleSelector.options)
        .find(opt => opt.textContent === 'Minor Pentatonic');
    if (minorPentatonicOption) {
        elements.scaleSelector.value = minorPentatonicOption.value;
    }

    // Set up event handlers
    setupEventHandlers(fretboard, {
        tuningSelector: elements.tuningSelector,
        scaleSelector: elements.scaleSelector,
        keySelector: elements.keySelector,
        fretCountSelector: elements.fretCountSelector
    });

    // Set up string/fret controls
    setupStringControls(fretboard, elements.addStringBtn, elements.removeStringBtn);
    setupFretControls(fretboard, elements.addFretBtn, elements.removeFretBtn);

    // Initialize the fretboard
    fretboard.init();

    // Apply default scale highlighting (A Minor Pentatonic)
    if (elements.scaleSelector.value && elements.keySelector.value) {
        fretboard.highlightScale(elements.scaleSelector.value, elements.keySelector.value);
    }

    // Expose for debugging
    window.fretboard = fretboard;
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
