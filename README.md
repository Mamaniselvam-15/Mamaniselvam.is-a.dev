# MAMANI SELVAM R · Developer Portfolio

**Full Stack Developer · B.Tech in Artificial Intelligence and Data Science · Class of 2027**

[View portfolio](https://mamaniselvam.is-a.dev/) · [Explore case studies](https://mamaniselvam.is-a.dev/#projects) · [LinkedIn](https://www.linkedin.com/in/mamani-selvam15) · [GitHub](https://github.com/Mamaniselvam-15)

I’m an undergraduate at Sri Sairam Engineering College in Chennai. I build web applications and analytics tools that help people verify products, compare player performance and track personal finances. I’m open to internships and graduate roles in software engineering and applied data science.

## Selected projects

| Project | What it does | Core technologies |
| --- | --- | --- |
| **[CryptographyScan](https://cryptographyscan-dev.vercel.app/)** | Generates a barcode when a product is registered. A scan checks the product against its registration record and shows the verification result. | JavaScript, Node.js, Express, Ethereum, Solidity |
| **T20 SquadIQ** | Automates player data collection and compares batting and bowling performance in interactive dashboards to help select a playing XI. | UiPath, Python, Pandas, Power BI |
| **FinTrack** | Records income and expenses, charts spending patterns and shows progress toward savings goals. | React, Chart.js, Node.js, Express, PostgreSQL |

The [project gallery](https://mamaniselvam.is-a.dev/#projects) includes a workflow diagram and a case study for each project. This repository contains the portfolio website itself.

## Experience and recognition

- **Full Stack Development Intern** · June–August 2026 — Built FinTrack, connecting a React dashboard to an Express API and PostgreSQL database.
- **UI/UX Design Intern** · June 2025 — Created wireframes and interactive prototypes and tested their usability.
- **Competitions** — First prize at Hack-A-Tank 2.0 and second prize at Tech Arena in 2025. Finalist at the Bonfiglioli Hackathon in 2024.

[View education and certifications](https://mamaniselvam.is-a.dev/#education) · [Get in touch](https://mamaniselvam.is-a.dev/#contact)

## How the portfolio works

The site uses **Next.js, React and TypeScript** with **Tailwind CSS** for styling and **GSAP** for animation. Next.js exports the site as static files. The contact form opens the visitor’s email app with a draft ready to send.

| Source | Purpose |
| --- | --- |
| [`portfolio/data/content.ts`](portfolio/data/content.ts) | Profile, project case studies, experience and credentials |
| [`portfolio/components/Projects.tsx`](portfolio/components/Projects.tsx) | Project gallery, workflow diagrams and case study interactions |
| [`portfolio/components/Closing.tsx`](portfolio/components/Closing.tsx) | Contact form and footer links |
| [`portfolio/next.config.mjs`](portfolio/next.config.mjs) | Static export and image settings |

## Run locally

With Node.js and npm installed, run these commands from a terminal.

```bash
git clone https://github.com/Mamaniselvam-15/Mamaniselvam.is-a.dev.git
cd Mamaniselvam.is-a.dev/portfolio
npm install
npm run dev
```

For local development, open the URL printed in the terminal. For the live portfolio, visit [mamaniselvam.is-a.dev](https://mamaniselvam.is-a.dev/).

### Build and preview

From the same `portfolio/` directory, stop the development server and run both commands in order.

```bash
npm run build
npm run preview
```

The build writes the static site to `portfolio/out/`. The preview command serves that directory locally. Rebuild after changing content or assets to see those changes in the preview.
