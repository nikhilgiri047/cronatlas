# CronAtlas

**Offline cron expression workbench.** Validate, humanize, compute next runs,
detect overlapping schedules, and forecast load as a heatmap — for many
expressions at once. One Node process, zero network.

```
$ cronatlas serve
# open http://127.0.0.1:8110
```

## World-first

Multi-expression conflict detection + 7-day load forecast heatmap with
plain-English descriptions. crontab.guru describes one expression; CronAtlas
analyzes many together, offline.

## Quickstart

```bash
cd cronatlas
npm test          # 10 tests
npm run lint
npm start         # http://127.0.0.1:8110
```

## Docker

```bash
docker compose up --build
```

## License

MIT
