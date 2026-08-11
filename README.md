# `next dev` crash: RangeError: Map maximum size exceeded (AsyncHook.init)

Minimal reproduction for a promise-tracking leak in the Next.js dev runtime
(`app-page-turbo.runtime.dev.js`). The dev server's `AsyncHook` bookkeeping
`Map` never prunes entries, so it grows with every promise created during
rendering until it hits V8's Map capacity (~2^24 entries), then `Map.set`
throws and `next dev` exits.

In a real app this takes minutes to hours of normal dev activity. This repro
compresses it: `/burn` is a server component that awaits 1,000,000 promises
per request, so the cap is reached after a handful of requests.

## Reproduce

```bash
npm install
npm run dev
```

In a second terminal, request `/burn` until the server crashes (8 requests on
my machine, ~2 minutes):

```bash
for i in $(seq 1 20); do curl -s -o /dev/null -w "req $i: %{http_code}\n" http://localhost:3000/burn || break; done
```

The dev server dies with:

```
RangeError: Map maximum size exceeded
    at Map.set (<anonymous>)
    at AsyncHook.init (…/node_modules/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js:88:183321)
    at emitInitNative (node:internal/async_hooks:206:43)
    at emitInitScript (node:internal/async_hooks:513:3)
    at promiseInitHook (node:internal/async_hooks:332:3)
    at promiseInitHookWithDestroyTracking (node:internal/async_hooks:336:3)
    at Burn (…/.next/dev/server/chunks/ssr/[root-of-the-server]__….js)
```

## Environment

- Next.js 16.3.0 (Turbopack)
- Node v24.10.0
- macOS 26.5 (arm64)

Dev only — production builds do not run this hook.
