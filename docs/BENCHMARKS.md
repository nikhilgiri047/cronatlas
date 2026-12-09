# Benchmarks — CronAtlas

Machine: Windows 11, Node v22.23.2.

- `npm test`: 10 tests, ~0.1 s.
- nextRuns 10: < 1 ms for typical expressions.
- conflicts 24h: < 5 ms.
- forecast 7 days: < 20 ms.

## Tests

`npm test` — 10 tests.
`npm run lint` — node --check on src.
