# Koa.js lecture demos

Short examples for the Sprint 13 lecture on Koa.js: middleware order, request data, status and body, cookies, errors, and routing. `practice/rooms.js` is a small chat rooms API.

## Run

```bash
npm install
npm run 01
```

Scripts `01` through `11` match the files in `examples/`. Each one listens on port 3000, prints a check request, and exits.

```bash
npm run practice
```

The practice script calls `GET /api/rooms`, `GET /api/rooms/:roomId`, and `POST /api/rooms`.
