# Marco Milad — NFC Digital Identity

Static, mobile-first personal site. No build command, framework, backend, or visitor login is required.

## Preview locally

Run `python -m http.server 8000` from the project root and open `http://localhost:8000`.

## Deploy to Vercel

1. Push this project folder to a GitHub repository, or install the Vercel CLI.
2. Import the repository in Vercel, or run `vercel` in this folder.
3. Keep the project root as the root directory and use the **Other** framework preset. No build command or output directory is needed for static deployment.
4. After deployment, add the resulting HTTPS URL to the NFC card. Update `website` in `config.js` if you want the downloaded contact to include a custom domain URL.

`vercel.json` explicitly serves the project root as the static output and sets basic response headers. Assets in `public/images/*` are therefore available at `/public/images/*` on Vercel.

## Update Marco's details

- Edit phone numbers, email, portfolio destination, and social links in `config.js`.
- Replace `public/images/marco-character.png` with the original character artwork to replace the local placeholder.
- Add email only when you want the email action to appear. Social cards are generated from the configured accounts.

The Save Contact button downloads a vCard with Marco's name, profession, configured phones, and website. The design respects reduced-motion settings.
