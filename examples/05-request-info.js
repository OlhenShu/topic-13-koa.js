// Demo 5. ctx.method / url / path / query.
// Point out: a repeated tag key becomes an array, page stays the string '2'.

const Koa = require('koa');

const app = new Koa();

app.use(async (ctx) => {
  ctx.body = {
    method: ctx.method,
    url: ctx.url,
    path: ctx.path,
    query: ctx.query,
  };
});

// --- check ---
const server = app.listen(3000, async () => {
  const url = 'http://localhost:3000/rooms?tag=js&tag=node&page=2';
  const res = await fetch(url);
  console.log(res.headers.get('content-type'));
  console.log(await res.json());
  server.close();
});
