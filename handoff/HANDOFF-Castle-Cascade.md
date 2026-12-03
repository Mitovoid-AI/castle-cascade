# Castle Cascade: hand-off note

Written 2026-12-04, to pick this work up in another Claude account or session. The full chat is in
`Castle-Cascade-v1.1-Release-and-v1.2-Shop-Chat.zip` on the original machine (never in the repo); the
detailed version is `Castle-Cascade-Chat-Summary.md`.

To resume: in a clone of the repo run `git pull` (once pushed, this note is `handoff/HANDOFF-Castle-Cascade.md`),
start Claude Code there and say: "Read handoff/HANDOFF-Castle-Cascade.md and continue from Open tasks." Without
the repo copy, attach this file instead.

## What the project is

Castle Cascade is an original match-3 web game (plain JS in `js/`, no dependencies) wrapped as an Android app
with Capacitor, with AdMob ads and RevenueCat purchases ("Castle Cascade Pro" removes between-level ads). It is
on Google Play as `com.mitovoid.castlecascade` in **Closed testing** (track "Alpha"). This chat's goal: get
the app approved for production by shipping real improvements and getting testers to play.

- Repo: https://github.com/Mitovoid-AI/castle-cascade (public, branch `main`, last commit `6b19de1`)
- Local path on the original machine: `Z:\TO DO\codes\saas\game\castle cascade\castle-cascade`
- Live: [v1.1.1 release](https://github.com/Mitovoid-AI/castle-cascade/releases/tag/v1.1.1) (AAB + APK), in Play closed testing since 23 Nov
- Detailed reference: [MOBILE.md](https://github.com/Mitovoid-AI/castle-cascade/blob/main/MOBILE.md)

## What is done

- v1.1.0: daily gift on local time, no ad after a loss, pointing-hand hint on levels 1-2, tip card once,
  daily gift opens itself, ads from level 20 and 3 min apart.
- v1.1.1: portrait screen marked optional in the manifest (Play had blocked the release over it).
- 10101 (1.1.1) is live for closed testers on all device types, 178 countries.
- v1.2 coin shop (backgrounds, boards, piece skins, match effects; Sunset Sky default) is on branch
  [`feature/v1.2-shop`](https://github.com/Mitovoid-AI/castle-cascade/tree/feature/v1.2-shop), commit
  [`7b685a6`](https://github.com/Mitovoid-AI/castle-cascade/commit/7b685a6): tested in the browser, not on a
  phone, not merged, not released.

## Open tasks (none started)

1. **Merge `main` into `feature/v1.2-shop`:** the branch predates the portrait fix (`6513755`).
2. **v1.2 test APK:** open a PR (CI builds a test APK), user tries it on a phone, then tag `v1.2.0`. Offered, not answered.
3. **"Send feedback" row in Settings:** offered for v1.2, not answered. Do not build without a yes.
4. **Apply for production:** target was ~30 Nov to 2 Dec. Unknown whether testers were messaged or the user
   applied. Ask for the Play stats (active devices, Testing feedback), then draft the answers from real data.
5. **Pro products in Play + RevenueCat service account:** needed before public launch; not started.
6. **After approval:** production release with staged rollout; user sends it for review.

## How to release (summary)

1. On `main`: `git tag vX.Y.Z && git push origin vX.Y.Z` (versionCode = X*10000 + Y*100 + Z).
2. GitHub Actions builds, signs, creates the Release (AAB + APK), updates the website download and pushes a
   "Publish Android vX.Y.Z on the website" commit to `main`: pull before the next change.
3. User uploads the AAB: Play Console, Test and release, Closed testing, Alpha, Create new release, notes,
   Send for review.

## Things to know before touching anything

- Signing keystore lives outside the repo on the original machine and in GitHub secrets; never regenerate it.
- Local `node tools/build.js` writes `docs/play.html`, then stops at `esbuild` (not installed); CI does the full
  build. `docs/assets/art.js` is a plain copy of `js/art.js`.
- Nothing goes to Google (upload, apply, submit) without the user's fresh yes; the user clicks in Play Console.
- User's working rules: TODO list first, no feature without explicit approval, no file writes while
  discussing, edit don't rewrite, confirm before anything destructive, commit/push only when asked, clean up
  temp files.
