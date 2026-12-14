# Yousef Ahmed — Portfolio

A dependency-free, static portfolio for Yousef Ahmed, Junior Full-Stack Developer specializing in PHP and Laravel. It is compatible with GitHub Pages and does not require a PHP runtime or backend.

## Project structure

```text
portfolio/
├── index.html                 # Page structure and SEO metadata
├── imeges/                    # Existing photos, project screenshots, favicon
├── src/
│   ├── css/portfolio.css      # Design tokens, layout, responsive styles
│   ├── data/
│   │   ├── profile.js         # Name, title and social/contact links
│   │   ├── education.js       # MET studies and NTI training timeline
│   │   ├── experience.js     # Project-based practical experience
│   │   ├── projects.js        # Project content (edit this to manage projects)
│   │   ├── skills.js          # Categorized skills
│   │   └── translations.js    # English and Arabic page copy
│   └── js/app.js              # Rendering and small interactive behaviors
├── scripts/serve.py           # Local static server with JavaScript MIME support
└── README.md
```

## Technologies

- Semantic HTML5
- CSS3 with shared custom properties for color, type, spacing, radii and motion
- Modern browser JavaScript modules; no framework or runtime dependencies
- Google Fonts (Cairo, Noto Sans Arabic, Tajawal, DM Sans, and Manrope), with local system font fallbacks

## Run locally

JavaScript modules need to be served over HTTP. On Windows, run the included server from the project folder:

```bash
python scripts/serve.py
```

Then open `http://localhost:8000`. The included server sets a JavaScript MIME type that browsers require for ES modules. Alternatively, if you use Node.js:

```bash
npx serve .
```

There are no dependencies to install, and no compile/build step.

## Add a project

Edit only [`src/data/projects.js`](src/data/projects.js). Add one object to the `projects` array; the existing card design will render it automatically. Example Laravel project (replace the sample wording and links with real details before publishing):

```js
{
  id: "laravel-inventory",
  title: "Inventory Management App",
  description: "A Laravel application for tracking products and stock changes.",
  image: "imeges/laravel-inventory.png",
  imageAlt: "Inventory dashboard with a product list",
  technologies: ["Laravel", "PHP", "MySQL"],
  category: "Full stack",
  liveUrl: "https://your-real-demo.example",
  githubUrl: "https://github.com/your-account/your-repository",
  featured: true,
  features: ["Product management", "Stock tracking"],
},
```

Put the screenshot in `imeges/` (or another project folder) and set `image` to its relative path. `imageAlt` describes it for screen readers. Use an empty array for unknown technologies or features, and an empty string for links or years that do not exist. The Live Demo and GitHub actions are hidden automatically when their URLs are empty. If both project links are empty, a neutral “Project links coming soon” note appears. Do not publish example URLs as working links.

To maintain the project list:

1. **Add:** copy the example object into the `projects` array and give it a unique `id`.
2. **Update:** edit that project's fields in place.
3. **Change its image:** copy the new image into the repository and update `image` (and `imageAlt`).
4. **Change technologies:** edit the `technologies` array; remove a technology by deleting its string.
5. **Update links:** set `liveUrl` and `githubUrl` to the real URLs. Set either to `""` to hide its button.
6. **Feature or unfeature:** set `featured` to `true` or `false`.
7. **Remove:** delete the complete object from the array, including its surrounding comma as needed.

`category` and `features` are optional. Leave unavailable facts blank; the layout handles missing optional values.

## Update personal information

- Change email, phone, and social links in [`src/data/profile.js`](src/data/profile.js). Edit names, titles, and other page copy in [`src/data/translations.js`](src/data/translations.js). Only real contact details and profile URLs should be listed; empty contact values hide their actions.
- Edit grouped skills and their labels in [`src/data/skills.js`](src/data/skills.js). Remove any technology or concept you do not want to claim.
- Update MET and NTI entries in [`src/data/education.js`](src/data/education.js); the current NTI entry is a 120-hour certified Full-Stack Web Development program. Update practical project experience in [`src/data/experience.js`](src/data/experience.js). Do not add unverified dates, employers, or clients.
- Update English and Arabic interface copy in [`src/data/translations.js`](src/data/translations.js), and project translations in [`src/data/projects.js`](src/data/projects.js).
- Replace personal/project images in `imeges/` and keep their paths current.
- Edit SEO title and description in `index.html`.
- Shared colors, fonts, spacing, breakpoints, radii and transitions live at the top of [`src/css/portfolio.css`](src/css/portfolio.css).

## Display settings

Use the **Settings** button in the top navigation to switch between coordinated light and dark themes, choose an accent color, select Cairo, Noto Sans Arabic, Tajawal, or DM Sans, and switch between English and Arabic. The page background follows the selected theme so the color palette stays balanced. Arabic mode sets right-to-left page direction. Your choices are saved in this browser with `localStorage`; they do not require an account or contact a backend.

## Build and deploy

There is no build step. Commit and push the site files to the branch configured for GitHub Pages (commonly `main` with the repository root as the publishing source). In the repository, open **Settings → Pages**, select the correct branch and folder, and save. GitHub Pages will publish the static HTML, CSS, JavaScript, and images. It will not run Laravel or PHP; link to separately hosted PHP/Laravel demos from project data.

## Contact integration

The portfolio is static and does not submit a contact form. Contact actions use the configured email, phone, LinkedIn, GitHub, and WhatsApp links in `src/data/profile.js`.
