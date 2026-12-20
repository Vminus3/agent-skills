# Agent instructions

- Keep each reusable skill in its own directory under `.agents/skills/`.
- Preserve skill names, metadata and referenced assets; keep the main SKILL.md concise and supporting references focused.
- Use progressive disclosure: load only relevant references.
- Keep changes scoped to the requested skill. Update README.md when adding, removing or materially changing a skill.
- Validate YAML frontmatter, referenced local files and changed documentation before completing work.
- Use meaningful, thematic commits. Run required checks after completing the changes.
- Create releases manually; do not automatically publish releases or propagate skill updates to consuming repositories.
- Maintain the npm package and synchronization CLI in TypeScript. Keep runtime dependencies empty and compiled output outside Git. Run `npm ci`, `npm run check`, `npm test` and verify the npm package contents after changes.
- Increment the package version for each releasable increment using SemVer. Pin consumer Git dependencies to an explicit commit or manually created release tag; never move existing tags. The package is installed only as a development dependency, and consumer updates require review.
