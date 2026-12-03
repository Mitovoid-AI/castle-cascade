# Castle Cascade: summary of the v1.1 release and v1.2 shop chat (2026-11-23 to 2026-12-04)

A compact replacement for the 15 MB chat export, to continue the work in another Claude account. Every code
reference that is on GitHub links to it. To resume: in a clone of the repo run `git pull` (once pushed, this
file is `handoff/Castle-Cascade-Chat-Summary.md`), start Claude Code there and say "Read
handoff/Castle-Cascade-Chat-Summary.md and continue from Open tasks". Without the repo copy, attach this file
instead.

- Repo: https://github.com/Mitovoid-AI/castle-cascade (public, branch `main`, 23 commits, head [`6b19de1`](https://github.com/Mitovoid-AI/castle-cascade/commit/6b19de1))
- Play package: `com.mitovoid.castlecascade`, Closed testing track "Alpha", live version 10101 (1.1.1)
- Latest release: [v1.1.1](https://github.com/Mitovoid-AI/castle-cascade/releases/tag/v1.1.1) (signed AAB + APK)
- Full reference: [README.md](https://github.com/Mitovoid-AI/castle-cascade/blob/main/README.md), [MOBILE.md](https://github.com/Mitovoid-AI/castle-cascade/blob/main/MOBILE.md)
- The chat before this one: `Castle-Cascade-Chat-Summary-2026-11-23.md` (local file, original machine)

## 1. The goal

The user finished Google Play's 12-testers-for-14-days closed test and asked whether to apply for production.
Only about 5 of 12 testers had opened the game (Play stats on 16 Nov: 8 device acquisitions, 5 first opens,
5 monthly active devices), and low tester engagement is the usual rejection reason. The advice: don't apply
yet; ship a real update that improves the first sessions, use it to get testers playing and sending feedback,
then apply with honest answers. Later in the chat the user also asked for a nicer background (the dark-blue
night sky "is not good") and a coin shop for looks.

Stack: plain HTML/JS game in `js/`, Capacitor 8 Android shell, AdMob, RevenueCat, GitHub Actions build and
release, website on Vercel/GitHub Pages from `docs/`.

## 2. Timeline (each commit links to its diff)

| Commit | What it did |
|---|---|
| [`9920f6d`](https://github.com/Mitovoid-AI/castle-cascade/commit/9920f6d) | **v1.1**: first-session fixes found by a code review (section 3) |
| [`b5f5b2f`](https://github.com/Mitovoid-AI/castle-cascade/commit/b5f5b2f) | CI bot: put the v1.1.0 APK on the website after tag `v1.1.0` |
| [`6513755`](https://github.com/Mitovoid-AI/castle-cascade/commit/6513755) | Mark `android.hardware.screen.portrait` optional: Play refused to send v1.1.0 for review because the portrait lock implied a required feature |
| [`6b19de1`](https://github.com/Mitovoid-AI/castle-cascade/commit/6b19de1) | CI bot: put the v1.1.1 APK on the website after tag `v1.1.1` |

Releases: [v1.1.0](https://github.com/Mitovoid-AI/castle-cascade/releases/tag/v1.1.0), [v1.1.1](https://github.com/Mitovoid-AI/castle-cascade/releases/tag/v1.1.1) (the one in Play). Earlier: [v1.0.2](https://github.com/Mitovoid-AI/castle-cascade/releases/tag/v1.0.2).

Older history (previous chats): [`f1a8813`](https://github.com/Mitovoid-AI/castle-cascade/commit/f1a8813) Pro, release signing, download page;
[`eed49c1`](https://github.com/Mitovoid-AI/castle-cascade/commit/eed49c1) build/sign/release on GitHub Actions;
[`002b770`](https://github.com/Mitovoid-AI/castle-cascade/commit/002b770) GameMonetize web build and Play AAB;
[`5aef5e1`](https://github.com/Mitovoid-AI/castle-cascade/commit/5aef5e1) RevenueCat Google Play key.

On branch [`feature/v1.2-shop`](https://github.com/Mitovoid-AI/castle-cascade/tree/feature/v1.2-shop), not merged:

| Commit | What it did |
|---|---|
| [`7b685a6`](https://github.com/Mitovoid-AI/castle-cascade/commit/7b685a6) | **v1.2**: coin shop for looks and the Sunset Sky default (section 5). Not tested on a phone, not released |

## 3. v1.1: first-session fixes (released, in closed testing)

A read-only review of the code (by a subagent, then checked by hand) found two bugs and some gaps. What changed:

- **Daily gift resets at local midnight**, not UTC: `today()` used `toISOString()`, so in India the gift
  reset at 05:30 and evening players could claim twice or lose the streak. Now a `dayKey()` helper uses local
  date parts, and "yesterday" uses `setDate(-1)`. [js/app.js](https://github.com/Mitovoid-AI/castle-cascade/blob/main/js/app.js)
  (search `dayKey`). Verified at 01:30 IST: new key is the 24th, old was the 23rd.
- **No between-level ad right after a loss**: `leaveLevel(levelN, next, won = true)`; the fail screen's
  retry/home/back pass `false`, so losses neither show an ad nor count toward "every 3 levels". Verified with a
  stubbed ad bridge: loss gives 0 `afterLevel` calls, win gives 1. [js/app.js](https://github.com/Mitovoid-AI/castle-cascade/blob/main/js/app.js) (search `leaveLevel`).
- **Pointing-hand hint on levels 1-2**: `showHint(m, hand)` and `drawHand()` draw a 👆 that slides between the
  two hinted pieces (or taps a booster). Level 3+ keeps the plain glow. [js/board.js](https://github.com/Mitovoid-AI/castle-cascade/blob/main/js/board.js) (search `drawHand`).
- **Tip card only on the first attempt** of a level (`S.attempt.n === 1`); the level-start card still shows it.
- **Daily gift opens by itself** (`offerDaily()`) after the intro and on app resume, only when unclaimed and
  only once the player has won a level (new players go straight to level 1).
- **Gentler ads**: `interstitial: { fromLevel: 20, everyLevels: 3, minSeconds: 180 }` (was 15 / 3 / 120) in
  [src/config.js](https://github.com/Mitovoid-AI/castle-cascade/blob/main/src/config.js); MOBILE.md updated.

**Level 2 was not changed.** The review claimed 13 moves on level 2 was a wall. Simulating 200 plays per level
with a random-move player (a stand-in for a confused beginner; the bot is [tools/bot.js](https://github.com/Mitovoid-AI/castle-cascade/blob/main/tools/bot.js),
moves come from [js/level-table.js](https://github.com/Mitovoid-AI/castle-cascade/blob/main/js/level-table.js)) gave:

| Level | Moves | Random-player win rate |
|---|---|---|
| 1 | 16 | 100% |
| 2 | 13 | 87% |
| 3 | 22 | 77% |
| 4 | 24 | 83% |
| 5 | 33 | 80% |

Level 3 is the hardest of the first five; nothing was changed. Note: in Node you must `require('js/level-table.js')`
before `js/levels.js`, or `getLevel()` falls back to estimated moves (level 2 shows 31 instead of 13).

## 4. Android and Google Play

- **Portrait fix** in [AndroidManifest.xml](https://github.com/Mitovoid-AI/castle-cascade/blob/main/android/app/src/main/AndroidManifest.xml):
  `<uses-feature android:name="android.hardware.screen.portrait" android:required="false" />`. The activity
  stays `screenOrientation="portrait"`. Verified by decoding the built APK's binary manifest. After it, the
  Play track header lists Phones, Tablets, Desktop, Google Play Games on PC and Android XR.
- **Closed testing status (user's screenshot, 23 Nov):** track "Alpha", Active, latest release 10101 (1.1.1),
  "Available to selected testers", released 23 Nov 22:38, 178 countries/regions.
- **Uploading a new version**: Play Console, Test and release, Testing, Closed testing, Alpha, Create new
  release (or edit a draft), upload the AAB from the GitHub Release, release notes, Next, Save, Send for
  review. Yellow warnings (such as a deobfuscation file) don't block; red errors do.
- **Feedback channels** (user asked): testers send private feedback from the game's Play Store page; read it
  in Monitor and improve, Ratings and reviews, **Testing feedback**. Set Testers tab, **"Feedback URL or email
  address"** (shown on the opt-in page) to the Google Group URL or `mitovoid.contact@gmail.com`. A Google Group
  thread and dated WhatsApp/email screenshots are backups. Sources: [Set up a test](https://support.google.com/googleplay/android-developer/answer/9845334?hl=en),
  [testing requirements for new personal accounts](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en).
- **Tester message given to the user** (to send with the opt-in link from the Testers tab): update, play at
  least 5 levels on more than one day, send private feedback with one thing liked and one disliked.
- **When to apply** (advice, Google publishes no number): after v1.1 (and ideally v1.2) reach testers, when
  most of the 12 have actually opened the game and several have sent feedback. Target given: about 30 Nov to
  2 Dec. Keep the closed test running during review. Answer the form with real facts: how testers were found,
  how many played, the feedback, the changes made (v1.1 fixes, v1.1.1, v1.2 shop).

## 5. v1.2: coin shop and new looks (on a branch, not merged or released)

Branch [`feature/v1.2-shop`](https://github.com/Mitovoid-AI/castle-cascade/tree/feature/v1.2-shop), commit
[`7b685a6`](https://github.com/Mitovoid-AI/castle-cascade/commit/7b685a6). It is based on `b5f5b2f`, so it
lacks the portrait fix: [compare with main](https://github.com/Mitovoid-AI/castle-cascade/compare/main...feature/v1.2-shop).
Files: new [js/looks.js](https://github.com/Mitovoid-AI/castle-cascade/blob/feature/v1.2-shop/js/looks.js)
(the catalog and prices); changed [css/game.css](https://github.com/Mitovoid-AI/castle-cascade/blob/feature/v1.2-shop/css/game.css),
[index.html](https://github.com/Mitovoid-AI/castle-cascade/blob/feature/v1.2-shop/index.html),
[js/app.js](https://github.com/Mitovoid-AI/castle-cascade/blob/feature/v1.2-shop/js/app.js),
[js/art.js](https://github.com/Mitovoid-AI/castle-cascade/blob/feature/v1.2-shop/js/art.js),
[js/board.js](https://github.com/Mitovoid-AI/castle-cascade/blob/feature/v1.2-shop/js/board.js), `README.md`,
and the rebuilt `docs/play.html`, `docs/assets/art.js`. The user chose: ship v1.1 first and the shop as v1.2; all four look types; **looks only,
no power upgrades** (they would make the 1,500 tuned levels easier and cut booster sales); Sunset Sky as default.

- **Backgrounds are CSS variables** set on `<html>` by `CCLooks.applyBackground()`: `--sky` (the page
  background), `--night`, `--night-hi`, `--sky-glow`, `--glass`, `--intro-bg`, `--castle-a`, `--castle-b`,
  `--hill`. The intro castle SVG takes `--hill` and the gradient stops via CSS. A castle silhouette is an
  inline SVG data URI layer. Sunset was tuned so text stays readable: dusk purple at the top, the bright sun at
  the horizon behind the castle.
- **Board styles** are `{rim, frame, a, b}` colours used by `renderBackground()` in `js/board.js`
  (`view.setLooks(board, fx)`).
- **Piece skins** in `js/art.js`: `setSkin()`, `gem(c, size, skin)`, `gemURL()`. Candy and Crystal keep each
  colour's silhouette; Fruit draws strawberry, blueberry, apple, lemon, grapes, orange. Goal icons follow the
  skin (`iconURL` cache key includes the skin). The classic sprite keys stay `g0`..`g5`.
- **Match effects**: `MATCH_FX` in `js/board.js` (the burst when a piece pops; booster blasts unchanged), new
  particle shapes `petal` and `bubble`, shared `drawParticle()`, and `CCBoard.fxPreview()` for shop pictures.
- **Shop screen** `#shop` (tabs Backgrounds, Boards, Pieces, Effects) opens from a **Shop** row on the kingdom
  screen and **Settings, Customize looks** (not from the in-game pause menu). Buying takes two taps ("Tap to
  buy"), auto-equips, and says how many coins are missing when short. Android back from the shop goes home.
- **Save**: `S.looks = { own: {'type:id': 1}, on: {bg, board, skin, fx} }`; `normalize()` resets any
  unknown id or unowned paid item to the free default, so old and tampered saves load.

| Type | Items (coins) |
|---|---|
| Backgrounds | Sunset Sky 0 (default), Starry Night 0 (the old blue), Enchanted Garden 1,500, Castle Hall 2,500, Royal Velvet 3,500 |
| Boards | Classic 0, Oak 1,500, Ice 2,000, Marble 3,000, Royal Velvet 4,000 |
| Pieces | Gems 0, Candy 3,000, Crystal 4,000, Fruit 6,000 |
| Effects | Gem Chips 0, Sparkles 800, Bubbles 1,200, Petals 1,500, Embers 2,000 |

A normal win pays about 70-100 coins (`LEVEL_COINS = [30, 75, 150]` plus 5 per leftover move); new players
start with 1,000. Prices are the assistant's picks, easy to change in `js/looks.js`.

**Tested:** smoke test (400 random plays, 0 errors); headless-Chrome phone screenshots of every background,
board and skin in real levels and of all shop tabs; functional checks in the browser: buy deducts exactly,
short of coins charges nothing, purchases persist across reload, an old save migrates, a tampered save falls
back, Customize opens the shop, a real match makes the equipped effect's particles, no horizontal overflow at
360 px. **Not tested:** a real Android phone, the back button on device, the full build (needs `esbuild`).
Known: Crystal pieces on the Ice board are the faintest combination; the Android splash and Capacitor
`backgroundColor` are still dark blue (`#12153f`).

## 6. Decisions the user made

- Ship v1.1 now and the shop later as v1.2, because testers needed an update right away.
- Shop sells looks only (backgrounds, boards, pieces, effects), no powers, for now.
- Default background: Sunset castle sky; the old night sky stays free as "Starry Night".
- Local notifications (daily gift / lives reminders) left for after launch: a new plugin and the Android 13
  permission prompt right before review was judged too risky.
- Level 2 left at 13 moves after the simulation showed it was not a wall.

## 7. How to release

1. Work on a branch, then merge to `main`. Pushing to `main` or opening a PR builds a **test APK** (Google test
   ads, RevenueCat Test Store) under the run's Artifacts, unless only `docs/**`, `site/**` or root `*.md`
   changed. [.github/workflows/android.yml](https://github.com/Mitovoid-AI/castle-cascade/blob/main/.github/workflows/android.yml)
2. `git tag vX.Y.Z && git push origin vX.Y.Z` on `main`: signed APK + AAB, GitHub Release, website download
   updated, and a bot commit "Publish Android vX.Y.Z on the website" pushed to `main` (pull afterwards).
   versionCode = X*10000 + Y*100 + Z ([android/app/build.gradle](https://github.com/Mitovoid-AI/castle-cascade/blob/main/android/app/build.gradle)).
   Tags must always go up. The workflow's "website" job shows "skipped" on tag builds; that is normal (it is
   for releases made by hand).
3. The user uploads the AAB in Play Console (section 4) and sends it for review.

Local build: `node tools/build.js` ([tools/build.js](https://github.com/Mitovoid-AI/castle-cascade/blob/main/tools/build.js))
writes `docs/play.html` first, then fails at `require('esbuild')` without `npm ci`; copy `js/art.js` to
`docs/assets/art.js` by hand if needed. `node tools/smoke.js` is the quick crash test.

## 8. Open tasks (not started)

1. **Merge `main` into `feature/v1.2-shop`** to bring in the portrait fix and the website commits, rebuild
   `docs/play.html`, re-run the smoke test.
2. **v1.2 test APK:** open a PR so CI builds a test APK; the user tries the shop on a phone (look at the back
   button, the sunset on a real screen, Crystal on Ice). Then tag `v1.2.0`, upload the AAB, message testers
   again ("new shop and looks"). Offered twice, not answered.
3. **Optional "Send feedback" row in Settings** (mailto `mitovoid.contact@gmail.com` with the game version):
   offered for v1.2, not answered. Needs an explicit yes.
4. **Apply for production:** status unknown at hand-off (planned ~30 Nov to 2 Dec). Ask the user whether they
   messaged testers and applied; get active devices from Play statistics and the Testing feedback; then draft
   the four groups of answers from real data. Never invent tester numbers or feedback.
5. **Pro purchases for launch:** create `lifetime`, `yearly`, `monthly` in Play, connect Play to RevenueCat
   with a service-account JSON, attach to entitlement `castle_cascade_pro`, default offering (MOBILE.md
   section 2). Until then the Pro buttons stay hidden; nothing breaks.
6. **After approval:** production release with a staged rollout; the user sends it for review.
7. **Ideas, not offered as tasks:** local notifications after launch; splash screen colours to match the
   sunset; level 3 difficulty (77% for a random player).

## 9. Warnings and working rules

- **Two branches in play:** `main` is what's released (v1.1.1); `feature/v1.2-shop` holds the shop. Merge
  `main` into it before tagging v1.2.0, or the portrait fix is lost and Play will block the upload again.
- **Signing key:** one keystore signs the website APK, the GitHub Release and the Play upload; it lives
  outside the repo on the original machine and in GitHub secrets. Never regenerate it, or installs can't update.
- **Public repo:** anything committed (including these notes) is public.
- **Browser testing in the Claude desktop app:** when the browser pane is hidden, animations freeze and
  screenshots crop. What worked: headless Chrome with a 600 px window, a temporary harness page in `docs/`
  that loads `play.html` in a 390 x 844 iframe and seeds the save, and a local `python -m http.server`
  (deleted afterwards). `file://` and `data:` pages disable localStorage.
- **Google actions:** uploading, applying for production and sending for review need the user's explicit yes
  each time; the user clicks in Play Console.
- **User's rules:** TODO list first and frozen; no feature without explicit approval (propose, wait for yes);
  no file writes while discussing; edit, don't rewrite; confirm before destructive actions; commit/push only
  when asked; delete temp files afterwards; no fluff, brutal honesty.
