# Yousef Ammar — Portfolio

A static personal portfolio for **Yousef Ammar**, Full-Stack Developer (frontend-focused). It presents his experience, technical skills, selected SaaS and full-stack projects, engineering approach, and contact details.

The site is built with **HTML5, CSS3, and vanilla JavaScript only**. There is no framework, package manager, build step, backend, database, API call, or third-party runtime dependency.

## Structure

```text
portoflio-v2/
├── index.html
├── css/
│   ├── style.css          # Design tokens, base styles, components, layout
│   └── responsive.css     # Responsive breakpoints and mobile navigation
├── js/
│   ├── main.js            # Theme, navigation, scroll state, footer year
│   └── projects.js        # Keeps project detail panels to one open at a time
├── assets/
│   └── images/
│       └── projects/      # Add real project screenshots here
├── favicon.svg
├── favicon.ico
├── robots.txt
└── sitemap.xml
```

## Projects featured

| Project | Type | Live link |
| --- | --- | --- |
| FanCLB Platform (Genwin) | Multi-tenant fan engagement SaaS | https://wfa.fanclb.com/ · https://caliwar.fanclb.com/ |
| Multi-Branch Library Management System | Full-stack freelance system | — (client project) |
| Thanaweya Online | Student reservation platform | https://thanwayaonline.com/teachers |
| Shipping Company Platform | Multi-role logistics app | — |
| Social Media Platform | Real-time social app | — |
| E-commerce Store | Full-stack storefront | — |

## Before publishing

1. **Add your CV PDF** to `documents/` if you want a direct download — the current "Request CV" buttons send an email instead. Replace them in `index.html` once the file exists.
2. **Update URLs**: `canonical`, Open Graph, `robots.txt`, and `sitemap.xml` assume GitHub Pages at `https://ammarlee.github.io/portoflio-v2/`. Adjust if you use a custom domain.
3. **GitHub link**: the profile links point to `https://github.com/ammarlee` — confirm this is your handle.
4. **Screenshots**: add real project screenshots to `assets/images/projects/` and replace `.project-placeholder` blocks with `<img class="project__image">` (see `assets/images/projects/README.md`).
5. **og-cover.png**: recreate a social sharing image at `assets/images/og-cover.png` (1200×630).
