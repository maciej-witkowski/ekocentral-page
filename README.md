# EkoCentral Professional Website

Welcome to the **EkoCentral** Next.js web application repository. This project powers the professional digital presence for EkoCentral, showcasing services, products, and important contact details with a modern and highly responsive design.

## Technical Overview

The application is built using a modern, performance-first tech stack:
- **[Next.js](https://nextjs.org)**: App Router (version 16.x) configured for Static Site Generation (SSG) via `output: 'export'`.
- **[React](https://react.dev)**: Version 19, taking advantage of the latest UI paradigms.
- **[Tailwind CSS v4](https://tailwindcss.com/)**: For rapid, utility-first UI development and responsive design.
- **[Framer Motion](https://www.framer.com/motion/)**: To deliver seamless layout transitions and fluid micro-interactions.
- **[Lucide React](https://lucide.dev/)**: For clean, modern SVG iconography.

## Documentation and Instructions

For a comprehensive breakdown of the application architecture, routing structure, configuration, and architectural choices, please read the project documentation:
- 📖 [**DOCUMENTATION.md**](./DOCUMENTATION.md)

If you are an AI assistant or an LLM (such as Cursor, Windsurf, Cline, Claude, or Antigravity) helping to maintain or build upon this project, please consult the explicit instructions provided in the corresponding agent files located in the root of this project:
- `.cursorrules`
- `.windsurfrules`
- `.clinerules`
- `.antigravityrules`
- `CLAUDE.md`

## Getting Started

To run the application locally:

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **View the site:**
   Open http://localhost:3000/.

## Deployment

Run `npm ci` with Node 22. Both builds replace `out/`. Copy any existing export elsewhere first.

- `npm run build:pages` exports the preview under `/ekocentral-page/`. GitHub Pages publishes this build on pushes to main. The preview links to the live contact form.
- `npm run build:seohost` exports the root site with trailing slashes. The SEOHOST workflow builds and checks this artifact on main. Only manual runs from main can connect to production.

### SEOHOST setup

Verify the SSH host key through the hosting provider. Check that the account supports SSH and rsync, confirm the domain directory in DirectAdmin, and compare the live send-email.php privately with public/send-email.php before the first release.

Configure the GitHub environment `seohost` with main as its only deployment branch. Set variables `SSH_HOST`, `SSH_PORT`, `SSH_USER`, `DOCUMENT_ROOT` (expected `/home/LOGIN/domains/ekocentral.pl/public_html`). Set secrets `SSH_KNOWN_HOSTS` (verified host entry including port) and `SSH_PRIVATE_KEY` (dedicated deployment identity). Keep the local SSH identity separate.

Run SEOHOST manually with `compare` and review the checksum differences. After verifying a full hosting backup, run `publish` on the same commit. The transfer skips hidden files and PHP and does not delete stale files. Review removed routes separately. Changed files are backed up under ~/eko-backups/RUN_ID-ATTEMPT. To roll back, restore those files to the domain root and review new files against the transfer log. Verify the contact and privacy pages after recovery.

### Local read-only comparison

With Node 22.14+ and the local audit key configured, run
`SEOHOST_SSH_TARGET=user@host node scripts/compare-seohost.mjs out`.
The key in ~/.ssh/ekocentral_seohost is restricted server-side to checksums of regular files in the ekocentral.pl document root. The host key must already be pinned in ~/.ssh/ekocentral_hosts. This identity cannot run rsync or publish. The comparison skips local Finder files and Archiwum.zip and reports server-side __MACOSX metadata separately. Compare against a saved release for byte equality. Fresh builds may regenerate chunks and build IDs.
