# Bearilly Creators

An AI-powered creator workspace for drafting, refining, and organizing digital products. Built with React, TypeScript, and Vite on the frontend, paired with an `@appdeploy/sdk` backend handler for product outline generation.

## Project Structure

- `src/App.tsx` — Main workspace UI (Overview, AI Product Generator, Product Editor, Marketplace, QA Center, Security Baseline, and Document Upload)
- `src/index.css` — Typography and layout styles (`DM Sans` and `Playfair Display`)
- `src/main.tsx` — React entry point
- `backend/index.ts` — API handler exposing `POST /api/ai/product`
- `tests/tests.json` — Request/status test cases for the product generation endpoint
- Root config files — `index.html`, `package.json`, `postcss.config.js`, `tailwind.config.js`, `tsconfig.json`, `vite.config.ts`

## Local Development

```bash
npm install
npm run dev
