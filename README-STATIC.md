# Haider Portfolio — HTML/CSS/JavaScript version

This is the frontend-only conversion of the supplied portfolio project.

## Run locally

Use VS Code Live Server and open `index.html` through Live Server. The project uses root-relative paths, so do not open the HTML file directly with `file://`.

## Deploy

Upload this folder to Netlify (or another static host). Publish directory is this folder. No Node.js backend, database, API server, or build command is required.

The canonical site URL is `https://haidershafiq.netlify.app/`. On Netlify, `_redirects` forces HTTP requests to HTTPS and serves `error.html` with a 404 status for unknown paths. Other static hosts need their own HTTPS redirect and custom 404-page configuration; VS Code Live Server does not read Netlify redirect rules. `robots.txt` points to `sitemap.xml`, which lists the canonical, indexable pages.

The root-level `googleca0913bad2a9b1c8.html` file verifies this site with Google Search Console. Deploy the site, then complete verification in Search Console and submit `https://haidershafiq.netlify.app/sitemap.xml`. Google decides when and whether pages are indexed; sitemap submission and indexing requests do not guarantee inclusion.

## Contact form

The contact questionnaire uses `mailto:`. When submitted, it opens the visitor's configured email application with the recipient, subject, and message prefilled. The visitor must press Send in their email app. A hidden honeypot and minimum completion-time check reduce automated attempts, but they are client-side checks only; this static site has no server-side form processing or rate limiting. Stronger server-side spam protection requires a form endpoint. The recipient address is preserved from the supplied project.

## Files

- `index.html`, `style.css`, `portfolio-main.js`: main portfolio page
- `web-developer/`, `app-developer/`, `ui-ux-designer/`, `devops-engineer/`, `graphic-designer/`, `photographer/`, `legal/`: existing static detail pages
- `fonts/`, images, videos, and other public assets: copied from the supplied frontend public folder

The original Next.js source and backend are not needed to run this version.
