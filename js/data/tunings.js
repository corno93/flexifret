/**
 * Tuning definitions organized by category
 *
 * Each tuning is an object with:
 *   name: Display name
 *   notes: Array of open string notes (low to high)
 *   category: Category for UI grouping
 */

export const TUNINGS = {
    standard: [
        {
            name: 'Standard E',
            notes: ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'],
            category: 'Standard'
        }
    ],

    open: [
        {
            name: 'Open A',
            notes: ['E2', 'A2', 'E3', 'A3', 'C#4', 'E4'],
            category: 'Open'
        },
        {
            name: 'Open B',
            notes: ['B1', 'F#2', 'B2', 'F#3', 'B3', 'D#4'],
            category: 'Open'
        },
        {
            name: 'Open C',
            notes: ['C2', 'G2', 'C3', 'G3', 'C4', 'E4'],
            category: 'Open'
        },
        {
            name: 'Open D',
            notes: ['D2', 'A2', 'D3', 'F#3', 'A3', 'D4'],
            category: 'Open'
        },
        {
            name: 'Open E',
            notes: ['E2', 'B2', 'E3', 'G#3', 'B3', 'E4'],
            category: 'Open'
        },
        {
            name: 'Open F',
            notes: ['C2', 'F2', 'C3', 'F3', 'A3', 'F4'],
            category: 'Open'
        },
        {
            name: 'Open G',
            notes: ['D2', 'G2', 'D3', 'G3', 'B3', 'D4'],
            category: 'Open'
        }
    ],

    dropped: [
        {
            name: 'Half Step Down',
            notes: ['D#2', 'G#2', 'C#3', 'F#3', 'A#3', 'D#4'],
            category: 'Dropped'
        },
        {
            name: 'Full Step Down',
            notes: ['D2', 'G2', 'C3', 'F3', 'A3', 'D4'],
            category: 'Dropped'
        },
        {
            name: '1.5 Steps Down',
            notes: ['C#2', 'F#2', 'B2', 'E3', 'G#3', 'C#4'],
            category: 'Dropped'
        },
        {
            name: 'Drop A',
            notes: ['A1', 'E2', 'A2', 'D3', 'F#3', 'B3'],
            category: 'Dropped'
        },
        {
            name: 'Drop B',
            notes: ['B1', 'F#2', 'B2', 'E3', 'G#3', 'C#4'],
            category: 'Dropped'
        },
        {
            name: 'Drop C',
            notes: ['C2', 'G2', 'C3', 'F3', 'A3', 'D4'],
            category: 'Dropped'
        },
        {
            name: 'Drop D',
            notes: ['D2', 'A2', 'D3', 'G3', 'B3', 'E4'],
            category: 'Dropped'
        }
    ],

    extended: [
        {
            name: '7-String Standard',
            notes: ['B1', 'E2', 'A2', 'D3', 'G3', 'B3', 'E4'],
            category: 'Extended'
        },
        {
            name: '8-String Standard',
            notes: ['F#1', 'B1', 'E2', 'A2', 'D3', 'G3', 'B3', 'E4'],
            category: 'Extended'
        },
        {
            name: 'Bass 4-String',
            notes: ['E1', 'A1', 'D2', 'G2'],
            category: 'Bass'
        },
        {
            name: 'Bass 5-String',
            notes: ['B0', 'E1', 'A1', 'D2', 'G2'],
            category: 'Bass'
        }
    ]
};

/**
 * Get all tunings as a flat array
 * @returns {Array} - All tuning objects
 */
export function getAllTunings() {
    return Object.values(TUNINGS).flat();
}

/**
 * Find a tuning by name
 * @param {string} name - Tuning name to find
 * @returns {Object|undefined} - Tuning object or undefined
 */
export function getTuningByName(name) {
    return getAllTunings().find(t => t.name === name);
}

/**
 * Get the default tuning
 * @returns {Object} - Standard E tuning
 */
export function getDefaultTuning() {
    return TUNINGS.standard[0];
}
