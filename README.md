# CronAtlas

Offline cron expression workbench.

![tests](https://img.shields.io/badge-tests-10%20passing-brightgreen)
![runtime deps](https://img.shields.io/badge/runtime%20deps-0-blue)
![network](https://img.shields.io/badge/network-offline-lightgrey)
![license](https://img.shields.io/badge/license-MIT-green)

One Node process. Zero npm dependencies. Zero network calls.

## What it does

Validate, humanize, compute next runs, detect overlapping schedules, and forecast load as a heatmap — for many expressions at once.

## Visual proof

![CronAtlas dashboard](docs/screenshots/overview.png)

## Quick start

```bash
cd cronatlas
npm test           # 10 tests, node --test
npm run lint       # syntax check
npm start          # http://127.0.0.1:8110
```

## Key features

- Standard 5-field cron with names (`JAN`, `MON`) and steps
- Validation with clear error messages
- Plain-English description of each schedule
- Next-run preview
- Conflict detection: pairs of expressions that fire at the same minute
- 7-day load forecast heatmap (runs per hour)
- Light and dark themes, keyboard shortcuts, 360px layout, strict CSP

## Why it matters

## Contributing
See CONTRIBUTING.md.

crontab.guru describes one expression. CronAtlas analyzes many together, offline, so you can see jobs that collide on the same minute and the hours where your scheduler piles up.

## License

MIT
