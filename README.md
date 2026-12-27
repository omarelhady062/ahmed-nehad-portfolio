# Ahmed Nehad, digital marketing portfolio

A static site for desktop and phone, with no build step and no dependencies. Preview it with `python -m http.server 8000` in this folder, then open `http://localhost:8000`.

- `projects.js`: every project's text, images, videos and presentation. Start here to change content.
- `app.js`: builds the pages. `motion.js`: all movement. `style.css`: the design, with one colour theme per brand (`.t-rivex` and so on).
- Movement follows the visitor's system setting. The button on the green strip switches it, and `?motion=on` or `?motion=off` in the address does the same.
- Icons are drawn SVG symbols in `index.html`. Do not type arrow or star characters as icons: iPhones show them as colour emoji.
- The Burger in Box and Bazooka presentations open on Canva, so both designs must stay shared by link.

## GitHub Pages
1. Create a public repository (e.g. `ahmed-nehad-portfolio`).
2. Upload the CONTENTS of this folder to the repository root, including `.nojekyll`. Do not upload the ZIP itself.
3. Commit to `main`. In Settings > Pages, choose Deploy from a branch, `main`, `/(root)`, Save.
4. Open the published URL shown in Pages. Project hash routes and relative assets work under the repository path.

GitHub browser uploads are limited to 25 MiB per file; command-line Git accepts files up to 100 MiB. Prefer compressed videos. The site and uploaded content will be public; review contact information and campaign screenshots before publishing.

