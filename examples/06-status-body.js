// Demo 6. Ask for the status of each case before running.
// Empty handler → 404, object → 200, null → 204, an explicit ctx.status = 201 stays 201.

const Koa = require('koa');

function listen(app) {
  return new Promise((resolve) => {
    const server = app.listen(3000, () => resolve(server));
  });
}

function close(server) {
  return new Promise((resolve) => server.close(resolve));
}

async function statusOf(handler) {
  const app = new Koa();
  app.use(handler);
  const server = await listen(app);
  const res = await fetch('http://localhost:3000/');
  const status = res.status;
  await close(server);
  return status;
}

async function main() {
  console.log(await statusOf(async () => {}));
  console.log(await statusOf(async (ctx) => {
    ctx.body = { ok: true };
  }));
  console.log(await statusOf(async (ctx) => {
    ctx.body = null;
  }));
  console.log(await statusOf(async (ctx) => {
    ctx.status = 201;
  }));
}

main();
