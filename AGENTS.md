# Agent Instructions

## Build & Deploy

When the request includes pushing to main, perform these steps before pushing:

1. If there are code changes (not just docs/config), bump the patch version in `package.json` via `npm version patch --no-git-tag-version`
2. `npm pack` to build the tarball
2. Copy the new `.tgz` into `installation/`, replacing the old one
3. Update `installation/INSTALL.md` if the version number or install steps changed
4. Update `installation/rs-database-connections.template.json` to reflect the current config schema supported by the program — any new or changed settings should appear as samples with placeholder values; never include real passwords
5. Do not run `npm install -g <tgz>` on this workstation. Session start installs
   each pinned release into its own folder under `%LOCALAPPDATA%\rs-database-server`
   and points `%APPDATA%\npm\node_modules\@robsonsavage\database-server` at it. To
   run this checkout instead, run `npm link` here, then `npm run build` and restart
   Claude Code. The next pin move points the link back at the installed release.
   The tarball in `installation/` is for machines without the shared agent config.
6. Stage the installation folder changes along with the source changes
7. Then push
8. Move the pin, or no other machine updates. In a worktree of the shared
   `.agent-config` repo, run
   `pwsh -File tools/pin-tools.ps1 -Only rs-database-server -Branch main`, commit
   `tools/tool-manifest.json` and push it to `origin/main`. Each machine then builds
   the release in the background at its next Claude Code start and uses it from the
   start after that.
