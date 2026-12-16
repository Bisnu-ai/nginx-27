# Nginx Practice Lab

A lightweight static website and interactive sandbox for practicing Nginx configuration (`nginx.conf`).

## Files
- `index.html` — Main dashboard with an interactive **Endpoint & Header Tester** and copyable Nginx snippets.
- `404.html` — Custom 404 page for testing `error_page 404 /404.html;`.
- `styles.css` & `app.js` — Styling and client-side request/header inspector.
- `nginx.conf` — Starter server block with `try_files`, `gzip`, redirects (`/old-page`), a mock `/api/health` JSON endpoint, asset caching, and custom 404 handling.

## Quick Start with Docker

Run Nginx serving this directory on `http://localhost:8080`:

```powershell
docker run --rm -p 8080:80 `
  -v "${PWD}:/usr/share/nginx/html:ro" `
  -v "${PWD}/nginx.conf:/etc/nginx/conf.d/default.conf:ro" `
  nginx:alpine
```

Then open [http://localhost:8080](http://localhost:8080) in your browser and test `/index.html`, `/api/health`, `/old-page`, and `/missing`.

# nginx-27
