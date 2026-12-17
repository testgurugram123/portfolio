# Anuj Kumar – SDET Portfolio

A fast, responsive portfolio built with plain HTML5, CSS3 and vanilla JavaScript. No build step, no frameworks.

Content comes from Anuj Kumar's resume (`assets/resume/Anuj_Kumar_Resume.pdf`).

## Features
- Dark theme by default, with a persistent dark/light toggle
- Sticky navbar, mobile hamburger menu, active-section highlighting
- Scroll-reveal animations (IntersectionObserver) that respect `prefers-reduced-motion`
- Project filtering by technology
- Contact form with client-side validation
- Resume download, back-to-top button, auto-updating footer year

## Structure
```
sdet-portfolio/
├── index.html
├── css/        style.css, responsive.css
├── js/         main.js, theme.js, animations.js
├── assets/     images/, icons/, resume/Anuj_Kumar_Resume.pdf
└── README.md
```

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
cd sdet-portfolio
python -m http.server 8000
# open http://localhost:8000
```

## Configure
Edit the `CONFIG` object at the top of `js/main.js`:
- `githubProfileUrl` – your GitHub profile
- `repos` – optional public repository URL per project; the "View repository" link only appears when a URL is set

To update the resume, replace `assets/resume/Anuj_Kumar_Resume.pdf` (keep the file name).

## Contact form
The site is static, so the form is validated in the browser only and cannot deliver messages by itself. On a valid submit it opens the visitor's email app with the message pre-filled. For real delivery, integrate a service such as Formspree, EmailJS or Netlify Forms, or your own backend.

## Deploy to GitHub Pages
1. Create a GitHub repository and push the contents of `sdet-portfolio/` to the `main` branch (`index.html` at the repo root).
   ```bash
   git init
   git add .
   git commit -m "Add portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute the site is live at `https://<username>.github.io/<repo>/`.

Icons (Font Awesome) and the Inter font load from CDNs, so an internet connection is needed for them.
