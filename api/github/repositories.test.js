import test from 'node:test';
import assert from 'node:assert/strict';
import handler from './repositories.js';

test('repositories endpoint uses the requested GitHub REST URL and retains all public repos', async () => {
  const originalFetch = globalThis.fetch;
  const originalUsername = process.env.GITHUB_USERNAME;
  const urls = [];
  const pages = [
    [
      { id: 1, name: 'first', full_name: 'MieeAyaam/first', fork: false, archived: false },
      { id: 2, name: 'forked', full_name: 'MieeAyaam/forked', fork: true, archived: false },
    ],
    [
      { id: 3, name: 'archived', full_name: 'MieeAyaam/archived', fork: false, archived: true },
    ],
  ];

  process.env.GITHUB_USERNAME = 'MieeAyaam';
  globalThis.fetch = async (input) => {
    urls.push(new URL(String(input)).href);
    const pageIndex = urls.length - 1;
    return {
      ok: true,
      status: 200,
      headers: {
        get: () =>
          pageIndex === 0
            ? '<https://api.github.com/users/MieeAyaam/repos?sort=updated&per_page=100&page=2>; rel="next"'
            : null,
      },
      json: async () => pages[pageIndex],
    };
  };

  const response = {
    statusCode: 200,
    headers: {},
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    setHeader(name, value) {
      this.headers[name] = value;
    },
    send(body) {
      this.body = body;
    },
  };

  try {
    await handler({ method: 'GET', query: { refresh: '1' } }, response);

    assert.deepEqual(urls, [
      'https://api.github.com/users/MieeAyaam/repos?sort=updated&per_page=100',
      'https://api.github.com/users/MieeAyaam/repos?sort=updated&per_page=100&page=2',
    ]);
    assert.equal(response.statusCode, 200);
    assert.equal(response.body.data.length, 3);
    assert.equal(response.body.meta.totalRepositories, 3);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalUsername === undefined) delete process.env.GITHUB_USERNAME;
    else process.env.GITHUB_USERNAME = originalUsername;
  }
});
