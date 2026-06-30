# Wallet Zero-Click Test Pages

Static test pages for custom scheme navigation behavior in a dApp WebView.

## Vercel deployment

Deploy this directory as a Vercel project. The static pages are served directly, and `api/redirect-302.js` provides the real HTTP 302 scenario at:

```text
/api/redirect-302?target=metamask%3A%2F%2Fdapp%2Fhttps%3A%2F%2Fapp.uniswap.org
```

No separate server process is needed on Vercel.

## Local testing

```bash
node server.mjs
```

Then open:

```text
http://localhost:8787
```

The local server also supports `/api/redirect-302` so the deployed and local URLs behave the same way.
