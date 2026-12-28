# Touchline Index

An independent, mobile-first player database for Football Manager 2027 PC and Football Manager 2027 Touch on Apple devices. The default **fictional demo** runs without a database or accounts.

```sh
npm ci
npm run dev
```

Use Node 22.18 or newer. `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` verify the project. Run `npm run test:e2e` against a running demo on port 3000. Set `CHROMIUM_PATH` if Chromium is elsewhere, `FM_TEST_URL` for another local URL and `FM_SCREENSHOTS` for screenshot output.

- [Sources and release gates](docs/data-and-launch.md)
- [Development handoff](docs/development-notes/latest.md)
- [Phone and iPad screenshots](docs/screenshots)
