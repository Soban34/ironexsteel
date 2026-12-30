# IRONEX Steel & Infra LLP

Website for IRONEX Steel & Infra LLP, an industrial company working in scrap procurement, scaffolding systems, steel and material supply, structural fabrication and civil works.

Live site: [ironexsteel.com](https://ironexsteel.com)

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with React and TypeScript
- Tailwind CSS
- Framer Motion and GSAP for animation
- Vercel for hosting and analytics

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command         | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the development server    |
| `npm run build` | Create a production build       |
| `npm start`     | Serve the production build      |
| `npm run lint`  | Lint the project with Oxlint    |

## Project structure

- `src/app` – routes, metadata, sitemap and robots
- `src/views` – page content
- `src/components` – shared UI components
- `src/config` – contact details
- `public` – images and other static assets

## Deployment

Pushes to `main` are deployed to production on Vercel. Build settings are in `vercel.json`.
