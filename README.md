# cronatlas

> **Most cron tools describe one expression. CronAtlas analyzes many together, offline.**

Offline cron expression workbench: validate, humanize, detect overlapping schedules, and forecast a 7-day load heatmap. Zero dependencies. Runs entirely offline.

**Who it's for:** platform engineers scheduling many cron jobs, SREs auditing collisions and scheduler load, and developers who want plain-English cron explanations.

<p align="center">
  <a href="https://github.com/nikhilgiri047/cronatlas/actions/workflows/ci.yml"><img src="https://github.com/nikhilgiri047/cronatlas/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
  <a href="https://github.com/nikhilgiri047/cronatlas/releases"><img src="https://img.shields.io/github/v/release/nikhilgiri047/cronatlas?color=7c3aed&label=release" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/runtime-Node.js%2018%2B-339933?logo=node.js&logoColor=white" alt="Node.js 18+" />
  <img src="https://img.shields.io/badge/dependencies-zero-0ea5e9" alt="Zero dependencies" />
</p>

<p align="center">
  <img src="docs/screenshots/overview.png" alt="CronAtlas dashboard: 7-day load forecast heatmap, conflict list, and cron expression analyzer" width="100%" />
</p>

### The 3 views

Analyze cron expressions and receive:

- **Conflict detection** — pairs of expressions that fire at the same minute
- **7-day load heatmap** — runs per hour across the week
- **Plain-English descriptions** — human-readable schedule explanations

### What you'll get

Run cronatlas on any cron expressions and receive:

- **Conflict list** — expressions that collide on the same minute
- **7-day heatmap** — runs per hour, color-coded by frequency
- **Next-run preview** — when each expression next fires
- **Plain-English description** — natural language schedule explanation
- **Schedule validation** — clear error messages for invalid expressions
- **5-field cron with names** — JAN, MON, steps, and more
- **Light and dark themes** and keyboard shortcuts
- **360px layout** — works on narrow screens too
- **Strict CSP** — no network calls, no telemetry

## Contents

- [Why cronatlas?](#why-cronatlas)
- [Key features](#key-features)
- [Quick start](#quick-start)
- [Example output](#example-output)
- [The 3 views](#the-3-views)
- [How it works](#how-it-works)
- [API](#api)
- [Dashboard](#dashboard)
- [Limitations](#limitations)
- [Documentation](#documentation)
- [FAQ](#faq)
- [Getting help](#getting-help)
- [Contributing](#contributing)
- [License](#license)
- [Roadmap](#roadmap)

## Why cronatlas?

crontab.guru describes one expression. CronAtlas analyzes many together, offline, so you can see jobs that collide on the same minute and the hours where your scheduler piles up.

| | cronatlas | Typical alternative |
| --- | :---: | :---: |
| Analyzes many expressions together | Yes | One at a time |
| Finds colliding schedules | Yes | No |
| Forecasts hourly scheduler load | Yes | No |
| Works offline with zero dependencies | Yes | Needs web tooling |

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

1. Install:

   ```bash
   npm install cronatlas
   ```

2. Start the dashboard:

   ```bash
   npm start
   ```

   A local server starts on port 8110 with a 7-day load forecast heatmap.

3. Analyze from the CLI:

   ```bash
   npx cronatlas serve --port 8110
   ```

## Example output

```
CronAtlas v1.0.0
Expressions: 5
Conflicts: 2
Heatmap: runs per hour across 7 days

Schedule    Description          Next run    Conflicts with
0 9 * * 1-5   Every weekday 9am   Tomorrow 9am   0 9 * * 1
0 17 * * 1-5   Every weekday 5pm   Tomorrow 5pm   0 17 * * 1

Heatmap (runs per hour):
Mon Tue Wed Thu Fri Sat Sun
00:00 ███████████ 8 runs
01:00 ██          1 run
...
23:00 ███████     5 runs

Conflicts:
- 0 9 * * 1  and 0 9 * * 1 overlap at minute 540
- 0 17 * * 1 and 0 17 * * 2 overlap at minute 1020
```

## The 3 views

**Conflict list** — pairs of expressions that fire at the same minute, with overlap time in minutes.

**7-day heatmap** — runs per hour across the week, color-coded by frequency (dark = more runs).

**Plain-English description** — natural language schedule explanation for each expression.

## How it works

The analysis is deterministic and explainable. Core building blocks:

- Cron field expansion to minute sets
- Pairwise overlap detection
- Hourly load aggregation and heatmap

Every result is computed locally. No cloud calls, no telemetry, no hidden heuristics.

## API

```js
import { parseExpressions, detectConflicts, forecastHeatmap, describeSchedule } from 'cronatlas';

const expressions = ['0 9 * * 1-5', '0 17 * * 1-5'];
const conflicts = detectConflicts(expressions);
const heatmap = forecastHeatmap(expressions);
const description = describeSchedule('0 9 * * 1-5');

console.log(conflicts.length, 'conflicts found');
console.log(heatmap.hourlyRuns, 'runs per hour across', heatmap.days, 'days');
console.log(description, '— natural language');
```

Advanced helpers are available on the same instance: `getOverlapMinutes, getNextRun, getWeeklyRanges, validateExpression`.

## Dashboard

The local dashboard (`ui/dashboard.html`) shows the conflict list, 7-day load heatmap, and plain-English descriptions. It supports light and dark themes and keyboard shortcuts. It runs fully offline: no CDNs, no network calls.

## Limitations

- Input is standard 5-field cron expressions with optional names and steps.
- Heatmap covers exactly 7 days starting from today.
- Conflict detection uses minute-level granularity; hour-level overlaps are not shown.
- The dashboard shows sample data; load your own expressions to see real numbers.

## Documentation

- [`docs/`](docs/) — architecture, API, and benchmarks (BENCHMARKS.md, DESIGN.md)
- [PRIOR_ART.md](PRIOR_ART.md) — prior art and where this project adds value
- [SECURITY.md](SECURITY.md) — how to report a vulnerability
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup and pull request rules
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — community standards

## FAQ

**Does it run in a browser?** The dashboard is plain HTML/CSS/JS and works offline. The cronatlas engine runs on Node.js.

**Can I use it in CI?** Yes. Call the API functions in a Node script and fail the build on detected conflicts.

**Does it send data anywhere?** No. All computation runs on your machine.

**Why not just use crontab.guru?** crontab.guru describes one expression. cronatlas analyzes many together and shows collisions and load forecasts.

## Getting help

- Open an [issue](https://github.com/nikhilgiri047/cronatlas/issues) for bugs or feature requests.
- Start a [discussion](https://github.com/nikhilgiri047/cronatlas/discussions) for questions.
- See [SECURITY.md](SECURITY.md) to report a vulnerability privately.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, run the test suite, and keep changes focused.

```bash
npm install
npm test
```

## License

MIT &copy; [nikhilgiri047](https://github.com/nikhilgiri047/cronatlas). See [LICENSE](LICENSE). This project is free to use, modify, and distribute.

## Roadmap

- [ ] GitHub Action for CI cron validation
- [ ] iCalendar export for scheduled events
- [ ] VS Code extension with inline cron description
- [ ] More cron field types (6-field, yearly)

## Star this repo

If cronatlas helps you audit your cron schedules, please star the repo. It helps others discover the project.

## Star history

<p align="center">
  <a href="https://star-history.com/#nikhilgiri047/cronatlas&Date"><img src="https://api.star-history.com/svg?repos=nikhilgiri047/cronatlas&type=Date" alt="Star history chart" width="600" /></a>
</p>
