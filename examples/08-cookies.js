// Demo 8. Signed cookie: app.keys + { signed: true }.
// The second request sends the Set-Cookie from the first, and the counter becomes 2.
// In a real project the key comes from an environment variable, not from the code.

const Koa = require('koa');

const app = new Koa();
app.keys = ['a-long-random-secret'];

app.use(async (ctx) => {
  const opts = { signed: true, httpOnly: true };
  const visits = Number(ctx.cookies.get('visits', opts) ?? 0) + 1;
  ctx.cookies.set('visits', String(visits), opts);
  ctx.body = `Visit #${visits}`;
});

// --- check: the second request sends the cookies back ---
const server = app.listen(3000, async () => {
  const base = 'http://localhost:3000/';
  const first = await fetch(base);
  console.log(await first.text());
  const cookies = first.headers.getSetCookie()
    .map((cookie) => cookie.split(';')[0])
    .join('; ');
  const second = await fetch(base, { headers: { Cookie: cookies } });
  console.log(await second.text());
  server.close();
});
