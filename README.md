# Reclaim

Source for [reclaim.cv](https://reclaim.cv), the landing page for Reclaim on Android.

## Local preview

Run `python3 -m http.server 8000` from this folder and visit http://localhost:8000/. No build step is required. The basic Python server serves legal pages with their .html extensions.

## Hosting

Serve this folder at the domain root. Enable extensionless HTML routes such as /privacy and use 404.html for missing pages. The canonical URLs and sitemap point to https://reclaim.cv/.

LICENSE.md contains the license for the bundled Motion library.
