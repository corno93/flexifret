/**
 * Scale definitions using interval notation
 *
 * Intervals:
 *   H  = Half step (1 semitone)
 *   W  = Whole step (2 semitones)
 *   3H = 3 half steps (3 semitones)
 *   2W = 2 whole steps (4 semitones)
 */

export const ScaleSteps = {
    "H": 1,
    "W": 2,
    "3H": 3,
    "2W": 4
};

export const SCALES = {
    // Modes
    'Ionian (Major)': 'W-W-H-W-W-W-H',
    'Dorian': 'W-H-W-W-W-H-W',
    'Phrygian': 'H-W-W-W-H-W-W',
    'Lydian': 'W-W-W-H-W-W-H',
    'Mixolydian': 'W-W-H-W-W-H-W',
    'Aeolian (Natural Minor)': 'W-H-W-W-H-W-W',
    'Locrian': 'H-W-W-H-W-W-W',

    // Pentatonic
    'Major Pentatonic': 'W-W-3H-W-3H',
    'Minor Pentatonic': '3H-W-W-3H-W',

    // Blues
    'Blues': '3H-W-H-H-3H-W',

    // Harmonic & Melodic
    'Harmonic Minor': 'W-H-W-W-H-3H-H',
    'Melodic Minor': 'W-H-W-W-W-W-H',
    'Harmonic Major': 'W-W-H-W-H-3H-H',

    // Exotic
    'Acoustic': 'W-W-W-H-W-H-W',
    'Algerian': 'W-H-3H-H-H-3H-H-W-H-W',
    'Altered (Super Locrian)': 'H-W-H-W-W-W-W',
    'Augmented': '3H-H-3H-H-3H-H',
    'Bebop Dominant': 'W-W-H-W-W-H-H-H',
    'Double Harmonic': 'H-3H-H-W-H-3H-H',
    'Enigmatic': 'H-3H-W-W-W-H-H',
    'Flamenco': 'H-3H-H-W-H-3H-H',
    'Gypsy': 'W-H-3H-H-H-W-W',
    'Half Diminished': 'W-H-W-H-W-W-W',
    'Hirajoshi': '2W-W-H-2W-H',
    'Hungarian Gypsy': 'W-H-3H-H-H-3H-H',
    'Hungarian Major': '3H-H-W-H-W-H-W',
    'In': 'H-2W-W-H-2W',
    'Insen': 'H-2W-W-3H-W',
    'Istrian': 'H-W-H-W-H',
    'Iwato': 'H-2W-H-2W-W',
    'Lydian Augmented': 'W-W-W-W-H-W-H',
    'Major Locrian': 'W-W-H-H-W-W-W',
    'Neapolitan Major': 'H-W-W-W-W-W-H',
    'Neapolitan Minor': 'H-W-W-W-H-3H-H',
    'Persian': 'H-3H-H-H-W-3H-H',
    'Phrygian Dominant': 'H-3H-H-W-H-W-W',
    'Prometheus': 'W-W-W-3H-H-W',
    'Scale of Harmonics': '3H-H-H-W-W-3H',
    'Tritone': 'H-3H-W-H-3H-W',
    'Two-Semitone Tritone': 'H-H-2W-H-H-2W',
    'Ukrainian Dorian': 'W-H-3H-H-W-H-W',
    'Whole Tone': 'W-W-W-W-W-W',
    'Yo': '3H-W-W-3H-W',
    'Chromatic': 'H-H-H-H-H-H-H-H-H-H-H-H'
};

/**
 * Get scale names grouped by category for UI display
 * @returns {Object} - Scales grouped by category
 */
export function getScalesByCategory() {
    return {
        'Modes': [
            'Ionian (Major)', 'Dorian', 'Phrygian', 'Lydian',
            'Mixolydian', 'Aeolian (Natural Minor)', 'Locrian'
        ],
        'Pentatonic & Blues': [
            'Major Pentatonic', 'Minor Pentatonic', 'Blues'
        ],
        'Harmonic & Melodic': [
            'Harmonic Minor', 'Melodic Minor', 'Harmonic Major'
        ],
        'Exotic & Other': Object.keys(SCALES).filter(name =>
            !['Ionian (Major)', 'Dorian', 'Phrygian', 'Lydian', 'Mixolydian',
              'Aeolian (Natural Minor)', 'Locrian', 'Major Pentatonic',
              'Minor Pentatonic', 'Blues', 'Harmonic Minor', 'Melodic Minor',
              'Harmonic Major'].includes(name)
        )
    };
}
