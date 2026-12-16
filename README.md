# Randa Fathy — Portfolio

A static personal portfolio for **Randa Fathy**, Senior Frontend Developer. It presents her experience, technical skills, selected healthcare and enterprise projects, engineering approach, and contact details.

The site is built with **HTML5, CSS3, and vanilla JavaScript only**. There is no framework, package manager, build step, backend, database, API call, or third-party runtime dependency.

## Live site

Published with GitHub Pages:

**https://rfathy.github.io/portfolio/**

## Structure

```text
portfolio/
├── index.html
├── css/
│   ├── style.css          # Design tokens, base styles, components, layout
│   └── responsive.css     # Responsive breakpoints and mobile navigation
├── js/
│   ├── main.js            # Theme, navigation, scroll state, footer year
│   └── projects.js        # Keeps project detail panels to one open at a time
├── assets/
│   ├── images/
│   │   ├── og-cover.png
│   │   └── projects/      # Add real project screenshots here
│   └── icons/
├── documents/
│   └── Randa-Fathy-Senior-Frontend-Developer-CV.pdf
├── favicon.ico
├── favicon.svg
├── robots.txt
├── sitemap.xml
└── README.md
```

## Run locally

No installation or build step is required.

- Open `index.html` directly in a modern browser, **or**
- Serve the repository root with any simple static file server.

All paths are document-relative (`./css/...`, `./assets/...`, `./documents/...`), so the site works from both `file://` and the `/portfolio/` GitHub Pages subpath.

## Design system

### Light theme (default)

- Warm paper background `#F7F4EE`
- Warm white surfaces `#FFFDF9`
- Charcoal text `#202521`
- Deep teal accent `#0E6B5F`
- Subtle warm borders and soft shadows

### Dark theme

- Deep green-charcoal background `#151917`
- Slightly lifted surfaces `#1C221F`
- Warm off-white text `#F1F1EA`
- Mint-teal accent `#72D2BF` with dark text for contrast
- Intentionally designed borders and surfaces, not an inverted light theme

### Typography

- **Display:** a local serif stack (Iowan Old Style, Palatino, Cambria, Georgia)
- **Body:** a local system sans stack
- **Metadata:** a local monospace stack

No web fonts are downloaded at runtime. The site works offline and has no third-party font requests.

### Theme behavior

- Light is the default for first-time visitors.
- The saved preference is stored in `localStorage` under `rf-portfolio-theme`.
- A small inline script in `<head>` applies the saved theme before the stylesheet loads, preventing a flash of the wrong theme.
- The accessible switch in the header uses `role="switch"` and reflects the current state with the sun/moon control.
- Theme colors transition briefly when switched and are disabled when `prefers-reduced-motion` is enabled.

## Replacing project image placeholders

The six project cards use intentionally neutral CSS placeholders. See [`assets/images/projects/README.md`](assets/images/projects/README.md) for the exact steps and suggested file names.

Short version:

1. Add a screenshot to `assets/images/projects/` (WebP preferred, 16:10 ratio).
2. In `index.html`, replace the matching `.project-placeholder` block with:

```html
<img
  class="project__image"
  src="./assets/images/projects/healthcare-management.webp"
  alt="Healthcare Management Systems interface preview"
  width="1600"
  height="1000"
  loading="lazy"
>
```

3. Keep the descriptive `alt` text.

## Deploying to GitHub Pages

1. Push the site to the `main` branch of `rfathy/portfolio`.
2. Open **GitHub → Repository Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**.
5. Save. GitHub Pages will publish at **https://rfathy.github.io/portfolio/**.

No GitHub Actions workflow, `package.json`, build directory, or base-path configuration is needed.

## Accessibility and usability notes

- Semantic landmarks and heading hierarchy
- Skip-to-content link
- Visible keyboard focus states
- Accessible mobile navigation with `aria-expanded`, Escape to close, and inert background content
- Accessible theme switch with a live status announcement
- External links open in a new tab with `rel="noopener noreferrer"`
- `prefers-reduced-motion` support
- Responsive from small phones to wide desktops
- No hover-only interactions; project details use native `<details>` elements and work without JavaScript

## Source-code privacy

The repository is currently **public**, and a published static site necessarily exposes its HTML, CSS, JavaScript, and assets to visitors.

- Do not add credentials, API keys, private documents, or proprietary project source code to this repository.
- The referenced client projects belong to their respective owners; only descriptions and public live links are included here.
- GitHub Pages can publish from a private repository only on plans that support it (GitHub Pro, Team, or Enterprise, depending on the account and organization settings). On the Free plan, Pages is available for public repositories.
- Do not change repository visibility without approval.

## Content source

Professional content is based on the supplied CV and the project information provided for the portfolio. No performance metrics, client logos, testimonials, or achievements have been invented.

The CV in `documents/` is an unmodified copy of the supplied document.

## Copyright

© 2026 Randa Fathy. All rights reserved.
