/**
 * Utility functions for note calculations
 */

import { NOTES, ALL_NOTES, parseNote, getNoteIndex } from '../data/notes.js';
import { ScaleSteps } from '../data/scales.js';

/**
 * Calculate all notes in a scale given the interval pattern and root key
 * @param {string} scalePattern - Interval pattern (e.g., "W-W-H-W-W-W-H")
 * @param {string} key - Root note (e.g., "C", "F#")
 * @returns {string[]} - Array of note names in the scale
 */
export function getNotesInScale(scalePattern, key) {
    const notes = [key];
    const steps = scalePattern.split('-');
    let currentNoteIdx = getNoteIndex(key);

    for (const stepName of steps) {
        const step = ScaleSteps[stepName];
        if (step === undefined) {
            console.warn(`Unknown scale step: ${stepName}`);
            continue;
        }
        currentNoteIdx = (currentNoteIdx + step) % NOTES.length;
        const nextNote = NOTES[currentNoteIdx];
        // Avoid duplicating the root when we wrap around
        if (nextNote !== key) {
            notes.push(nextNote);
        }
    }

    return notes;
}

/**
 * Get notes for a string starting from an open note
 * @param {string} startingNote - Open string note (e.g., "E2")
 * @param {number} fretCount - Number of frets to generate
 * @returns {string[]} - Array of notes from open to highest fret
 */
export function getStringNotes(startingNote, fretCount) {
    const startIndex = ALL_NOTES.indexOf(startingNote);
    if (startIndex === -1) {
        throw new Error(`Unknown note: ${startingNote}`);
    }
    // +1 because fret 0 is the open string
    return ALL_NOTES.slice(startIndex, startIndex + fretCount + 1);
}

/**
 * Strip octave number from a note
 * @param {string} note - Note with octave (e.g., "C#4")
 * @returns {string} - Note without octave (e.g., "C#")
 */
export function stripOctave(note) {
    return note.replace(/\d+$/, '');
}

/**
 * Check if a note (with octave) is in a scale
 * @param {string} noteWithOctave - Note to check (e.g., "C#4")
 * @param {string[]} scaleNotes - Array of scale notes (without octaves)
 * @returns {boolean}
 */
export function isNoteInScale(noteWithOctave, scaleNotes) {
    const noteName = stripOctave(noteWithOctave);
    return scaleNotes.includes(noteName);
}

/**
 * Check if a note is the root of a scale
 * @param {string} noteWithOctave - Note to check (e.g., "C#4")
 * @param {string} rootNote - Root note of the scale (e.g., "C#")
 * @returns {boolean}
 */
export function isRootNote(noteWithOctave, rootNote) {
    return stripOctave(noteWithOctave) === rootNote;
}
