# Adding a mode

RadioHead is open source (AGPL-3.0-or-later). Its code is in the [yealink-t4x-apps](https://github.com/yealink-t4x-linux/yealink-t4x-apps) repository, in [`apps/radiohead`](https://github.com/yealink-t4x-linux/yealink-t4x-apps/tree/testing/apps/radiohead) on the `testing` branch.

## How a mode fits in

- **The protocol** is a C file of its own, beside `dmr.c`, `ysf.c`, `m17.c` and the rest, driven by the radio service (`svc.c`).
- **Its code plug section** is `modes.<mode>` with a schema of its own: add `schema/<mode>-1.json` and describe it in `schema/README.md`.
- **A test server** for it goes in `tools/` (as `ysfrefl.c` or `elnode.c`), and a **simulator test** in `tests/net/<mode>.script` that links, receives and transmits.
- **Keep it small.** The phone's flash is limited, and every RadioHead install carries every mode, so keep what you add to the app as small as you can. A large vocoder, or other large or optional functionality, belongs in a **separate module**: a package of its own that people install only if they want it, as [Codec2](m17.md) is ([MODULES.md](https://github.com/yealink-t4x-linux/yealink-t4x-apps/blob/testing/apps/radiohead/MODULES.md)).

## Raising a pull request

1. Fork [yealink-t4x-apps](https://github.com/yealink-t4x-linux/yealink-t4x-apps) and branch from `testing`.
2. Build and test with the SDK: `make check` in `apps/radiohead` runs the unit and simulator tests.
3. Raise the `version` in `apps/radiohead/manifest.json`, so phones on the Testing feed are offered the update.
4. Add simulator screenshots of the new screens, and a line for the mode in the app's README.
5. Open a pull request **into `testing`**, following the repository's [CONTRIBUTING.md](https://github.com/yealink-t4x-linux/yealink-t4x-apps/blob/main/CONTRIBUTING.md). CI builds the app and runs its tests on it.
6. If you can, try it on a phone, and say which model in the pull request.

If the mode needs something the firmware doesn't offer yet (a new permission or device), open an issue on [yealink-t4x-linux](https://github.com/yealink-t4x-linux/yealink-t4x-linux/issues) first. For anything else, open an [issue](https://github.com/yealink-t4x-linux/yealink-t4x-apps/issues) to discuss the mode before you start.

Once merged, the new version is published on the Testing feed, and later promoted to the stable feed.
