// Demo 1. Minimal app: assigning a string to ctx.body yields 200 and text/plain.
// Point out: Koa sets the status and Content-Type itself.

const Koa = require('koa');

const app = new Koa();

app.use(async (ctx) => {
  ctx.body = {
    message: 'Hello World',
  };
});

// --- check: a request to our own server ---
const server = app.listen(3000, async () => {
  const res = await fetch('http://localhost:3000/');
  console.log(res.status, res.headers.get('content-type'));
  console.log(await res.text());
  server.close();
});
