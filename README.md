# RadioHead documentation

**Read it at https://m9rld.github.io/yealink-t4x-radiohead-docs/**

The user guide for [RadioHead](https://github.com/yealink-t4x-linux/yealink-t4x-apps/tree/testing/apps/radiohead), the radio control head app for Yealink T4x phones running [yealink-t4x-linux](https://github.com/yealink-t4x-linux/yealink-t4x-linux). It is built with [MkDocs](https://www.mkdocs.org/) and [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/).

## Preview locally

```
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
mkdocs serve
```

## Publishing

`.github/workflows/docs.yml` builds the site with `mkdocs build --strict` on every push and pull request, and deploys it to GitHub Pages on a push to `main`. The repository's Pages source is set to **GitHub Actions**.

## Screenshots

The phone pictures in `docs/images` come from the firmware's simulator running RadioHead's tests, so every callsign, ID and server in them is test data. Keep it that way: never use pictures of a real phone's code plug.
