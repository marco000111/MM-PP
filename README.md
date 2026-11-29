# Marco Milad — NFC digital identity

A dependency-free, mobile-first contact website. It can be hosted as static files on an HTTPS host; no account or server-side code is required.

## Run locally

From this folder, run `python -m http.server 8000` and open `http://localhost:8000`.

## Personalize

- Update phone numbers, portfolio, and social profiles in [config.js](config.js).
- Add Marco’s original character artwork at `public/images/marco-character.png` to replace the clearly marked portrait placeholder.
- Set `email` in `config.js` when an email address is available. The email action is hidden until then.
- Add GitHub or LinkedIn to `socials` when their profile URLs are available.

The Save Contact action downloads a vCard containing the configured name, profession, phone numbers, and website. The portfolio and social links open in a new tab with safe external-link attributes.
