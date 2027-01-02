# The Android app's signing key

A phone only installs an update if it is signed with the same key as the app it already has. Since 2.7.1 there is one key for every build.

- **Where it is**: the repo secret `ANDROID_SIGNING_KEY` (Settings > Secrets and variables > Actions). One line: `password:key file in base64`. Drex keeps a second copy, because GitHub never shows a secret again. NEVER put it in the repo, a cache, a log, a release or a build download: all of those are public
- **`signing-cert.txt`** is the key's public fingerprint. It is not secret, every copy of the app shows it. `nearby-app.yml` compares each build with it and publishes nothing if it differs
- **Secret missing or wrong**: a build on main stops and the app on the release stays as it was. On another branch a missing secret gives a throwaway key, good enough for testing
- **If the secret is lost**: put Drex's copy back in. Don't make a new key: then everybody has to remove the app first, which erases what is saved in it
- Apps up to 2.7 had other keys, which are gone. They have to be replaced once by hand
