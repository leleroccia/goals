# Goals

A free web app to track habits, study sessions and deadlines. It works on iPhone and computers, even offline. No account needed, and your data stays on your device. Available in English and Italian.

**[Open Goals](https://leleroccia.github.io/goals/)**

## Install it on iPhone

1. Open the link in **Safari**.
2. Tap **Share**, then **Add to Home Screen**.
3. From then on, always open it from its icon: what you mark in Safari doesn't carry over to the installed app.

## How it works

- **Tap a circle** to mark it. Once the day is full, another tap clears it.
- **Hold it** for the minimum version (right click on a computer).
- **Today** keeps daily and weekly goals apart, each with its exact target, such as "50-minute blocks".
- **Tap the name** for calendar, streaks, pauses, unplanned days and editing.
- **+** adds a habit or a deadline.
- A streak ends only after **two misses in a row**. The day changes at 3 am.
- **Review** has five questions for Sunday, next to the week's numbers.
- Change the language in **Settings → Language**.

## Backup and other devices

Data doesn't move between devices by itself. To move it:

1. **Settings → Export backup**, then save the file, for example to iCloud Drive.
2. On the other device, **Settings → Import backup → Merge**.

When merging, the latest edit of each item wins. The app also saves an automatic copy every day, but only on the device: if you delete the app, only an exported backup can bring your data back.

## For developers

A static page, with no libraries and no build step.

| File | What it does |
|---|---|
| `core.js` | Dates, streaks, pauses, backup validation and merging |
| `app.js`, `style.css`, `index.html` | User interface |
| `sw.js` | Offline use and updates: with every change, bump `VERSION` here and `APP_VERSION` in `app.js` |

Tests: `node --test`.
