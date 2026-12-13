# syed.dev recreation

A responsive, dependency-free recreation of the public-facing syed.dev portfolio.

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive dark terminal-inspired design
- `script.js` — interactive Q&A panel, mobile navigation, and email-compose contact form

## Customize
Edit the project cards and profile text in `index.html`. Update the Q&A responses and contact email in `script.js` and `index.html`.

## Notes
This is an independent front-end recreation based on the publicly visible reference page, not the original site's source code. The contact form opens the visitor's default email application; it does not send or store submissions on a server. Google Fonts are loaded remotely, with system fallbacks.
