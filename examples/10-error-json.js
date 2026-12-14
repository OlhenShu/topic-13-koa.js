// Demo 10. Custom error middleware goes first.
// Send err.message to the client only when err.expose === true, and emit the error event for the log.

const Koa = require('koa');

const app = new Koa();

app.on('error', (err) => {
  console.log('server log:', err.message);
});

app.use(async (ctx, next) => {
  try {
    await next();
  } catch (err) {
    ctx.status = err.status || 500;
    ctx.body = {
      error: err.expose ? err.message : 'Server error',
    };
    ctx.app.emit('error', err, ctx);
  }
});

app.use(async (ctx) => {
  if (ctx.path === '/forbidden') ctx.throw(403, 'Access denied');
  if (ctx.path === '/crash') throw new Error('DB password: 1234');
  ctx.body = { ok: true };
});

const server = app.listen(3000, async () => {
  for (const path of ['/forbidden', '/crash']) {
    const res = await fetch(`http://localhost:3000${path}`);
    console.log(path, res.status, await res.text());
  }
  server.close();
});
