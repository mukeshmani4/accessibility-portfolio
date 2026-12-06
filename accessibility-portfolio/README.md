# Accessibility Engineering Portfolio

A static, dependency-free portfolio website (HTML5, CSS3, JavaScript) for a Senior Accessibility Consultant. It works on GitHub Pages under a project URL such as `https://YOUR-USERNAME.github.io/accessibility-portfolio/`. All paths are relative, so no base-path configuration is needed.

**Pages**

| File | Content |
| --- | --- |
| `index.html` | Hero, featured projects, about, expertise, experience, philosophy, contact |
| `projects/conform.html` | CONFORM case study |
| `projects/cascade.html` | CASCADE case study |
| `projects/axe-core-automation.html` | Axe-core Accessibility Automation case study |
| `projects/accessibility-estimator.html` | Accessibility Estimator case study |
| `accessibility.html` | Accessibility statement, self-assessment checklist, testing instructions |

## 1. Finish the content (before publishing)

Nothing in this site has been invented. Anything not supplied is a **clearly marked amber placeholder**. Work through this list:

1. **Links.** Your name, LinkedIn and email are set in `assets/js/config.js`.
2. **Resume.** The site has no resume download, by design, because it is public.
3. **Experience.** Roles and descriptions come from your resume. Check each one is what you want public.
4. **Case studies.** In each file in `projects/`, replace the remaining amber "To confirm" blocks with real details, and replace the screenshot placeholders (see below). Then delete the "Draft content" note near the top.
5. **Licence.** Your name is already in `LICENSE`; check it is what you want.
6. **Open Graph URL.** After you know your Pages URL, run `sh scripts/set-site-url.sh https://YOUR-USERNAME.github.io/accessibility-portfolio` once. Social previews need absolute URLs.

Search the project for `to be added`, `To confirm` and `placeholder` to be sure nothing is left.

### Adding screenshots

1. Put optimised images (WebP, PNG or JPG, ideally under 200 KB) in `assets/images/`. Remove any confidential data first.
2. In the case-study file, replace a `<figure class="shot">...</figure>` block with:

```html
<figure class="shot">
  <img src="../assets/images/conform-report.png" width="1200" height="750" loading="lazy"
       alt="Describe what the image shows and why it matters, not just 'screenshot'">
  <figcaption>CONFORM: a generated WCAG-referenced defect report.</figcaption>
</figure>
```

## 2. Preview locally

```sh
cd accessibility-portfolio
python3 -m http.server 8000
```

Open `http://localhost:8000/`. To test the GitHub Pages base path exactly, serve the parent folder and open `http://localhost:8000/accessibility-portfolio/`.

## 3. Create the GitHub repository

Do this in your own GitHub account. You never need to share a password or token with anyone, including in chat.

1. On github.com choose **New repository**. Name it `accessibility-portfolio`, set it to **Public** (free GitHub Pages needs a public repository on most plans), and do **not** add a README, .gitignore or licence (this folder already has them).
2. Upload the files. Easiest: on the empty repository page choose **uploading an existing file**, drag in the *contents* of this folder (including the `assets`, `projects` and `scripts` folders and the hidden `.nojekyll` file), and commit to `main`.
   Or with Git on your computer (it will use your own sign-in):

```sh
cd accessibility-portfolio
git init -b main
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/YOUR-USERNAME/accessibility-portfolio.git
git push -u origin main
```

## 4. Turn on GitHub Pages

1. In the repository open **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then **Save**.
4. Wait one to two minutes. The page shows your URL: `https://YOUR-USERNAME.github.io/accessibility-portfolio/`.

## 5. Deployment verification checklist

- [ ] The live URL loads over HTTPS and the home page shows styling (not plain text).
- [ ] The browser console has no 404 errors (DevTools > Console and Network).
- [ ] Every header link, project card, "Back" and "Next project" link works on the live site.
- [ ] Each case study loads, and its header links return to the home page sections.
- [ ] `accessibility.html` loads from the footer link.
- [ ] LinkedIn and email links go to your real profile.
- [ ] Favicon appears in the browser tab.
- [ ] Paste the URL into a link-preview tool (for example LinkedIn Post Inspector) and confirm the title, description and image.
- [ ] Run the accessibility tests below against the live URL.
- [ ] No amber placeholders or "Draft content" notes remain.
- [ ] Searching the site for the old name of the first project returns nothing. CONFORM is the only name used.

## 6. Accessibility testing

The site is built to aim for WCAG 2.2 AA. **Do not claim conformance until you have tested it yourself.** The statement page lists exactly what has and has not been verified.

- **Automated.** Install axe-core once (`npm install axe-core`) or use the axe DevTools / Lighthouse browser panels. Run on every page, at desktop and 320 px widths, including with the mobile menu open.
- **Keyboard.** Tab through every page. Check the skip link, visible focus on every control, no traps, Escape closes the mobile menu, and arrow keys, Home and End move between the lifecycle tabs.
- **Screen readers.** NVDA and JAWS on Windows, VoiceOver on macOS and iOS, TalkBack on Android. Check landmarks, headings, link names and the tabs.
- **Zoom and reflow.** 320 CSS px wide and 400% zoom: no two-dimensional scrolling (the checklist table scrolls inside its own labelled region).
- **Contrast.** Check any colour you change. Current palette ratios: body text on paper 16.9:1, muted text on paper 8.1:1, links on paper 6.2:1, text on navy 16.9:1, muted text on navy 11.6:1, links on navy 8.8:1, ink on the yellow highlight 14.7:1.
- **Motion and forced colours.** Turn on "reduce motion" and a high-contrast mode in your OS.

## 7. Project structure

```
accessibility-portfolio/
├── index.html
├── accessibility.html
├── projects/            case-study pages
├── assets/
│   ├── css/styles.css   all styling (design tokens at the top)
│   ├── js/config.js     your name and links: edit this
│   ├── js/main.js       menu, tabs, reveal animation (progressive enhancement)
│   ├── images/          og-image.png and your screenshots
│   ├── icons/           favicons
├── scripts/set-site-url.sh
├── .nojekyll
├── README.md
└── LICENSE
```

The site works with JavaScript turned off: navigation, content and links remain usable, and the lifecycle tabs show as stacked sections.

## Customising

- Colours, spacing and fonts are CSS custom properties at the top of `assets/css/styles.css`. If you change colours, re-check contrast.
- Fonts use the system font stack, so no font files are downloaded.
- The header and footer are repeated in each HTML file. If you change them, change them in all six pages.
