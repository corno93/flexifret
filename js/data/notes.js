/**
 * Note definitions for the fretboard
 *
 * NOTES: 12-note chromatic scale (used for scale calculations)
 * ALL_NOTES: Full chromatic range C0-B8 (used for fret mapping)
 */

export const NOTES = [
    "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"
];

// Generate ALL_NOTES programmatically (C0 through B8)
export const ALL_NOTES = [];
for (let octave = 0; octave <= 8; octave++) {
    for (const note of NOTES) {
        ALL_NOTES.push(`${note}${octave}`);
    }
}

/**
 * Parse a note string into its components
 * @param {string} note - Note in scientific pitch notation (e.g., "C#4")
 * @returns {{ name: string, octave: number }} - Parsed note object
 */
export function parseNote(note) {
    const match = note.match(/^([A-G]#?)(\d)$/);
    if (!match) {
        throw new Error(`Invalid note format: ${note}`);
    }
    return {
        name: match[1],
        octave: parseInt(match[2], 10)
    };
}

/**
 * Get the index of a note in the chromatic scale (0-11)
 * @param {string} noteName - Note name without octave (e.g., "C#")
 * @returns {number} - Index in NOTES array
 */
export function getNoteIndex(noteName) {
    const index = NOTES.indexOf(noteName);
    if (index === -1) {
        throw new Error(`Unknown note: ${noteName}`);
    }
    return index;
}
