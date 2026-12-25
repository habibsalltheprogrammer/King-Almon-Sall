# Almon Sall — Christmas Greetings 2026

A responsive, static HTML/CSS/JavaScript Christmas greeting experience.

## Project files

- `index.html` — page structure, SEO and social-sharing metadata
- `style.css` — responsive luxury visual design and animations
- `script.js` — opening transition, optional original synthesized bell motif, and canvas snowfall
- `almon-sall.jpg` — supplied portrait converted to JPEG without face retouching

## Run locally

1. Extract this folder.
2. Keep all four files in the same project root.
3. Open `index.html` in a modern browser, or run a local server from this folder:

   ```bash
   python3 -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

The music button starts an original, softly synthesized bell motif only after a visitor taps it. It does not load an external track. Snowfall remains active on mobile and respects reduced-motion preferences.

## Replace the portrait

Replace `almon-sall.jpg` in this folder with the final portrait, keeping the exact filename. The page references it as `./almon-sall.jpg`. Use a high-quality portrait crop; the page does not apply face filters or retouching.

## GitHub

From inside the extracted project folder:

```bash
git init
git add .
git commit -m "Create Almon Sall Christmas greetings website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/almon-sall-christmas.git
git push -u origin main
```

Create the empty repository on GitHub first and replace `YOUR-USERNAME` with your GitHub username.

## Deploy to Vercel

1. Sign in at https://vercel.com and choose **Add New → Project**.
2. Import the GitHub repository.
3. Framework preset: **Other**.
4. Build command: leave blank.
5. Output directory: leave as `.` (project root).
6. Click **Deploy**.

You can also deploy using the Vercel CLI from this folder:

```bash
npm i -g vercel
vercel
```

For a production deployment, run `vercel --prod`.

## Before sharing

- Test the opening button, back button, and sound toggle on a phone.
- Confirm the portrait is present and named exactly `almon-sall.jpg`.
- For WhatsApp/Facebook link previews, deploy the site publicly first. The Open Graph image points to `./almon-sall.jpg`.
