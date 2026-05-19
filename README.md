# Claude Practice Guide

Static Claude training guide with fictional practice files. No build step is required.

## Local Preview

Run a static file server from the repository root:

```bash
python3 -m http.server 4177
```

Then open `http://localhost:4177/index.html`.

## GitHub Pages Deploy

This is a static site, so no custom GitHub Actions workflow is needed.

1. Upload or push this folder's contents to a GitHub repository.
2. In GitHub, open `Settings` -> `Pages`.
3. Under `Build and deployment`, set `Source` to `Deploy from a branch`.
4. Set `Branch` to `main` and the folder to `/ (root)`, then save.
5. GitHub Pages will publish `index.html` and the supporting files directly from the repository root.

If GitHub shows an older failing `Deploy to GitHub Pages` workflow, push this updated copy or delete `.github/workflows/pages.yml` in GitHub. The expected successful check is GitHub's built-in `pages build and deployment`.
