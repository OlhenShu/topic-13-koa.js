// Demo 9. Built-in handler. A 4xx from ctx.throw() is visible to the client (expose: true).
// A plain Error hides the text: the client gets Internal Server Error, the full message only goes to the log.

const Koa = require('koa');

const app = new Koa();

app.on('error', (err) => {
  console.log('server log:', err.message);
});

app.use(async (ctx) => {
  if (ctx.path === '/forbidden') ctx.throw(403, 'Access denied');
  if (ctx.path === '/crash') throw new Error('DB password: 1234');
  ctx.body = 'ok';
});

// --- check ---
const server = app.listen(3000, async () => {
  for (const path of ['/forbidden', '/crash']) {
    const res = await fetch(`http://localhost:3000${path}`);
    console.log(path, res.status, await res.text());
  }
  server.close();
});
