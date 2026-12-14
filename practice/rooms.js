// Mini-task: chat rooms API.
// GET  /api/rooms?minUsers=N  — list, filtered by member count
// GET  /api/rooms/:roomId     — one room, or 404 JSON
// POST /api/rooms             — create from { title }; missing title → 400
//
// errorHandler goes first and turns any error into { error },
// without revealing internal messages (only when err.expose).
// roomCount goes second and sets X-Room-Count in finally: after POST, and when a route throws.
// Data lives in listRooms / findRoom / createRoom; handlers only read the request and set the response.

const Koa = require('koa');
const Router = require('@koa/router');
const { bodyParser } = require('@koa/bodyparser');

const rooms = [
  { id: 1, title: 'general', users: 12 },
  { id: 2, title: 'random', users: 3 },
];

function listRooms(minUsers = 0) {
  return rooms.filter((room) => room.users >= minUsers);
}

function findRoom(roomId) {
  return rooms.find((room) => room.id === roomId);
}

function createRoom(title) {
  const room = { id: rooms.length + 1, title, users: 0 };
  rooms.push(room);
  return room;
}

async function errorHandler(ctx, next) {
  try {
    await next();
  } catch (err) {
    ctx.status = err.status || 500;
    ctx.body = { error: err.expose ? err.message : 'Server error' };
    ctx.app.emit('error', err, ctx);
  }
}

async function roomCount(ctx, next) {
  try {
    await next();
  } finally {
    ctx.set('X-Room-Count', String(rooms.length));
  }
}

const router = new Router({ prefix: '/api' });

router.get('/rooms', (ctx) => {
  ctx.body = listRooms(Number(ctx.query.minUsers ?? 0));
});

router.get('/rooms/:roomId', (ctx) => {
  const room = findRoom(Number(ctx.params.roomId));
  ctx.assert(room, 404, `Room ${ctx.params.roomId} not found`);
  ctx.body = room;
});

router.post('/rooms', (ctx) => {
  const { title } = ctx.request.body ?? {};
  ctx.assert(title, 400, 'The title field is required');
  ctx.status = 201;
  ctx.body = createRoom(title);
});

const app = new Koa();

app.on('error', (err) => {
  if (!err.expose) console.log('log:', err.message);
});

app.use(errorHandler);
app.use(roomCount);
app.use(bodyParser());
app.use(router.routes()).use(router.allowedMethods());

// --- check ---
async function request(path, options) {
  const res = await fetch(`http://localhost:3000/api${path}`, options);
  const count = res.headers.get('x-room-count');
  console.log(res.status, `[rooms: ${count}]`, await res.text());
}

function post(body) {
  return {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

const server = app.listen(3000, async () => {
  await request('/rooms?minUsers=5');
  await request('/rooms/2');
  await request('/rooms/9');
  await request('/rooms', post({ title: 'koa' }));
  await request('/rooms', post({}));
  server.close();
});
