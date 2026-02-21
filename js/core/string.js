/**
 * GuitarString class - represents a single string on the fretboard
 */

import { getStringNotes } from './noteUtils.js';

export class GuitarString {
    /**
     * Create a new guitar string
     * @param {string} openNote - Open string note (e.g., "E2")
     * @param {number} fretCount - Number of frets on this string
     * @param {number} stringIndex - Index of this string (0 = highest pitch)
     */
    constructor(openNote, fretCount, stringIndex) {
        this.openNote = openNote;
        this.fretCount = fretCount;
        this.stringIndex = stringIndex;
        this.element = null;
        this.frets = [];
    }

    /**
     * Create the DOM element for this string
     * @returns {HTMLElement} - The string element
     */
    create() {
        this.element = document.createElement('div');
        this.element.classList.add('string');
        this.element.dataset.stringIndex = this.stringIndex;

        const notes = getStringNotes(this.openNote, this.fretCount);
        this.frets = [];

        for (let fretIdx = 0; fretIdx <= this.fretCount; fretIdx++) {
            const fret = this._createFret(notes[fretIdx], fretIdx);
            this.frets.push(fret);
            this.element.appendChild(fret);
        }

        return this.element;
    }

    /**
     * Create a single fret element
     * @param {string} note - Note at this fret
     * @param {number} fretIndex - Fret number (0 = open)
     * @returns {HTMLElement}
     */
    _createFret(note, fretIndex) {
        const fret = document.createElement('div');
        fret.classList.add('note-fret');
        fret.dataset.note = note;
        fret.dataset.fret = fretIndex;

        // Create note display element
        const noteDisplay = document.createElement('span');
        noteDisplay.classList.add('note-name');
        noteDisplay.textContent = note.replace(/\d+$/, ''); // Strip octave for display
        fret.appendChild(noteDisplay);

        return fret;
    }

    /**
     * Update all frets with new notes (for tuning changes)
     * @param {string} newOpenNote - New open string note
     */
    updateNotes(newOpenNote) {
        this.openNote = newOpenNote;
        const notes = getStringNotes(newOpenNote, this.fretCount);

        this.frets.forEach((fret, idx) => {
            fret.dataset.note = notes[idx];
            const noteDisplay = fret.querySelector('.note-name');
            if (noteDisplay) {
                noteDisplay.textContent = notes[idx].replace(/\d+$/, '');
            }
        });
    }

    /**
     * Highlight a fret as part of the scale
     * @param {number} fretIndex - Fret to highlight
     * @param {boolean} isRoot - Whether this is the root note
     */
    highlightFret(fretIndex, isRoot = false) {
        const fret = this.frets[fretIndex];
        if (fret) {
            fret.classList.add('in-scale');
            if (isRoot) {
                fret.classList.add('root-note');
            }
        }
    }

    /**
     * Clear all highlights from this string
     */
    clearHighlights() {
        this.frets.forEach(fret => {
            fret.classList.remove('in-scale', 'root-note');
        });
    }

    /**
     * Get the note at a specific fret
     * @param {number} fretIndex - Fret number
     * @returns {string} - Note at that fret
     */
    getNoteAt(fretIndex) {
        return this.frets[fretIndex]?.dataset.note;
    }
}
