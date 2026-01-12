# GitHub Workflow Optimization Plan

## Goal
Optimize and correct the GitHub Actions workflow (`.github/workflows/deploy.yml`) to match the project's current state and best practices.

## Proposed Changes

### 1. Migrate to `pnpm`
-   **Current**: Usage of `npm ci` and `cache: 'npm'`.
-   **Change**:
    -   Install `pnpm` via `pnpm/action-setup` or `corepack enable`.
    -   Use `pnpm install --frozen-lockfile`.
    -   Use `pnpm run build`.
    -   Update `setup-node` cache to `'pnpm'`.

### 2. Update Action Versions
-   Upgrade `actions/checkout` to `v4`.
-   Upgrade `actions/setup-node` to `v4`.
-   Upgrade `actions/configure-pages` to `v4`.
-   Upgrade `actions/upload-pages-artifact` to `v3`.
-   Upgrade `actions/deploy-pages` to `v4`.

### 3. Add Validation Steps
-   Add `pnpm run lint` before build (if lint script exists).
-   Add `pnpm run type-check` (tsc) if not included in build.

## Code Preview (`deploy.yml`)
```yaml
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build
        run: pnpm run build
```

## Verification
-   **Syntax Check**: Ensure YAML is valid.
-   **Local Run**: Run `pnpm run build` locally to ensure the command works.
-   **User Review**: Confirm the changes align with expectations.
