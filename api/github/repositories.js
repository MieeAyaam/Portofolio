const cache = new Map();

function jsonResponse(res, status, body) {
  res.status(status);
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.send(body);
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return jsonResponse(res, 405, { data: null, meta: null, error: { code: 'method_not_allowed', message: 'Metode tidak didukung.' } });
  }

  const username = process.env.GITHUB_USERNAME?.trim();
  if (!username) {
    return jsonResponse(res, 503, {
      data: null,
      meta: { configured: false },
      error: { code: 'github_not_configured', message: 'Username GitHub belum dikonfigurasi.' },
    });
  }

  const configuredTtlSeconds = Number(process.env.GITHUB_CACHE_TTL_SECONDS || 300);
  const ttlSeconds = Number.isFinite(configuredTtlSeconds)
    ? Math.max(30, configuredTtlSeconds)
    : 300;
  const ttl = ttlSeconds * 1000;
  const forceRefresh = req.query?.refresh === '1';
  const key = `repos:${username}`;
  const cached = cache.get(key);

  if (!forceRefresh && cached && Date.now() - cached.at < ttl) {
    return jsonResponse(res, 200, { ...cached.value, meta: { ...cached.value.meta, cache: 'hit', fromCache: true } });
  }

  try {
    const repositories = [];
    let page = 1;
    let lastPage = false;

    while (!lastPage) {
      const githubUrl = new URL(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos`
      );
      githubUrl.searchParams.set('sort', 'updated');
      githubUrl.searchParams.set('per_page', '100');
      if (page > 1) githubUrl.searchParams.set('page', String(page));

      const response = await fetchWithTimeout(
        githubUrl,
        {
          headers: {
            Accept: 'application/vnd.github+json',
            'User-Agent': 'Muhammad-Arya-Portfolio',
            ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
          },
        }
      );

      if (response.status === 404) {
        return jsonResponse(res, 404, { data: null, meta: null, error: { code: 'user_not_found', message: 'Pengguna GitHub tidak ditemukan.' } });
      }
      if (response.status === 403 || response.status === 429) {
        if (cached) {
          return jsonResponse(res, 200, { ...cached.value, meta: { ...cached.value.meta, cache: 'stale', fromCache: true, rateLimited: true } });
        }
        return jsonResponse(res, 429, { data: null, meta: null, error: { code: 'rate_limit', message: 'Batas permintaan GitHub telah tercapai.' } });
      }
      if (!response.ok) {
        if (cached) {
          return jsonResponse(res, 200, { ...cached.value, meta: { ...cached.value.meta, cache: 'stale', fromCache: true } });
        }
        return jsonResponse(res, 502, { data: null, meta: null, error: { code: 'github_upstream', message: 'GitHub tidak dapat dihubungi.' } });
      }

      const pageItems = await response.json();
      if (!Array.isArray(pageItems)) throw new Error('Invalid GitHub response');
      repositories.push(...pageItems);
      const link = response.headers.get('link');
      lastPage = !link || !link.includes('rel="next"');
      page += 1;
      if (page > 20) lastPage = true;
    }

    const normalized = repositories.map((repo) => ({
      id: repo.id,
      name: repo.name,
      fullName: repo.full_name,
      description: repo.description,
      htmlUrl: repo.html_url,
      homepage: repo.homepage || null,
      language: repo.language || null,
      stargazersCount: repo.stargazers_count,
      forksCount: repo.forks_count,
      topics: Array.isArray(repo.topics) ? repo.topics : [],
      createdAt: repo.created_at,
      updatedAt: repo.updated_at,
      pushedAt: repo.pushed_at,
      archived: repo.archived,
      fork: repo.fork,
      visibility: repo.visibility,
    }));

    const languages = {};
    let stars = 0;
    let forks = 0;
    normalized.forEach((repo) => {
      stars += repo.stargazersCount || 0;
      forks += repo.forksCount || 0;
      if (repo.language) languages[repo.language] = (languages[repo.language] || 0) + 1;
    });

    const payload = {
      data: normalized,
      meta: {
        username,
        cache: 'miss',
        fromCache: false,
        syncedAt: new Date().toISOString(),
        totalRepositories: normalized.length,
        totalStars: stars,
        totalForks: forks,
        languages,
      },
      error: null,
    };

    cache.set(key, { at: Date.now(), value: payload });
    return jsonResponse(res, 200, payload);
  } catch {
    if (cached) {
      return jsonResponse(res, 200, { ...cached.value, meta: { ...cached.value.meta, cache: 'stale', fromCache: true } });
    }
    return jsonResponse(res, 502, { data: null, meta: null, error: { code: 'github_network', message: 'Koneksi GitHub gagal atau kehabisan waktu.' } });
  }
}
