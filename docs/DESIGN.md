# Design — CronAtlas

## Research (prior art)

- cron(5) man page; Vixie cron.
- crontab.guru — humanizer.
- Cronitor, Healthchecks.io — monitoring.

## World-first capability

**Offline cron conflict detector + load forecast with human-readable explanations:**
paste multiple cron expressions and instantly see overlapping run times within a
24h window plus a 7-day load heatmap (runs per hour per day-of-week), with
plain-English descriptions. crontab.guru describes one expression; CronAtlas
analyzes many together, offline.

## Architecture

- `src/cron/engine.js` — parseField, parseCron, validate, matches, nextRuns, humanize, conflicts, forecast, demoExpressions.
- `src/server.js` — node:http API + static.
- `src/cli.js` — CLI.

## Limitations

- Standard 5-field cron only (no seconds, no @reboot, no nicknames like @daily).
- Conflict scan covers one 24h window using local time.
- Forecast aggregates by day-of-week × hour across the window.
- DST handled by JS Date local time.
