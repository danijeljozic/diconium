# diconium AI slide deck microsite

## project purpose

This repository contains a dark mode, slide deck style microsite for presenting diconium Data & AI offerings in first client conversations, sales pitches and executive briefings.

The narrative focuses on how diconium helps companies create value from software, data and AI by moving from isolated experiments to scalable, governed and measurable AI solutions.

## how to open locally

Open `index.html` directly in a modern browser.

No build step and no external dependencies are required.

## folder structure

```text
diconium-ai-slide-deck/
  index.html
  css/
    styles.css
  js/
    deck.js
  assets/
    README.md
  README.md
```

## navigation

The deck supports:

- left and right arrow keys
- page up and page down
- visible previous and next controls
- slide dots
- mouse wheel navigation
- touch swipe navigation

## where to replace logo and images

The current `index.html` contains a text based `diconium` wordmark placeholder in the top left corner. Replace this with the official approved diconium logo asset when available.

Place approved assets inside the `assets/` folder and update the markup or CSS paths accordingly.

Do not use employee photos, client images or brand assets unless they are approved for this specific sales usage.

## notes on brand compliance

The implementation follows these design principles from the Diconium Design Guide 2025:

- dark background with white wordmark for strong contrast
- black, white and orange `#FF5000` as the core colors
- orange as accent color rather than dominant background
- lowercase editorial headings
- Campton as preferred typeface, with Tenorite and system sans serif fallback
- corner placement for the wordmark
- resonance inspired left to right vertical panel layouts and abstract shapes

The website intentionally avoids unauthorized logos, stock employee imagery and invented client references.

## browser support

Tested for modern versions of:

- Chrome
- Edge
- Safari
- Firefox

The site uses standard HTML, CSS and JavaScript. It should work locally without a web server.
