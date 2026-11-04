# Ankit Patel — Developer Portfolio

A responsive, dark premium single-page portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Features
- Responsive layout for desktop, tablet, and mobile
- Dark navy theme with electric-blue accents
- Persistent light/dark theme switch and sticky section navigation
- Hero section, about, skills, experience, project cards, and contact
- Project case studies, development process, and collaboration highlights
- Custom CSS project visuals (no external image assets required)
- Subtle scroll reveal animations and reduced-motion support
- Accessible mobile navigation, email copy button, validated email-draft contact form
- Resume, GitHub, LinkedIn, Google Play, and Kunj Skin links
- SEO and social metadata, structured data, sitemap, robots.txt, and favicon

## Requirements
- Node.js 20 or newer recommended
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite, usually `http://localhost:5173`.

## Production build
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite** (Vercel usually detects this automatically).
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

No environment variables are required for this static portfolio.

## Deploy to Netlify
1. Import the repository in Netlify.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Deploy the site.

## Personalise content
Most profile details and project information are in `src/siteData.ts`:
- `profile`: name, email, phone, location, social links, resume
- `skills`: skill groups
- `projects`: project descriptions, tags, and outbound URLs
- `experiences`: experience timeline

Update the content there and commit the changes. For projects without a public URL, the card intentionally displays “Enterprise project · Details available on request.”
The contact form prepares a message in the visitor’s email app; it does not submit to a backend.

## Notes
- The Warehouse Management System is shown as an enterprise project because no public URL was provided.
- Experience timeline labels are intentionally broad; replace them with exact employer dates/roles if you want a detailed CV-style timeline.
- The resume link is the Google Drive URL supplied for this portfolio. Ensure the file's sharing settings allow intended visitors to view it.
