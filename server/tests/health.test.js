import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { createApp, formatMongooseValidationError } from '../src/app.js';

const startTestServer = async (clientUrl = 'http://localhost:5173') => {
  const app = createApp({ clientUrl });
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () =>
      new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve()))),
  };
};

test('GET /api/health returns status ok without needing a real database', async (t) => {
  const { baseUrl, close } = await startTestServer();
  t.after(close);

  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);

  const body = await response.json();
  assert.equal(body.status, 'ok');
  assert.equal(body.db, 'disconnected');
  assert.equal(response.headers.get('x-powered-by'), null);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('x-frame-options'), 'DENY');
  assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  assert.equal(response.headers.get('cross-origin-resource-policy'), 'same-site');
  assert.equal(
    response.headers.get('content-security-policy'),
    "default-src 'none'; frame-ancestors 'none'",
  );
});

test('central error handler maps MongoDB duplicate-key code 11000 to HTTP 409', async (t) => {
  const app = createApp({
    publicContentService: {
      getDomain: async () => {
        const err = new Error('E11000 duplicate key');
        err.code = 11000;
        throw err;
      },
      getHome: async () => {
        const err = new Error('E11000 duplicate key');
        err.code = 11000;
        throw err;
      },
    },
  });
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());

  const res = await fetch(`http://127.0.0.1:${server.address().port}/api/public/home`);
  assert.equal(res.status, 409);
  const body = await res.json();
  assert.match(body.error, /unique value already exists/i);

  const missingRes = await fetch(`http://127.0.0.1:${server.address().port}/api/does-not-exist`);
  assert.equal(missingRes.status, 404);
  const missingBody = await missingRes.json();
  assert.match(missingBody.error, /endpoint not found/i);
});

test('Mongoose ValidationError formats one plain sentence per field without raw Path text', async (t) => {
  const formatted = formatMongooseValidationError({
    name: 'ValidationError',
    message:
      'NewsArticle validation failed: headline: Path `headline` is required., displayOrder: Path `displayOrder` (-1) is less than minimum allowed value (0).',
    errors: {
      headline: {
        path: 'headline',
        kind: 'required',
        message: 'Path `headline` is required.',
      },
      displayOrder: {
        path: 'displayOrder',
        kind: 'min',
        message: 'Path `displayOrder` (-1) is less than minimum allowed value (0).',
      },
      summary: {
        path: 'summary',
        kind: 'user defined',
        message: 'Summary cannot be blank',
      },
    },
  });
  assert.equal(
    formatted,
    'Headline is required. Display order is smaller than the allowed minimum. Summary cannot be blank.',
  );

  const app = createApp({
    publicContentService: {
      getHome: async () => {
        const err = new Error('Partner validation failed: albumCategory: invalid enum');
        err.name = 'ValidationError';
        err.errors = {
          albumCategory: {
            path: 'albumCategory',
            kind: 'enum',
            message: '`Other` is not a valid enum value for path `albumCategory`.',
          },
        };
        throw err;
      },
    },
  });
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());

  const res = await fetch(`http://127.0.0.1:${server.address().port}/api/public/home`);
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(body.error, 'Album category has an unsupported option.');
});

test('CORS allows configured CLIENT_URL and omits header for other origins', async (t) => {
  const { baseUrl, close } = await startTestServer('http://localhost:5173');
  t.after(close);

  const allowed = await fetch(`${baseUrl}/api/health`, {
    headers: { Origin: 'http://localhost:5173' },
  });
  assert.equal(allowed.status, 200);
  assert.equal(allowed.headers.get('access-control-allow-origin'), 'http://localhost:5173');

  const disallowed = await fetch(`${baseUrl}/api/health`, {
    headers: { Origin: 'https://example.com' },
  });
  assert.equal(disallowed.status, 200);
  assert.equal(disallowed.headers.get('access-control-allow-origin'), null);
});
