export interface GitHubRepository {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  createdAt: string;
  updatedAt: string;
  topics: string[];
}

export interface GitHubRepositoriesMeta {
  username?: string;
  cache?: string;
  fromCache?: boolean;
  syncedAt?: string;
  totalRepositories?: number;
  totalStars?: number;
  totalForks?: number;
  languages?: Record<string, number>;
  configured?: boolean;
  rateLimited?: boolean;
}
