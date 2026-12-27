# vipoliveira.xyz

Personal site of Vinicius Oliveira. Static HTML and CSS, built with Vite, no client framework.

| Path | Source |
|---|---|
| `/` | `index.html` (EN) |
| `/pt/` | `pt/index.html` (PT-BR) |
| any unknown path | `404.html` |

Styles live in `src/styles.css`. Content is written in both language files: change one, change the other.

```bash
npm ci
npm run dev
npm run build    # outputs to dist/
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.
