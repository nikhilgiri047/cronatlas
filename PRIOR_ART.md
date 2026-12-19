# Prior Art and Gap Analysis: CronAtlas

CronAtlas sits next to established tools in this space. This page describes what common
alternatives cover and where CronAtlas adds value.

## Capability comparison

| Capability | CronAtlas | Typical alternative |
| --- | :---: | :---: |
| Analyzes many expressions together | Yes | One at a time |
| Finds colliding schedules | Yes | No |
| Forecasts hourly scheduler load | Yes | No |

## The gap this project closes

crontab.guru describes one expression. CronAtlas analyzes many together, offline, so you can see jobs that collide on the same minute and the hours where your scheduler piles up.

## What is intentionally out of scope

- No hosted service, user accounts, or cloud sync.
- No telemetry: all analysis runs locally on your machine.
- Input formats and languages are limited to those listed in the README.

## Status

This gap analysis is reviewed with each release. Comments and corrections are welcome in
[Discussions](https://github.com/nikhilgiri047/cronatlas/discussions).
