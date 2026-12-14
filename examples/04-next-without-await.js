// Demo 4. Mistake: next() without await. The outer middleware settles immediately,
// Koa sends 404, and the body set later is lost.
// Fix: await next() or return next().

const Koa = require('koa');

const app = new Koa();

app.use((ctx, next) => {
  console.log('outer: calling next() and not waiting');
  next(); // nobody waits for the promise
});

app.use(async (ctx) => {
  console.log('inner: waiting for the "database"');
  await new Promise((resolve) => setTimeout(resolve, 100));
  ctx.body = 'too late';
  console.log('inner: body set after the response was already sent');
});

const server = app.listen(3000, async () => {
  const res = await fetch('http://localhost:3000/');
  console.log('client received:', res.status, await res.text());
  await new Promise((resolve) => setTimeout(resolve, 150));
  server.close();
});
