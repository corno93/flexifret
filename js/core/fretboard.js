/**
 * Fretboard class - manages the entire fretboard rendering and state
 */

import { GuitarString } from './string.js';
import { getNotesInScale, isNoteInScale, isRootNote } from './noteUtils.js';
import { getDefaultTuning } from '../data/tunings.js';

// Fret marker positions
const SINGLE_FRET_MARKS = [3, 5, 7, 9, 15, 17, 19, 21];
const DOUBLE_FRET_MARKS = [12, 24];

export class Fretboard {
    /**
     * Create a new Fretboard instance
     * @param {HTMLElement} container - The container element for the fretboard
     */
    constructor(container) {
        this.container = container;
        this.strings = [];
        this.tuning = getDefaultTuning();
        this.fretCount = 12;
        this.currentScale = null;
        this.currentKey = null;
    }

    /**
     * Initialize the fretboard with default settings
     */
    init() {
        this.render();
    }

    /**
     * Render the fretboard with current settings
     */
    render() {
        this.container.innerHTML = '';
        this.strings = [];

        // Set CSS variable for grid layout
        const root = document.documentElement;
        root.style.setProperty('--number-of-strings', this.tuning.notes.length);
        root.style.setProperty('--number-of-frets', this.fretCount + 1);

        // Create strings (reversed so low E is at bottom visually)
        const reversedNotes = [...this.tuning.notes].reverse();

        reversedNotes.forEach((openNote, idx) => {
            const guitarString = new GuitarString(openNote, this.fretCount, idx);
            const stringElement = guitarString.create();
            this.strings.push(guitarString);
            this.container.appendChild(stringElement);
        });

        // Add fret markers
        this._addFretMarkers();

        // Re-apply scale highlighting if active
        if (this.currentScale && this.currentKey) {
            this.highlightScale(this.currentScale, this.currentKey);
        }
    }

    /**
     * Add fret marker indicators
     */
    _addFretMarkers() {
        // Add markers to the first string's frets for reference
        if (this.strings.length === 0) return;

        const firstString = this.strings[0];

        SINGLE_FRET_MARKS.forEach(fretNum => {
            if (fretNum <= this.fretCount) {
                const fret = firstString.frets[fretNum];
                if (fret) {
                    fret.classList.add('single-fretmark');
                }
            }
        });

        DOUBLE_FRET_MARKS.forEach(fretNum => {
            if (fretNum <= this.fretCount) {
                const fret = firstString.frets[fretNum];
                if (fret) {
                    fret.classList.add('double-fretmark');
                }
            }
        });
    }

    /**
     * Set the tuning and re-render
     * @param {Object} tuning - Tuning object with notes array
     */
    setTuning(tuning) {
        this.tuning = tuning;
        this.render();
    }

    /**
     * Set the number of frets and re-render
     * @param {number} count - Number of frets
     */
    setFretCount(count) {
        this.fretCount = Math.max(1, Math.min(count, 24));
        this.render();
    }

    /**
     * Add a string to the fretboard
     * @param {string} note - Open note for the new string (defaults to low B)
     */
    addString(note = 'B1') {
        const newNotes = [note, ...this.tuning.notes];
        this.tuning = { ...this.tuning, notes: newNotes };
        this.render();
    }

    /**
     * Remove a string from the fretboard
     * @param {number} index - Index of string to remove (0 = lowest)
     */
    removeString(index = 0) {
        if (this.tuning.notes.length <= 1) {
            console.warn('Cannot remove the last string');
            return;
        }
        const newNotes = this.tuning.notes.filter((_, i) => i !== index);
        this.tuning = { ...this.tuning, notes: newNotes };
        this.render();
    }

    /**
     * Add frets to the fretboard
     * @param {number} count - Number of frets to add
     */
    addFrets(count = 1) {
        this.setFretCount(this.fretCount + count);
    }

    /**
     * Remove frets from the fretboard
     * @param {number} count - Number of frets to remove
     */
    removeFrets(count = 1) {
        this.setFretCount(this.fretCount - count);
    }

    /**
     * Highlight notes in a scale
     * @param {string} scalePattern - Scale interval pattern
     * @param {string} key - Root note of the scale
     */
    highlightScale(scalePattern, key) {
        this.currentScale = scalePattern;
        this.currentKey = key;

        // Clear existing highlights
        this.clearHighlights();

        // Calculate notes in scale
        const scaleNotes = getNotesInScale(scalePattern, key);

        // Highlight matching notes on each string
        this.strings.forEach(guitarString => {
            for (let fret = 0; fret <= this.fretCount; fret++) {
                const note = guitarString.getNoteAt(fret);
                if (note && isNoteInScale(note, scaleNotes)) {
                    const isRoot = isRootNote(note, key);
                    guitarString.highlightFret(fret, isRoot);
                }
            }
        });
    }

    /**
     * Clear all scale highlights
     */
    clearHighlights() {
        this.strings.forEach(s => s.clearHighlights());
    }

    /**
     * Clear the current scale selection
     */
    clearScale() {
        this.currentScale = null;
        this.currentKey = null;
        this.clearHighlights();
    }

    /**
     * Get current state of the fretboard
     * @returns {Object} - Current fretboard state
     */
    getState() {
        return {
            tuning: this.tuning,
            fretCount: this.fretCount,
            stringCount: this.tuning.notes.length,
            currentScale: this.currentScale,
            currentKey: this.currentKey
        };
    }
}
