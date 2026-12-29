# Selvakumar Prakasavel — 3D Glass Portfolio Website

A frosted-glass portfolio website crafted to match your reference design, complete with interactive **Three.js WebGL 3D liquid-glass animations**, 3D perspective card tilt effects, custom-generated visuals, and a turnkey local setup.

## Features & Sections
- **Sticky Frosted Glass Navbar**: Brand mark, smooth scroll-spy active pill links, `Let's Talk` CTA, and responsive mobile drawer.
- **Hero Section**: Studio portrait with organic diagonal glass cutout & animated wireframe contour, live **3D sparkle glass orb** (`#hero-orb-canvas`), floating `5+ Years of Experience` badge, animated `Design Impact +120%` sparkline chart, `View My Work` & working `Download CV` button, and trusted brand logos.
- **About Me**: Animated counters (`5+`, `30+`, `15+`), bio, and interactive `More About Me` modal with career timeline & awards.
- **Services I Offer**: 4 frosted 3D-tilt cards (`Product Design`, `UI/UX Design`, `Design Systems`, `User Research`) opening detailed deliverable modals.
- **Technologies I Use**: 8 glass icon tiles (`Figma`, `Sketch`, `Adobe XD`, `Photoshop`, `Illustrator`, `Webflow`, `Framer`, `Notion`).
- **Selected Work**: 3 featured case studies (`Fraud & AML Telemetry Suite`, `Multi-Cloud Workflow Engine`, `Business Web & Cloud Hosting`) with vector UI mockups and case-study modals.
- **Design Process I Follow**: 5 connected glass step cards (`01 Discover` → `05 Test & Iterate`).
- **Testimonials Carousel**: Interactive `<` / `>` glass pagination across 5 client testimonials with avatars.
- **Contact Section**: Working validated contact form with toast confirmation, contact info links, and a **draggable interactive Three.js 3D iridescent glass sculpture** (`#contact-3d-canvas`).
- **Ambient 3D WebGL Layer**: Full-viewport Three.js scene with flowing iridescent glass ribbons, floating translucent orbs, twinkling lavender particles, scroll choreography, and pointer parallax.

## Quick Start (Full Setup)

### Option 1: One-Click Launcher (Windows)
Double-click `start.bat` inside the project folder. It launches the local HTTP server and opens `http://127.0.0.1:8000` in your browser.

### Option 2: Terminal (Python 3 — already installed)
```powershell
cd "C:\Users\Selvakumar P\.gemini\antigravity\scratch\selvakumar.dev"
python server.py
```

### Option 3: VS Code Live Server
Open the folder in VS Code and click **Go Live** on `index.html`.

> **Note:** Serving over HTTP (via `start.bat`, `python server.py`, or Live Server) is required so browser ES Modules and Three.js load properly.

## Project Structure
```text
selvakumar.dev/
├── index.html          # Complete page markup & Three.js importmap
├── css/
│   └── styles.css      # Glassmorphism design system, 3D tilt, responsive layout
├── js/
│   ├── data.js         # Portfolio content (services, tools, projects, process, testimonials)
│   ├── three-scene.js  # Three.js WebGL scenes (ambient, hero orb, contact sculpture)
│   └── app.js          # UI rendering, modals, carousel, CV download, form, scroll spy
├── assets/
│   └── images/         # Custom generated portrait, UI mockups, and client avatars
├── server.py           # Local Python HTTP server
├── start.bat           # One-click Windows launcher
└── package.json        # Project scripts metadata
```

## Copyright
© 2026 **Selvakumar Prakasavel**. All rights reserved. Developed by Selvakumar Prakasavel (`contact@selvakumar.dev`).
