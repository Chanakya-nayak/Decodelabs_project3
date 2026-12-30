# Project 3 - Interactive Web Elements (StudyDesk)

A simple interactive webpage built with plain HTML, CSS, and JavaScript for DecodeLabs Frontend Project 3.

## What is included

- **Dark Mode Toggle**: Switches light and dark themes using a `.is-dark` class on `body` and saves the preference in `localStorage`.
- **Mobile Menu Toggle**: Responsive navbar menu that opens and closes using `classList.toggle('is-open')` with CSS transitions.
- **Study Round Counter**: Increases, decreases, and resets a counter with a daily target check (`0` to `10`).
- **Quick Notes List**: Adds and removes notes dynamically using `document.createElement()`, `appendChild()`, and `textContent` (no `innerHTML`), plus a live character counter and Done/Undo toggle.
- **FAQ Accordion**: Expandable questions using `.is-open` state classes.

## Standards followed

- Only `const` and `let` variables (no `var`).
- `js-` class prefix used strictly for JavaScript hooks (not styled in CSS).
- `is-` class prefix used strictly for visual states (`.is-dark`, `.is-open`, `.is-done`, `.is-hidden`, `.is-limit`).
- Safe DOM updates with `textContent` instead of `innerHTML`.
- Separate small functions following the Input -> Process -> Output flow.

## How to run

Open `index.html` in any browser. No build tools or packages required.

Built by Chanakya.
