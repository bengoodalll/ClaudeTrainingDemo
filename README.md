# Claude Practice Guide

Static Claude training guide with fictional practice files. No build step is required.

## Local Preview

Run a static file server from the repository root:

```bash
python3 -m http.server 4177
```

Then open `http://localhost:4177/index.html`.

## GitHub Pages Deploy

This repository includes `.github/workflows/pages.yml`, which deploys the static site to GitHub Pages on pushes to `main` or `master`.

1. Upload or push this folder's contents to a GitHub repository.
2. In GitHub, open `Settings` -> `Pages`.
3. Set `Source` to `GitHub Actions`.
4. Push to `main` or `master`, or run the workflow manually from the `Actions` tab.

The workflow publishes only the site files into a clean `_site` artifact: HTML, CSS, JavaScript, `.nojekyll`, and `test-documents/`.
