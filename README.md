# Mahmoud Mohamed | Developer Portfolio

A bilingual personal portfolio built with **Angular and TypeScript**, presenting my work as a **Software Engineer & Angular Frontend Developer**.

The portfolio focuses on selected projects, professional experience, technical capabilities, education, and verified client feedback through a clean, responsive, and RTL-ready interface.

<p align="center">
  <a href="https://mahmoud-mohamed-portfolio.vercel.app/">
    <strong>Live Portfolio</strong>
  </a>
  ·
  <a href="https://github.com/MahmoudMo99">
    GitHub
  </a>
  ·
  <a href="https://www.linkedin.com/in/mahmoud-mo-mahmoud">
    LinkedIn
  </a>
</p>

---

## Overview

The current portfolio follows a clean editorial direction focused on the work itself rather than excessive visual decoration.

It reflects the type of frontend engineering I focus on: **Angular applications, dashboards, API-driven products, Arabic RTL experiences, responsive interfaces, and maintainable application architecture**.

### Key Features

- English and Arabic localization
- Full RTL support
- Light and dark themes
- Persisted theme and language preferences
- Responsive desktop, tablet, and mobile layouts
- Selected real-world projects
- Professional and freelance experience
- Verified client reviews
- Downloadable CV
- Accessible navigation and reduced-motion support
- SEO and social sharing metadata
- Performance-conscious image and scroll handling

---

## Selected Projects

| Project                                  | Description                                                                                                                                           | Links                                                                                                              |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Air2App**                              | Gesture-powered creative studio using real-time hand tracking, pinch-based drawing, shape recognition, object manipulation, and physics interactions. | [GitHub](https://github.com/MahmoudMo99/air2app)                                                                   |
| **Qurb \| قُرب**                         | Arabic-first Islamic PWA with Quran reading, prayer times, azkar, hadith, Wird tracking, favorites, and offline support.                              | [Live](https://qurb-islamic.vercel.app/home) · [GitHub](https://github.com/MahmoudMo99/qurb)                       |
| **RetailOps Admin Dashboard**            | Angular operations dashboard with authentication, permission-based RBAC, analytics, localization, and responsive RTL support.                         | [Live](https://retail-ops-sigma.vercel.app/) · [GitHub](https://github.com/MahmoudMo99/retail-ops)                 |
| **Touché de Gateau**                     | Responsive Arabic RTL e-commerce frontend with product discovery, filtering, cart, checkout, and Signals-based state.                                 | [Live](https://touche-de-gateau-demo.vercel.app/) · [GitHub](https://github.com/MahmoudMo99/touche-de-gateau-demo) |
| **Nova AI Learning Assistant**           | Full-stack AI learning assistant with Gemini integration, streaming responses, multi-turn conversations, and Markdown rendering.                      | [GitHub](https://github.com/MahmoudMo99/nova-ai)                                                                   |
| **University Campus Housing Management** | Full-stack university housing system covering student workflows, room selection, availability, violations, reporting, and administration.             | [Live Demo](http://193.227.49.104/madina/login)                                                                    |

---

## Tech Stack

| Category                 | Technologies                                                                        |
| ------------------------ | ----------------------------------------------------------------------------------- |
| **Frontend**             | Angular 19, TypeScript, JavaScript, HTML5, CSS3, SCSS                               |
| **Angular**              | Standalone Components, Signals, RxJS, Reactive Forms, Routing, Guards, Interceptors |
| **Application Features** | PWA, Service Workers, Localization, RTL                                             |
| **UI & Interaction**     | HTML5 Canvas, MediaPipe, PrimeNG, Chart.js, Bootstrap Icons                         |
| **Backend**              | Node.js, Express.js, REST APIs                                                      |
| **Databases**            | MongoDB, Microsoft SQL Server                                                       |
| **Tools**                | Git, GitHub, Postman, Figma                                                         |
| **Deployment**           | Vercel                                                                              |

---

## Architecture & UX

The application uses **Angular standalone components** with `OnPush` change detection and Signals for local reactive state.

Language and theme management are separated into dedicated services, while the UI uses a shared CSS variable-based design system for colors, typography, spacing, surfaces, borders, and responsive layouts.

The portfolio also includes:

- Dedicated Arabic typography and RTL behavior
- Semantic navigation and ARIA labels
- Keyboard focus states
- Reduced-motion support
- Lazy loading for below-the-fold images
- High-priority loading for the Hero image
- Lightweight CSS-driven interactions
- `requestAnimationFrame`-throttled scroll handling

---

## Project Structure

The main page flow is:

```text
Header
Hero
Selected Work
Experience
About
Skills & Capabilities
Client Testimonials
Contact
Footer
```

Localization files are maintained in:

```text
public/i18n/en.json
public/i18n/ar.json
```

---

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/MahmoudMo99/portfolio.git
cd portfolio
```

### Install Dependencies

```bash
npm install
```

### Run Locally

```bash
npm start
```

The development server will be available at:

```text
http://localhost:4200
```

### Production Build

```bash
npm run build
```

The optimized build is generated inside:

```text
dist/mahmoud-portfolio
```

---

## Deployment

The portfolio is deployed on **Vercel**.

**Live Website:**  
https://mahmoud-mohamed-portfolio.vercel.app/

Production updates are deployed through the connected Git repository.

---

## Author

**Mahmoud Mohamed**  
Software Engineer & Angular Frontend Developer

Focused on Angular product engineering, responsive and RTL interfaces, dashboards, API-driven applications, and maintainable frontend architecture.

**Portfolio:** https://mahmoud-mohamed-portfolio.vercel.app/  
**GitHub:** https://github.com/MahmoudMo99  
**LinkedIn:** https://www.linkedin.com/in/mahmoud-mo-mahmoud

---

Built with **Angular, TypeScript, RxJS, SCSS, and ngx-translate**.
