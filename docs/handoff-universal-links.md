# Handoff: universal links in the Sway apps

For whoever is working on `newworldcodes/sway-ios` and
`newworldcodes/sway-android`. Written 16 December 2026. The website side is
done in this repo, to the spec you sent. No app code has been changed.

## What the site does

- `/.well-known/apple-app-site-association` claims `/r` and `/r/*` for
  `73Q3CC2U79.codes.newworld.sway`.
- `/.well-known/assetlinks.json` names `codes.newworld.sway`. It holds only the
  **upload key's** fingerprint, `1A:30:42:8E:…:D4:98:AF`, read from
  `sway-phone-2.aab`. The Play app signing key's is still needed.
- `/r` shows "Open in Sway", which links to `swaybinaural://r` plus the fragment
  exactly as it arrived, and "Get Sway", which goes to the OneLink.
- `/r/anything` redirects to `/r` in a browser, and the fragment survives.
- With no fragment, the button opens plain `swaybinaural://r`.
- Short pages such as `/theta-6hz` aren't built. They need a list and copy.

## What the apps need

Checked against `origin/main` on both repos: neither has any link handling yet.

### iOS

- Associated Domains in `Config/Sway.entitlements` (the phone app, not the watch):

  ```xml
  <key>com.apple.developer.associated-domains</key>
  <array>
  	<string>applinks:sway-binaural.com</string>
  </array>
  ```

- The `swaybinaural` URL scheme, in `Config/Sway-Info.plist`.
- Handling for both forms. The recipe is the URL's fragment in each.
- A new build number in all four configurations. The repo is at 1.0.1 (3); the
  App Store had 1.0 on 16 December.

### Android

- On `MainActivity`, two separate filters:

  ```xml
  <intent-filter android:autoVerify="true">
      <action android:name="android.intent.action.VIEW" />
      <category android:name="android.intent.category.DEFAULT" />
      <category android:name="android.intent.category.BROWSABLE" />
      <data android:scheme="https" android:host="sway-binaural.com" />
      <data android:path="/r" />
      <data android:pathPrefix="/r/" />
  </intent-filter>
  <intent-filter>
      <action android:name="android.intent.action.VIEW" />
      <category android:name="android.intent.category.DEFAULT" />
      <category android:name="android.intent.category.BROWSABLE" />
      <data android:scheme="swaybinaural" android:host="r" />
  </intent-filter>
  ```

  Don't use `pathPrefix="/r"`: it also matches `/robots.txt` and any later page
  starting with r.
- `MainActivity` is `singleTop`, so handle the link in `onNewIntent` as well as
  `onCreate`.
- App link verification is done by the system, so the app still needs no
  `INTERNET` permission.
- New version codes in `app/` (now 2) and `wear/` (now 100002).

### Both

- Treat the recipe as untrusted input: anyone can write a link. Clamp every
  value to the app's limits, and never let a link turn on flicker or skip its
  safety notice.
- A link can arrive mid-session. Follow the fades-only rule in each `CLAUDE.md`,
  and don't cut off a running session.

## Checking it

Once the domain is live:

```sh
curl -i https://sway-binaural.com/.well-known/apple-app-site-association
curl -i https://sway-binaural.com/.well-known/assetlinks.json
adb shell pm verify-app-links --re-verify codes.newworld.sway
adb shell pm get-app-links codes.newworld.sway
```

Tap test links from Notes or Messages. Typing one into a browser's address bar
doesn't open the app. iOS fetches the association file through Apple's CDN when
the app is installed, so a change can take a while to reach phones.

## Still open

- The Play app signing key's fingerprint, from Play Console, App signing. Add it
  beside the upload key in `assetlinks.json`.
- The recipe format. Tell this repo only if the link's shape changes.
