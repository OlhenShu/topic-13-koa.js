// Demo 11. @koa/router + @koa/bodyparser.
// Order: bodyParser → routes → allowedMethods.
// The last DELETE returns 405, because the path exists but the method does not.

const Koa = require('koa');
const Router = require('@koa/router');
const { bodyParser } = require('@koa/bodyparser');

const app = new Koa();
const router = new Router({ prefix: '/api' });
const notes = [{ id: 1, text: 'Learn Koa' }];

router.get('/notes/:id', (ctx) => {
  const note = notes.find((n) => n.id === Number(ctx.params.id));
  ctx.assert(note, 404, 'Note not found');
  ctx.body = note;
});

router.post('/notes', (ctx) => {
  const note = { id: notes.length + 1, text: ctx.request.body.text };
  notes.push(note);
  ctx.status = 201;
  ctx.body = note;
});

app.use(bodyParser());
app.use(router.routes()).use(router.allowedMethods());

// --- check ---
const server = app.listen(3000, async () => {
  const base = 'http://localhost:3000/api/notes';
  const show = async (res) => {
    console.log(res.status, res.headers.get('allow') || '', await res.text());
  };
  await show(await fetch(`${base}/1`));
  await show(await fetch(`${base}/7`));
  await show(await fetch(base, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: 'Do the homework' }),
  }));
  await show(await fetch(`${base}/1`, { method: 'DELETE' }));
  server.close();
});
