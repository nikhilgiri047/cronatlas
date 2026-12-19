<div align="center">
  <img src="docs/banner.svg" alt="CronAtlas banner" width="100%" />
</div>

<p align="center">
  <a href="https://github.com/nikhilgiri047/cronatlas/actions/workflows/ci.yml"><img src="https://github.com/nikhilgiri047/cronatlas/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://github.com/nikhilgiri047/cronatlas/releases"><img src="https://img.shields.io/github/v/release/nikhilgiri047/cronatlas?color=7c3aed&label=release" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/runtime-Node.js%2018%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18+" />
  <a href="https://github.com/nikhilgiri047/cronatlas/stargazers"><img src="https://img.shields.io/github/stars/nikhilgiri047/cronatlas?style=social" alt="GitHub stars" /></a>
</p>

<h3 align="center">Analyze many cron expressions together: collisions, overlaps, and a 7-day load forecast.</h3>

<p align="center">Offline cron expression workbench: validate, humanize, detect overlapping schedules, and forecast a 7-day load heatmap.</p>

<p align="center">
  <a href="#quick-start"><strong>Quick start</strong></a> &middot;
  <a href="#key-features"><strong>Features</strong></a> &middot;
  <a href="#how-it-works"><strong>How it works</strong></a> &middot;
  <a href="https://github.com/nikhilgiri047/cronatlas/discussions"><strong>Discussions</strong></a>
</p>

<p align="center">
  <img src="docs/screenshots/overview.png" alt="CronAtlas dashboard" width="100%" />
</p>

## Why CronAtlas?

crontab.guru describes one expression. CronAtlas analyzes many together, offline, so you can see jobs that collide on the same minute and the hours where your scheduler piles up.

| | CronAtlas | Typical alternative |
| --- | :---: | :---: |
| Analyzes many expressions together | Yes | One at a time |
| Finds colliding schedules | Yes | No |
| Forecasts hourly scheduler load | Yes | No |

## Who it's for

- Platform engineers scheduling many cron jobs
- SREs auditing collisions and scheduler load
- Developers who want plain-English cron explanations

## Key features

- Standard 5-field cron with names (JAN, MON) and steps
- Validation with clear error messages
- Plain-English description of each schedule
- Next-run preview
- Conflict detection: pairs of expressions that fire at the same minute
- 7-day load forecast heatmap (runs per hour)
- Light and dark themes, keyboard shortcuts, 360px layout, strict CSP

## Quick start

**Requirements:** Node.js 18+. Zero runtime dependencies.

```bash
npm install
npm test
npm start
```

A local dashboard opens on port 8110 with a 7-day load forecast heatmap.

## Usage

```bash
node src/cli.js serve --port 8110
npm run lint
```

## How it works

The analysis is deterministic and explainable. Core building blocks:

- Cron field expansion to minute sets
- Pairwise overlap detection
- Hourly load aggregation and heatmap

Every result is computed locally. No cloud calls, no telemetry, no hidden heuristics.

## Documentation

- [`docs/`](docs/) — architecture, API, and benchmarks (BENCHMARKS.md, DESIGN.md)
- [PRIOR_ART.md](PRIOR_ART.md) — prior art and where this project adds value
- [SECURITY.md](SECURITY.md) — how to report a vulnerability
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup and pull request rules
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, run the test suite, and keep changes focused.

## License

MIT &copy; [nikhilgiri047](https://github.com/nikhilgiri047/cronatlas). See [LICENSE](LICENSE).
