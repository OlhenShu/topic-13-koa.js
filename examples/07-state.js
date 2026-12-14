// Demo 7. ctx.state lives only for the current request.
// Token abc → a user, no token → a guest.

const Koa = require('koa');

const app = new Koa();

function findUser(token) {
  return token === 'abc' ? { name: 'Olena', role: 'admin' } : null;
}

app.use(async (ctx, next) => {
  ctx.state.user = findUser(ctx.get('Authorization'));
  await next();
});

app.use(async (ctx) => {
  const user = ctx.state.user;
  ctx.body = user ? `Hello, ${user.name}!` : 'Hello, guest!';
});

// --- check ---
const server = app.listen(3000, async () => {
  const base = 'http://localhost:3000/';
  const guest = await fetch(base);
  console.log(await guest.text());
  const admin = await fetch(base, { headers: { Authorization: 'abc' } });
  console.log(await admin.text());
  server.close();
});
