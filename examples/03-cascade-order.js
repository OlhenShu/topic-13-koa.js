// Demo 3. Ask the room before running: what is the order of the lines?
// Answer: A1, B1, C, B2, A2.

const Koa = require('koa');

const app = new Koa();

app.use(async (ctx, next) =>{
  const start = performance.now();
  await next();
  const ms = performance.now() - start;
  ctx.set('X-Response-Time', `${ms.toFixed(1)}ms`);
  console.log(`${ctx.method} ${ctx.url}, has time: ${ms.toFixed(1)}ms`);
});

app.use(async (ctx, next) => {
  console.log('A1');
  await next();
  console.log('A2');
});

app.use(async (ctx, next) => {
  console.log('B1');
  await next();
  console.log('B2');
});

app.use(async (ctx) => {
  console.log('C');
  ctx.body = 'ok';
});

const server = app.listen(3000, async () => {
  await fetch('http://localhost:3000/');
  server.close();
});
