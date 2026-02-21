/**
 * Fretboard class - manages the entire fretboard rendering and state
 */

import { GuitarString } from './string.js';
import { getNotesInScale, isNoteInScale, isRootNote } from './noteUtils.js';
import { getDefaultTuning } from '../data/tunings.js';
import { ALL_NOTES } from '../data/notes.js';

// Base fret marker pattern (repeats every 24 frets)
// Single dots: 3, 5, 7, 9, 15, 17, 19, 21
// Double dots: 12, 24
const BASE_SINGLE_MARKS = [3, 5, 7, 9, 15, 17, 19, 21];
const BASE_DOUBLE_MARKS = [12, 24];
// All numbered fret positions in the base pattern
const BASE_NUMBERED_FRETS = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24];
const PATTERN_LENGTH = 24;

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
        // Stack to track removed notes for restoration
        this.removedNotes = [];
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

        // Set CSS variables for layout
        const root = document.documentElement;
        const stringCount = this.tuning.notes.length;
        root.style.setProperty('--number-of-strings', stringCount);
        root.style.setProperty('--number-of-frets', this.fretCount + 1);

        // Dynamically adjust fretboard height based on string count
        // Base height of 50px per string, minimum 300px
        const fretboardHeight = Math.max(300, stringCount * 50);
        root.style.setProperty('--fretboard-height', fretboardHeight);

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

        // Update string and fret count displays
        this._updateStringCountDisplay();
        this._updateFretCountDisplay();

        // Re-apply scale highlighting if active
        if (this.currentScale && this.currentKey) {
            this.highlightScale(this.currentScale, this.currentKey);
        }
    }

    /**
     * Update the string count display in the UI
     */
    _updateStringCountDisplay() {
        const stringCountEl = document.getElementById('string-count');
        if (stringCountEl) {
            stringCountEl.textContent = this.tuning.notes.length;
        }
    }

    /**
     * Update the fret count display in the UI
     */
    _updateFretCountDisplay() {
        const fretCountEl = document.getElementById('fret-count');
        if (fretCountEl) {
            fretCountEl.textContent = this.fretCount;
        }
    }

    /**
     * Check if a fret number should have a marker (accounting for pattern repeat)
     * @param {number} fretNum - The fret number to check
     * @param {number[]} basePattern - The base pattern array
     * @returns {boolean}
     */
    _isInPattern(fretNum, basePattern) {
        if (fretNum <= PATTERN_LENGTH) {
            return basePattern.includes(fretNum);
        }
        // For frets beyond 24, check if it matches the repeating pattern
        const offset = Math.floor((fretNum - 1) / PATTERN_LENGTH) * PATTERN_LENGTH;
        const positionInPattern = fretNum - offset;
        return basePattern.includes(positionInPattern);
    }

    /**
     * Add fret marker indicators and fret numbers
     */
    _addFretMarkers() {
        if (this.strings.length === 0) return;

        // Use the first string for markers (top visually, markers positioned absolutely)
        const firstString = this.strings[0];

        for (let fretNum = 1; fretNum <= this.fretCount; fretNum++) {
            const fret = firstString.frets[fretNum];
            if (!fret) continue;

            // Check for single fret marks - add a marker element
            if (this._isInPattern(fretNum, BASE_SINGLE_MARKS)) {
                const marker = document.createElement('div');
                marker.classList.add('fret-marker', 'single');
                fret.appendChild(marker);
            }

            // Check for double fret marks - add two marker elements
            if (this._isInPattern(fretNum, BASE_DOUBLE_MARKS)) {
                const markerTop = document.createElement('div');
                markerTop.classList.add('fret-marker', 'double-top');
                fret.appendChild(markerTop);

                const markerBottom = document.createElement('div');
                markerBottom.classList.add('fret-marker', 'double-bottom');
                fret.appendChild(markerBottom);
            }

            // Add fret number for numbered positions (on last string for bottom display)
            if (this._isInPattern(fretNum, BASE_NUMBERED_FRETS)) {
                const lastString = this.strings[this.strings.length - 1];
                const lastFret = lastString.frets[fretNum];
                if (lastFret) {
                    const fretNumber = document.createElement('span');
                    fretNumber.classList.add('fret-number');
                    fretNumber.textContent = fretNum;
                    lastFret.appendChild(fretNumber);
                }
            }
        }
    }

    /**
     * Set the tuning and re-render
     * Clears the removed notes stack since we're changing to a new tuning
     * @param {Object} tuning - Tuning object with notes array
     */
    setTuning(tuning) {
        this.tuning = tuning;
        this.removedNotes = []; // Clear stack when tuning changes
        this.render();
    }

    /**
     * Set the number of frets and re-render
     * @param {number} count - Number of frets
     */
    setFretCount(count) {
        // Minimum 1 fret, no maximum (pattern repeats)
        this.fretCount = Math.max(1, count);
        this.render();
    }

    /**
     * Add a string to the fretboard
     * First tries to restore a previously removed note, otherwise calculates
     * a new note by going down a perfect fourth (5 semitones) from the lowest string
     */
    addString() {
        let newNote;

        // First, try to restore a previously removed note
        if (this.removedNotes.length > 0) {
            newNote = this.removedNotes.pop();
        } else {
            // Calculate new note by going down 5 semitones (perfect fourth)
            const lowestNote = this.tuning.notes[0];
            const lowestIndex = ALL_NOTES.indexOf(lowestNote);
            const newIndex = Math.max(0, lowestIndex - 5);
            newNote = ALL_NOTES[newIndex];
        }

        const newNotes = [newNote, ...this.tuning.notes];
        this.tuning = { ...this.tuning, notes: newNotes };
        this.render();
    }

    /**
     * Remove a string from the fretboard
     * Stores the removed note so it can be restored when adding strings back
     * @param {number} index - Index of string to remove (0 = lowest)
     */
    removeString(index = 0) {
        if (this.tuning.notes.length <= 1) {
            console.warn('Cannot remove the last string');
            return;
        }
        // Store the removed note for potential restoration
        const removedNote = this.tuning.notes[index];
        this.removedNotes.push(removedNote);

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
