# Deployment

This project is a Next.js static export. Running the build command creates a deployable `out/` folder.

## Build locally

```bash
npm install
npm run build
```

The static site is generated in:

```text
out/
```

## Option 1: Vercel

1. Push this project to GitHub.
2. In Vercel, choose New Project.
3. Import the GitHub repository.
4. Use these settings:
   - Framework preset: Next.js
   - Build command: `npm run build`
   - Output directory: `out`
5. Deploy.

## Option 2: Netlify or static hosting

1. Run `npm run build`.
2. Deploy the `out/` folder.
3. Use these settings if asked:
   - Build command: `npm run build`
   - Publish directory: `out`

## Notes

- `node_modules/`, `.next/`, and `out/` are ignored by git.
- Static export is enabled in `next.config.js` with `output: 'export'`.
- Images are configured as unoptimized so they work with static hosting.
