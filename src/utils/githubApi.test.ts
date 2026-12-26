import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GitHubApiError,
  parseGitHubRepositoriesResponse,
} from './githubApi';

const repository = {
  id: 42,
  name: 'portfolio',
  fullName: 'arya/portfolio',
  description: 'Portfolio website',
  htmlUrl: 'https://github.com/arya/portfolio',
  homepage: null,
  language: 'TypeScript',
  stargazersCount: 3,
  forksCount: 1,
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-02-01T00:00:00Z',
  topics: ['portfolio', 'react'],
};

test('parseGitHubRepositoriesResponse accepts a valid repository payload', () => {
  const result = parseGitHubRepositoriesResponse(
    {
      data: [repository],
      meta: {
        username: 'arya',
        syncedAt: '2026-02-02T00:00:00Z',
        totalRepositories: 1,
        totalStars: 3,
        totalForks: 1,
        languages: { TypeScript: 1 },
      },
      error: null,
    },
    200
  );

  assert.deepEqual(result.repositories, [repository]);
  assert.equal(result.meta.username, 'arya');
});

test('parseGitHubRepositoriesResponse preserves API errors', () => {
  assert.throws(
    () =>
      parseGitHubRepositoriesResponse(
        {
          data: null,
          meta: { configured: false },
          error: {
            code: 'github_not_configured',
            message: 'Username GitHub belum dikonfigurasi.',
          },
        },
        503
      ),
    (error: unknown) =>
      error instanceof GitHubApiError &&
      error.code === 'github_not_configured' &&
      error.message === 'Username GitHub belum dikonfigurasi.'
  );
});

test('parseGitHubRepositoriesResponse rejects malformed repository data', () => {
  assert.throws(
    () =>
      parseGitHubRepositoriesResponse(
        { data: [{ ...repository, htmlUrl: 42 }], meta: {}, error: null },
        200
      ),
    (error: unknown) =>
      error instanceof GitHubApiError && error.code === 'invalid_response'
  );
});
