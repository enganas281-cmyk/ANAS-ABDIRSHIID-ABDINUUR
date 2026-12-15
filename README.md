# Anas Abdirashiid Abdinuur – Portfolio

A modern, responsive personal portfolio built with **React 18** and **Vite**. It features icy white glassmorphism, silver details, 3D tilt cards, categorized skill cards, a downloadable CV, a rotating glass cube, scroll animations, a light/dark theme toggle with animated backgrounds and a working contact form.

## Quick start

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into /dist
npm run preview  # preview the production build
```

Requires Node.js 18 or newer.

## Project structure

```
├── index.html              # SEO meta tags, fonts, root element
├── vite.config.js
├── public/                 # static files (favicon, your CV PDF)
└── src/
    ├── main.jsx            # app entry
    ├── App.jsx             # page layout
    ├── assets/anas.webp     # profile portrait
    ├── data/portfolio.js   # ALL editable content lives here
    ├── styles/global.css   # design tokens, glass, 3D and animations
    └── components/
        ├── Background.jsx  # orbs, cursor glow, scroll progress
        ├── Navbar.jsx  Hero.jsx  About.jsx  Skills.jsx
        ├── Projects.jsx  Services.jsx  Contact.jsx  Footer.jsx
        └── ui/             # Reveal, Tilt, SectionHead, Cards
```

## Customising your content

Edit **`src/data/portfolio.js`**:

- **Photo**: replace `src/assets/anas.webp`.
- **CV**: replace `public/Anas-Abdirashiid-Abdinuur-CV.pdf` with your own PDF (keep the file name, or update `cvUrl` and `cvName`).
- **Social links**: fill in the `u` field for LinkedIn and GitHub. Links left empty are hidden everywhere.
- **Projects**: show up to six; add entries to the `projects` array: `{ t, d, image, tech: [], github, demo }`. Import screenshots from `src/assets`. Buttons without a link are hidden. While the array is empty, a "case studies are being added" card is shown.
- **Education**: fill in `institution`, `field` and `period` to show them.

## Dark mode

The toggle (☾/☀) in the navbar switches between the light blue/sky-blue theme and the dark theme, and remembers the visitor's choice (it follows the device setting on the first visit).

## Contact form

By default the form opens the visitor’s email app with the message pre-filled. For real backend delivery, set `formEndpoint` in `src/data/portfolio.js` to a form service URL (for example a [Formspree](https://formspree.io) endpoint). The form sends a JSON `POST` with `name`, `email` and `msg`.

## Deploying

- **Vercel / Netlify**: import the GitHub repo. Build command `npm run build`, output directory `dist`.
- **GitHub Pages**: in `vite.config.js` set `base: "/<your-repo-name>/"`, run `npm run build`, and publish the `dist` folder (for example with the `gh-pages` package or a GitHub Actions workflow).

## Uploading to GitHub

```bash
git init
git add .
git commit -m "Initial commit: portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## License

© Anas Abdirashiid Abdinuur. All rights reserved.
