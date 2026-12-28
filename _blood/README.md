Build from this directory with Blood 0.0.25, Clang with wasm32 support and wasm-ld on PATH:

```sh
blood build tree.trace --target wasm32 --emit cdylib --release -o ../assets/tree/tree.wasm
blood build plate.amplitude --target wasm32 --emit cdylib --release -o ../assets/js/plate.wasm
```

Jekyll serves the compiled module. From the repository root:

```sh
podman run --pull=never --rm --network none -v "$PWD:/src:ro" -w /src docker.io/library/node:22-bookworm-slim node _tests/tree.mjs
bundle exec jekyll build
```

The browser test `_tests/tree-browser.cjs` takes `_site` as its argument.
Run it only in a local Podman image with Playwright and Chromium available.

Only add reviewed public records to `_data/tree.json`. Verify the licence, public commit, contributor and date or the Zenodo record. Assign each ID one role in `assets/tree/tree.js`. The undated ArrowSpace overview precedes all dated milestones. Jekyll sorts them by evidence date. Branches indicate chronology only.
