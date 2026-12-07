# Ahmed Nehad — final responsive portfolio

One responsive site for desktop, tablet and mobile, with the original green (#D6FA45), dark (#151614), ivory (#F3F0E8) identity. Mobile uses its dedicated layout and animated five-item navigation. Desktop uses the original wide layout. WebP thumbnails and original full-resolution gallery images are included. Static site, no build or dependencies. For a local preview, run `python -m http.server 8000` in this folder and open `http://localhost:8000`. Opening index.html directly works for images, but automatic media detection requires HTTP.

## Media
Place original MP4 (H.264/AAC recommended) and presentations in the five folders under `media/`. Standard names: `reel-01.mp4`, `presentation.pptx`, `presentation.pdf`. RIVEX also has `reel-02.mp4`. Add extra video paths to `media-config.js`. The website checks for existing files when opening each project. Missing videos use the original still preview or a clearly labeled empty slot. PPTX is downloadable; export a PDF with the same content for browser viewing. Do not add private or unauthorized files.

## GitHub Pages
1. Create a public repository (e.g. `ahmed-nehad-portfolio`).
2. Upload the CONTENTS of this folder to the repository root, including `.nojekyll`. Do not upload the ZIP itself.
3. Commit to `main`. In Settings > Pages, choose Deploy from a branch, `main`, `/(root)`, Save.
4. Open the published URL shown in Pages. Project hash routes and relative assets work under the repository path.

GitHub browser uploads are limited to 25 MiB per file; command-line Git accepts files up to 100 MiB. Prefer compressed videos. The site and uploaded content will be public; review contact information and campaign screenshots before publishing.

## Quick start
Open index.html for a basic preview, or run START-WINDOWS.bat on Windows with Python installed to test local media. No separate mobile deployment is needed. The MP4 and presentation files have not been supplied; the folders contain instructions only.
