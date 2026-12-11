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
- `npm run build:seohost` exports the root site with trailing slashes. The SEOHOST workflow builds and checks this artifact on main. Each push to main queues a production release for review after both builds and the public preview succeed.

### SEOHOST setup

The GitHub environment `seohost` accepts main only and requires owner review. Set SSH_HOST, SSH_PORT and SSH_USER there, plus secrets SSH_KNOWN_HOSTS and SSH_PRIVATE_KEY. The deployment identity is separate from the local comparison key.

Install `scripts/eko_release.py` as `~/.ssh/eko_release.py` through DirectAdmin, outside the web root. Updating the repository does not replace the installed handler. Prefix its dedicated public key in authorized_keys with `restrict,command="/usr/bin/python3 -I ~/.ssh/eko_release.py"`. Never register the key without these restrictions.

Open the latest SEOHOST run on main. Check its commit, public Pages preview and release summary. Approving the seohost environment on a push publishes that run’s verified static archive immediately. Reject it to leave production unchanged. Older commits are refused at transfer time. Approve only the latest run. Artifacts expire after seven days. Manual runs still offer compare (default) or publish. Both require review. The preview has its own paths and links to the live contact form.

Production verification compares the deployed files with the archive and checks the public contact and privacy pages. Only static files under ~/domains/ekocentral.pl/public_html are eligible. No deletions. The existing PHP mail handler stays on the server.

Before writing, the handler copies changed existing files to ~/eko-backups/TIMESTAMP and lists affected paths in changes.log. To roll back, restore the backed-up paths through DirectAdmin and review newly created paths without backup copies. Each file is replaced individually. A failed transfer or health check does not automatically roll back the entire release. Check disk space and retain an independent hosting backup.

### Local read-only comparison

With Node 22.14+ and the local audit key configured, run
`SEOHOST_SSH_TARGET=user@host node scripts/compare-seohost.mjs out`.
The key in ~/.ssh/ekocentral_seohost is restricted server-side to checksums of regular files in the ekocentral.pl document root. The host key must already be pinned in ~/.ssh/ekocentral_hosts. This identity cannot run rsync or publish. The comparison skips local Finder files and Archiwum.zip and reports server-side __MACOSX metadata separately. Compare against a saved release for byte equality. Fresh builds may regenerate chunks and build IDs.
