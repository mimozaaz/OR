# OR · Origin Realm

An RO-style offline web game. It runs entirely from `index.html` (PWA) and is played on iPhone.

## Source structure

Do **not** edit `index.html` directly. It is a build output.

```
src/
  shell.html        HTML skeleton (contains /*{{STYLE}}*/ and //{{GAME}})
  style.css         all CSS
  game/NN-name.js   game script, split by section; joined in file-name order
build.py            joins src/ → index.html
sw.js               service worker (bump C='or-vNN' on every release)
tests/suite.py      Playwright regression suite
```

The game script is a single `{ ... }` block once joined, so `function` declarations hoist across every file.
That is why the files are concatenated instead of split into multiple `<script>` tags.

## Hooks (middleware)

To add behaviour to a core function, do not reassign the function. Register a layer:

```js
mw('act', function(next, a, v){
  if(a==='myAction'){ /* ... */ return }
  return next(a, v)
})
```

Functions that support hooks: `act, kill, die, updBots, enterMap, hurt, newMob, calc, mobHit, eqInfo, pkSpawn, wevStart, wevEnd, drawFun, csStart, csEnd, csTick, csDaily, dgSpawnRoom, dgTick`
(the base implementations are named `*_core`). The most recently registered layer runs first.
The dispatchers live in `00-prelude.js`.

Files 52–58 run inside one IIFE, so their `const`s cannot be seen from other files.
If another file needs one, export it through the global `NXB` object (e.g. `NXB.BSK`, `NXB.LINE`).

## Build / test / release

```sh
python3 build.py                                   # rebuild index.html
python3 tests/suite.py index.html out.json shots   # run every case (ONLY=A1,E8 to pick cases)
```

- The suite uses `window.__T` (test bridge) and `window.render_game_to_text`.
- `tests/realsave.json` (a real save) is git-ignored. Never commit it.
- Release: bump the version in `sw.js`, build, commit, then `git push origin main` (GitHub Pages; iOS cache takes about 10 minutes).
