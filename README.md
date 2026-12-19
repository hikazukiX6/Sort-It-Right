# Sort It Right

Static website for LDCW6123 Assignment 1 (plain HTML, CSS and JavaScript, no build step).

## Run it locally
Open `index.html` in a browser. For the best test, run a tiny server:

    python3 -m http.server 8000

then visit http://localhost:8000

## Publish on GitHub Pages
1. Create a new public repository on GitHub, for example `sort-it-right`.
2. Upload all files in this folder to the repository root (`index.html` must be at the top level).
3. Go to Settings > Pages. Under "Build and deployment" choose "Deploy from a branch", pick the `main` branch and the `/ (root)` folder, then Save.
4. After a minute or two your site is live at `https://YOUR-USERNAME.github.io/sort-it-right/`.
5. Open that link in an incognito window and on your phone to check the lecturer can see it.

## What to edit
Search every file for `EDIT` and fill it in.

- `team.html`: names, IDs, tasks, contribution write-ups, and photos in `assets/team/member1.jpg` and so on
- `whiteboard.html`: your Whiteboard share link and screenshots (put images in `assets/`)
- `findings.html` and `references.html`: finish the Greater KL paper summary and the missing author names
- `script.js`: the `PAGES` list is the menu, `ITEMS` is the item guide and quiz data
- `style.css`: colours are at the top, in `:root`

## Notes
- The item guide uses category labels, not official bin colours, because bin colours differ between councils. Check items with your local council or SWCorp before final submission.
- Translations (Bahasa Malaysia and Chinese) were drafted quickly. Have a fluent speaker check them.
- Do not use images you do not have permission to use. Credit anything you borrow on the references page.

## Languages (EN / BM / 中文)
- Menu, home hero, item guide and quiz are translated in `script.js`.
- All other page text is translated through `i18n-pages.js`. Each entry's key is the English text exactly as written in the HTML.
- If you change some English text in an HTML file, copy the new English text into `i18n-pages.js` as a new key (with `ms` and `zh`), otherwise that text stays in English when the language is switched.
- Have a fluent speaker proof-read the BM and Chinese before final submission.
