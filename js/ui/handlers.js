/**
 * Event handlers for UI interactions
 */

import { getTuningByName } from '../data/tunings.js';

/**
 * Set up all event handlers for the fretboard UI
 * @param {Fretboard} fretboard - The fretboard instance
 * @param {Object} selectors - Object containing DOM selector references
 */
export function setupEventHandlers(fretboard, selectors) {
    const { tuningSelector, scaleSelector, keySelector, fretCountSelector } = selectors;

    // Tuning change handler
    if (tuningSelector) {
        tuningSelector.addEventListener('change', (e) => {
            const tuning = getTuningByName(e.target.value);
            if (tuning) {
                fretboard.setTuning(tuning);
            }
        });
    }

    // Scale change handler
    if (scaleSelector) {
        scaleSelector.addEventListener('change', (e) => {
            const pattern = e.target.value;
            if (pattern && keySelector) {
                fretboard.highlightScale(pattern, keySelector.value);
            } else {
                fretboard.clearScale();
            }
        });
    }

    // Key change handler
    if (keySelector) {
        keySelector.addEventListener('change', (e) => {
            if (scaleSelector && scaleSelector.value) {
                fretboard.highlightScale(scaleSelector.value, e.target.value);
            }
        });
    }

    // Fret count change handler
    if (fretCountSelector) {
        fretCountSelector.addEventListener('change', (e) => {
            fretboard.setFretCount(parseInt(e.target.value, 10));
        });
    }

    // Fretboard hover interactions
    fretboard.container.addEventListener('mouseover', (e) => {
        if (e.target.classList.contains('note-fret')) {
            e.target.classList.add('hovered');
        }
    });

    fretboard.container.addEventListener('mouseout', (e) => {
        if (e.target.classList.contains('note-fret')) {
            e.target.classList.remove('hovered');
        }
    });

    // Click to show note info
    fretboard.container.addEventListener('click', (e) => {
        const fret = e.target.closest('.note-fret');
        if (fret) {
            const note = fret.dataset.note;
            const fretNum = fret.dataset.fret;
            console.log(`Clicked: ${note} (fret ${fretNum})`);
        }
    });
}

/**
 * Set up add/remove string buttons
 * @param {Fretboard} fretboard - The fretboard instance
 * @param {HTMLButtonElement} addBtn - Add string button
 * @param {HTMLButtonElement} removeBtn - Remove string button
 */
export function setupStringControls(fretboard, addBtn, removeBtn) {
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            fretboard.addString();
        });
    }

    if (removeBtn) {
        removeBtn.addEventListener('click', () => {
            fretboard.removeString();
        });
    }
}

/**
 * Set up add/remove fret buttons
 * @param {Fretboard} fretboard - The fretboard instance
 * @param {HTMLButtonElement} addBtn - Add fret button
 * @param {HTMLButtonElement} removeBtn - Remove fret button
 */
export function setupFretControls(fretboard, addBtn, removeBtn) {
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            fretboard.addFrets(1);
        });
    }

    if (removeBtn) {
        removeBtn.addEventListener('click', () => {
            fretboard.removeFrets(1);
        });
    }
}
