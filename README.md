# skier.sh

Personal landing page and public project index for **skier**, deployed as a static site on Cloudflare Workers Static Assets.

## Stack

- **Vite + TypeScript + vanilla CSS** - zero runtime UI framework overhead, no CDN CSS compilers, and self-contained inline SVG icons.
- **Cloudflare Workers Static Assets** - configured via `cloudflare.config.ts` and deployed with the Cloudflare CLI (`cf`).

## Development

Requires Node.js 22.18 or later.

```sh
npm install
npm run dev
```

## Build & Deploy

```sh
# Type-check and produce Cloudflare Build Output
npm run build

# Validate the Cloudflare deploy payload without uploading
npm run deploy:dry-run

# Deploy live to Cloudflare Workers (skier.sh)
npm run deploy
```

## Editing Content

Site copy, status spotlight, featured projects, tool index, and footer links live in [`src/data/site.ts`](src/data/site.ts).

## License

MIT - see [LICENSE](LICENSE).
