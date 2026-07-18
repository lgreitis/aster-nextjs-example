# Aster Next.js Example

A tiny public Next.js 16 App Router application for testing Aster Deploy.

```sh
pnpm install
pnpm build
pnpm start
```

Deploy it to a running local Aster environment:

```sh
pnpm --filter @aster/ctl asterctl deploy create \
  --repo https://github.com/lgreitis/aster-nextjs-example \
  --port 30080
```
