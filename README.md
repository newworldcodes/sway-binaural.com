# sway-binaural.com

The website for Sway, the bilateral light, sound and breath app by New World
Code Ltd, and the domain for its universal links.

Same stack as newworld.codes and melodist.studio: Next.js static export with
Tailwind 4, served from Cloudflare Workers static assets.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm run deploy   # build and wrangler deploy
```

All the app's details and copy are in `app/sway.ts`. The same copy is on
newworld.codes/sway, so change both together. Privacy, terms and support stay
on newworld.codes, so there is one copy of each.

## Shared recipes and universal links

`https://sway-binaural.com/r#<recipe>` opens the app. Without the app it shows
`app/r/page.tsx`, with "Open in Sway" (`swaybinaural://r#<recipe>`) and a store
link. Only `/r` opens the app; every other page is an ordinary web page.

The recipe is opaque to this site. It stays after the `#`, so browsers never
send it to the server. Never parse it, log it, send it anywhere or put it in a
query string. The site has no analytics, cookies or third-party scripts.

| Platform | File in `public/.well-known` | Identifies |
|---|---|---|
| iOS | `apple-app-site-association` | `73Q3CC2U79.codes.newworld.sway` |
| Android | `assetlinks.json` | `codes.newworld.sway` and its signing certificates |

`assetlinks.json` needs the SHA-256 fingerprint of **both** Android
certificates: the upload key (there now), for builds installed directly, and
Google's app signing key, for installs from Google Play. The second is in Play
Console under App signing.

Both files must return 200 as `application/json`, with no redirect or bot
challenge. `www` redirects to the bare domain, never the other way round.

What the apps need is in `docs/handoff-universal-links.md`.
