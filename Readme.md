# Fibrelastic Composites Website

Official website of **Fibrelastic Composites** (Sharma Enterprises), a Gurugram-based FRP manufacturer since 1985. The site presents the company's products, cleanroom solutions, capabilities, clients and contact details.

**Live site:** [https://fibrelastic.in](https://fibrelastic.in)

---

## Overview

A fast, fully responsive, single-page website built with plain HTML, CSS and JavaScript. No frameworks or build tools are needed. It is hosted on GitHub Pages with a custom domain.

## Features

- Hero image slideshow with dot navigation
- About section with image slider, highlight cards and blueprint-style background
- Director's message section
- Product slider with looping navigation, swipe support and keyboard arrows
- Clients and industries sections with logo cards
- Capabilities: scroll-triggered process timeline, manufacturing technologies, design tools and quality assurance partners
- SEO-friendly FAQ section using native `<details>` accordion
- Contact section with WhatsApp, phone and email links
- Mobile menu, back-to-top button and auto-updating footer year
- Fully responsive (desktop, tablet, mobile)

## Tech Stack

- HTML5
- CSS3 (custom properties, Grid, Flexbox)
- JavaScript (vanilla, no dependencies)
- Font Awesome 6 and Google Fonts (Poppins)
- Git, GitHub and GitHub Pages

## Project Structure

```
FRPWebsite/
├── index.html
├── script.js
├── css/
│   ├── base.css          # variables, reset, typography, buttons
│   ├── components.css    # shared card, border-hover, blend, alerts
│   ├── sections.css      # header to footer section styles
│   └── responsive.css    # all media queries (1024px, 768px, 480px)
├── images/
├── CNAME                 # custom domain (do not delete)
├── site.webmanifest
├── sitemap.xml
├── robots.txt
└── README.md
```

## CSS Architecture

Stylesheets load in this order (the order matters):

1. `base.css`
2. `components.css`
3. `sections.css`
4. `responsive.css`

Reusable classes defined once in `components.css`:

| Class | Purpose |
|---|---|
| `.card-ui` | Gradient background with corner dots |
| `.icon-ring` | Circular icon with ring |
| `.draw-border` | Border that draws in on hover |
| `.section-blend` | Soft top and bottom section fade |

Each section uses its own prefix (for example `hs-` hero, `ab-` about cards, `cl-` clients, `fq-` FAQ, `ct-` contact) to avoid class clashes.

## Run Locally

```bash
git clone https://github.com/87vinay/FRPWebsite.git
cd FRPWebsite
```

Open `index.html` in a browser, or use the VS Code **Live Server** extension.

## Deployment

The site is deployed with **GitHub Pages** from the `main` branch.

```bash
git add .
git commit -m "Describe your change"
git push
```

## SEO

- Optimised title, meta description and canonical URL
- Open Graph and Twitter cards with a share image
- JSON-LD structured data (LocalBusiness and FAQPage)
- `sitemap.xml`, `robots.txt` and `site.webmanifest`

## License

&copy; Fibrelastic Composites. All rights reserved. The code, images and content may not be copied or reused without permission.


