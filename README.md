# Emmanuel#804 Portfolio

A responsive portfolio website for Emmanuel Olusoga Akinola, featuring frontend development, UI/UX design, and graphic design work.

## Built with

- Next.js
- React
- TypeScript
- Tailwind CSS
- CSS Modules
- Font Awesome
- AOS

## Requirements

- Node.js compatible with the Next.js version in `package.json`
- npm

## Run locally

From the project root, install dependencies and start the development server:

```cmd
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available commands

```cmd
npm run dev
npm run lint
npm run build
npm run start
```

- `npm run dev` starts the local development server.
- `npm run lint` checks the source files with ESLint.
- `npm run build` creates an optimized production build.
- `npm run start` serves the production build after `npm run build`.

## Project structure

- `src/app` contains the App Router pages and route metadata.
- `src/components` contains reusable page sections and interface components. Components are grouped into their own directories.
- `src/content/portfolio.ts` contains the portfolio copy and data.
- `src/types` contains shared TypeScript types.
- `public` contains static assets such as the résumé and favicon.

## Content and assets

Update portfolio copy and section data in `src/content/portfolio.ts`. Shared data types are defined in `src/types/portfolio.ts`.

Place public assets in `public` and reference them from the site using root-relative paths, such as `/files/emmanuel-olusoga-akinola-resume.pdf`.
