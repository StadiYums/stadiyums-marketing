---
name: atomic-karma-commits
description: Breaks code modifications into small, self-contained, easily reversible atomic commits using Karma / Angular commit message conventions (type(scope): description).
version: 1.0.0
user-invocable: true
---

# Atomic Karma Commits

This skill provides guidelines and procedures for structuring Git commits into clean, atomic units formatted according to the **Karma / Angular Git Commit Convention**.

## Core Principles

1. **Atomicity**: Each commit contains exactly one logical change. Never bundle unrelated changes (e.g., refactoring + new feature + config changes) into a single commit.
2. **Reversibility**: Every commit can be cleanly reverted with `git revert <commit-hash>` without breaking surrounding functionality.
3. **Buildability / Green-Tree Rule**: The repository must pass builds and tests at every single commit in history.
4. **Clarity**: Commit messages clearly communicate *what* changed and *why* in the imperative present tense.

---

## Commit Message Format

```text
<type>(<scope>): <short summary in present imperative>

[optional body explaining context or motivation]

[optional footer with issue references or breaking changes]
```

### Allowed Types

- `feat`: A new feature, component, or user-facing capability.
- `fix`: A bug fix or defect correction.
- `style`: Formatting, CSS/styling adjustments, typography, layout visual polish (no logic change).
- `refactor`: Code restructuring without changing external behavior or UI functionality.
- `docs`: Documentation updates, copy edits, comments, README changes.
- `perf`: A code change that improves performance.
- `chore`: Tooling, build configuration, dependencies, workflow scripts, skill additions.
- `test`: Adding or modifying automated tests.

### Examples

- `feat(nav): add accessible mobile hamburger menu and drawer`
- `fix(map): correct ballpark field orientation and eliminate overlay clipping`
- `style(brand): integrate official logo in header and footer`
- `docs(copy): update site content to ASD-STE100 technical english`
- `chore(deps): configure next.js static export and eslint ignores`

---

## Commit Workflow

1. **Analyze Working Tree**: Run `git status` and `git diff` to identify all modified and untracked files.
2. **Group into Logical Chunks**:
   - Infrastructure & Configuration (build scripts, configs, dependencies)
   - Brand Assets & Design System (tokens, fonts, logos)
   - Core Features & Components (individual components or closely related pairs)
   - Copy & Documentation (ASD-STE100 text, README, guides)
3. **Stage & Verify Incrementally**:
   - `git add <specific-files>`
   - Verify build: `npm run build && npm run lint` (or project equivalent)
   - Commit: `git commit -m "<type>(<scope>): <description>"`
4. **Confirm Clean State**: Ensure working directory is clean and commit history is linear and descriptive (`git log --oneline -n <N>`).
