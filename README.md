# CronAtlas

Offline cron expression workbench. Built for platform engineers who need to validate, analyze, and forecast cron schedules across many jobs.

![CronAtlas dashboard](docs/screenshots/overview.png)

## Quick start

```bash
cd cronatlas
npm test           # 10 tests, node --test
npm run lint       # syntax check
npm start          # http://127.0.0.1:8110
```

Expected: a local dashboard opens with a 7-day load forecast heatmap.

## Why it exists

crontab.guru describes one expression. CronAtlas analyzes many together, offline, so you can see jobs that collide on the same minute and the hours where your scheduler piles up.

## Who it's for

- Platform engineers scheduling many cron jobs
- SREs auditing cron job collisions and load
- Developers who need plain-English cron explanations
- Anyone who needs to forecast scheduler load before deploying

## Key features

- Standard 5-field cron with names (`JAN`, `MON`) and steps
- Validation with clear error messages
- Plain-English description of each schedule
- Next-run preview
- Conflict detection: pairs of expressions that fire at the same minute
- 7-day load forecast heatmap (runs per hour)
- Light and dark themes, keyboard shortcuts, 360px layout, strict CSP

## Badges

![tests](https://img.shields.io/badge/tests-10%20passing-brightgreen)
![runtime deps](https://img.shields.io/badge/runtime%20deps-0-blue)
![network](https://img.shields.io/badge/network-offline-lightgrey)
![license](https://img.shields.io/badge/license-MIT-green)

## Documentation

- `docs/` — cron syntax reference, conflict detection guide

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

See [SECURITY.md](SECURITY.md).


## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=nikhilgiri047/cronatlas&type=Date)](https://star-history.com/#nikhilgiri047/cronatlas&Date)

## License

MIT