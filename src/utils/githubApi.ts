import type { GitHubRepositoriesMeta, GitHubRepository } from '../types/github';

interface GitHubRepositoriesResult {
  repositories: GitHubRepository[];
  meta: GitHubRepositoriesMeta;
}

interface GitHubErrorResponse {
  code: string;
  message: string;
}

export class GitHubApiError extends Error {
  constructor(
    message: string,
    public readonly code: string
  ) {
    super(message);
    this.name = 'GitHubApiError';
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isGitHubRepository(value: unknown): value is GitHubRepository {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === 'number' &&
    typeof value.name === 'string' &&
    typeof value.fullName === 'string' &&
    (typeof value.description === 'string' || value.description === null) &&
    typeof value.htmlUrl === 'string' &&
    (typeof value.homepage === 'string' || value.homepage === null) &&
    (typeof value.language === 'string' || value.language === null) &&
    typeof value.stargazersCount === 'number' &&
    typeof value.forksCount === 'number' &&
    typeof value.createdAt === 'string' &&
    typeof value.updatedAt === 'string' &&
    Array.isArray(value.topics) &&
    value.topics.every((topic) => typeof topic === 'string')
  );
}

function isGitHubErrorResponse(value: unknown): value is GitHubErrorResponse {
  return (
    isRecord(value) &&
    typeof value.code === 'string' &&
    typeof value.message === 'string'
  );
}

function isGitHubRepositoriesMeta(
  value: unknown
): value is GitHubRepositoriesMeta {
  if (!isRecord(value)) return false;

  return (
    (value.username === undefined || typeof value.username === 'string') &&
    (value.syncedAt === undefined || typeof value.syncedAt === 'string') &&
    (value.totalRepositories === undefined ||
      typeof value.totalRepositories === 'number') &&
    (value.totalStars === undefined || typeof value.totalStars === 'number') &&
    (value.totalForks === undefined || typeof value.totalForks === 'number') &&
    (value.languages === undefined ||
      (isRecord(value.languages) &&
        Object.values(value.languages).every(
          (count) => typeof count === 'number'
        )))
  );
}

export function parseGitHubRepositoriesResponse(
  payload: unknown,
  status: number
): GitHubRepositoriesResult {
  if (!isRecord(payload)) {
    throw new GitHubApiError('Respons GitHub tidak valid.', 'invalid_response');
  }

  if (payload.error !== null) {
    if (isGitHubErrorResponse(payload.error)) {
      throw new GitHubApiError(payload.error.message, payload.error.code);
    }
    throw new GitHubApiError('Respons GitHub tidak valid.', 'invalid_response');
  }

  if (status < 200 || status >= 300) {
    throw new GitHubApiError(
      'GitHub tidak dapat dihubungi saat ini.',
      'github_upstream'
    );
  }

  if (
    !Array.isArray(payload.data) ||
    !payload.data.every(isGitHubRepository) ||
    !isGitHubRepositoriesMeta(payload.meta)
  ) {
    throw new GitHubApiError('Data repositori GitHub tidak valid.', 'invalid_response');
  }

  return {
    repositories: payload.data,
    meta: payload.meta,
  };
}

export async function fetchGitHubRepositories(
  refresh = false,
  signal?: AbortSignal
): Promise<GitHubRepositoriesResult> {
  const response = await fetch(
    `/api/github/repositories${refresh ? '?refresh=1' : ''}`,
    {
      headers: { Accept: 'application/json' },
      signal,
    }
  );

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new GitHubApiError('Respons GitHub tidak valid.', 'invalid_response');
  }

  return parseGitHubRepositoriesResponse(payload, response.status);
}
