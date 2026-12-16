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

## Universal links

`https://sway-binaural.com/open` (and anything below it) opens the app. Without
the app it shows `app/open/page.tsx`, with the store badges. The rest of the
site always opens in the browser.

| Platform | File in `public/.well-known` | Identifies |
|---|---|---|
| iOS | `apple-app-site-association` | `73Q3CC2U79.codes.newworld.sway` |
| Android | `assetlinks.json` | `codes.newworld.sway` and its signing certificates |

`assetlinks.json` needs the SHA-256 fingerprint of **both** Android
certificates: the upload key (there now), for builds installed directly, and
Google's app signing key, for installs from Google Play. The second is in Play
Console under App signing.

The apps have to claim the domain too, each in a new release:

- iOS, in `Config/Sway.entitlements`:

  ```xml
  <key>com.apple.developer.associated-domains</key>
  <array>
  	<string>applinks:sway-binaural.com</string>
  </array>
  ```

- Android, inside `MainActivity` in `app/src/main/AndroidManifest.xml`:

  ```xml
  <intent-filter android:autoVerify="true">
      <action android:name="android.intent.action.VIEW" />
      <category android:name="android.intent.category.DEFAULT" />
      <category android:name="android.intent.category.BROWSABLE" />
      <data android:scheme="https" android:host="sway-binaural.com" />
      <data android:path="/open" />
      <data android:pathPrefix="/open/" />
  </intent-filter>
  ```

Both files must be served from the domain itself with no redirect, so don't
redirect the bare domain to `www`.
