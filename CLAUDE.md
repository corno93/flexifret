# Project Guide: Interactive Fretboard (Vanilla JS and HTML)

## Project Overview
- **Goal:** An interactive guitar fretboard that highlights notes, scales and tunings and adds/minus's strings and frets. 

- **Current State:** 
	- I have given an attempt at this project years ago and you can see it at this directory locally /Users/alex.cornelio/Code/me/fretflex
		- Here you can see the structure for the project and how i wish we can define the scales,  notes and tunings.
		- The original project is from here `https://github.com/musicandcode/interactive-fretboard`
	- my version (fretflex) adds tunings and scales to the original interactive-fretboard. However, fretflex is not fully working. fretflex is also missing some parts of interactive-fretboard, which is adding/reducing strings and adding/reducing frets. 

- **Key Features to Implement:**
    - Dynamic fretboard rendering based on string count/tuning.
    - Note highlighting on click/hover.
    - Scale selection (Major, Minor, Pentatonic).
    - Adding extra frets
    - Adding extra strings

## Environment & Commands
- **Dev Server:** `npx serve .` (Preferred for previewing changes)
- **Validation:** `npx eslint .` (If you have a linter) or simply "Check browser console for errors."
- **Tech Stack:** - HTML5 (Semantic tags preferred)
    - CSS3 (Flexbox/Grid for the fretboard)
    - ES6+ JavaScript (Modules/`type="module"` preferred)
- **Deployment:** The project must run by simply opening `index.html` via a local server.

## Coding Standards
- No external frameworks (React/Vue/etc.) unless specified.
- Use modular JavaScript where possible.
- Keep CSS in a separate `style.css` file.
- Reference implementation: /Users/alex.cornelio/Code/me/fretflex and https://github.com/musicandcode/interactive-fretboard

## Source Material Hierarchy
1. **fretflex (/Users/alex.cornelio/Code/me/fretflex):** Primary source for Scale definitions, Tuning logic, and overall project structure. (Priority for UI/Data).
2. **Interactive-Fretboard (GitHub):** Primary source for the "Dynamic Fret/String" addition/reduction logic. (Priority for missing core features).

## Git Workflow
- **Branching:** Always create a new descriptive git branch before starting a new feature or major refactor (e.g., `feature/add-scales` or `fix/fret-logic`).
- **Commits:** Use clear, concise commit messages.
- **Merge:** Do not merge branches yourself; let the user review the branch first.