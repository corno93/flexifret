/**
 * Fretboard class - manages the entire fretboard rendering and state
 */

import { GuitarString } from './string.js';
import { getNotesInScale, isNoteInScale, isRootNote } from './noteUtils.js';
import { getDefaultTuning } from '../data/tunings.js';
import { ALL_NOTES } from '../data/notes.js';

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
        this.fretCount = Math.max(1, Math.min(count, 24));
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
