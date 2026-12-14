// Demo 2. Cascade: code before await next() runs downstream, code after it runs upstream in reverse.
// The logger is first, so it sees X-Response-Time, which the second middleware sets after the response.

const Koa = require('koa');

const app = new Koa();

// 1. logger
app.use(async (ctx, next) => {
  console.log('logger: before next()');
  await next();
  const rt = ctx.response.get('X-Response-Time');
  console.log(`logger: ${ctx.method} ${ctx.url}, has time: ${!!rt}`);
});

// 2. response time
app.use(async (ctx, next) => {
  console.log('responseTime: before next()');
  const start = performance.now();
  await next();
  const ms = performance.now() - start;
  ctx.set('X-Response-Time', `${ms.toFixed(1)}ms`);
  console.log('responseTime: after next()');
});

// 3. response
app.use(async (ctx) => {
  console.log('response: building the body');
  ctx.body = 'Hello World';
});

// --- check ---
const server = app.listen(3000, async () => {
  const res = await fetch('http://localhost:3000/hello');
  console.log('client received:', await res.text());
  server.close();
});
