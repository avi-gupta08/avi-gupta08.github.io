# Avi Gupta: Portfolio

Static site in plain HTML, CSS and JavaScript. No build step or backend.

## Files
- `index.html`: content, structure and SEO metadata
- `style.css`: colors, layout and responsive rules
- `script.js`: links, mobile menu and hero lattice animation
- `README.md`: this guide

## Run locally
Open `index.html` in a browser, or run a local server from this folder:

    python -m http.server 8000

Then visit http://localhost:8000.

## Customize
1. Add your URLs to `LINKS` at the top of `script.js`.
2. Put screenshots in an `images/` folder and replace each placeholder, e.g.
   `<img class="shot" src="images/kairo.png" alt="KAIRO main window">`
3. Update the two "Status to be added" labels in `index.html`.
4. After deploying, add the canonical URL in the `<head>`.

## Deploy to GitHub Pages
1. Create a public repository named `your-username.github.io` (or any name, such as `portfolio`).
2. In this folder, run:

       git init
       git add .
       git commit -m "Add portfolio"
       git branch -M main
       git remote add origin https://github.com/your-username/REPOSITORY.git
       git push -u origin main

3. On GitHub, open **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. The site appears at `https://your-username.github.io/` or `https://your-username.github.io/REPOSITORY/`.
