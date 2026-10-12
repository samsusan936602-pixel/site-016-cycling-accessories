# SITE-016 / Chainline Supply

Independent source backup of the cycling accessories project (2026-10-12).
Application directory: `nextjs/`. Source, catalog data, local images and handoff documents are included. Dependencies and Next.js build caches are regenerated.

## Restore and edit

```powershell
git clone https://github.com/samsusan936602-pixel/site-016-cycling-accessories.git
cd site-016-cycling-accessories/nextjs
npm ci
npm run build
npm run start
```

Default port: 3216. Read `nextjs/CODEX-HANDOFF.md` and `nextjs/AGENTS.md` before code changes.

GitHub changes are source changes; automatic deployment has not been configured. Rebuild and deploy through the actual hosting provider after review. The existing records do not identify a deployed server, login user, server source directory or site-specific SSH key. Do not infer these from unrelated SSH keys.

For server edits, first establish the actual source directory and process manager, preserve rollback, edit on a separate branch, validate/build, restart the relevant service, and sync the resulting source changes to GitHub to prevent divergence. Never edit `.next/` build output as source.

Authentication, checkout and order flows currently include mock/local behavior; see handoff for boundaries.

Private keys and environment secrets stay outside GitHub. Local cleanup follows a fresh GitHub clone and byte-for-byte SHA-256 verification of every backed-up project file.
