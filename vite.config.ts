import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, __dirname, '');

  const githubApiPlugin = {
    name: 'local-github-api',
    configureServer(server: import('vite').ViteDevServer) {
      server.middlewares.use(async (req, res, next) => {
        const requestUrl = new URL(req.url || '/', 'http://localhost');
        if (!requestUrl.pathname.startsWith('/api/github/')) {
          next();
          return;
        }
        if (requestUrl.pathname === '/api/github/contributions') {
          res.statusCode = 503;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            data: null,
            meta: { configured: false },
            error: { code: 'contributions_not_configured', message: 'Kontribusi GitHub GraphQL belum dikonfigurasi.' },
          }));
          return;
        }
        if (requestUrl.pathname !== '/api/github/repositories' && requestUrl.pathname !== '/api/github/statistics') {
          next();
          return;
        }

        if (req.method !== 'GET') {
          res.statusCode = 405;
          res.setHeader('Allow', 'GET');
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ data: null, meta: null, error: { code: 'method_not_allowed', message: 'Metode tidak didukung.' } }));
          return;
        }

        const username = env.GITHUB_USERNAME?.trim();
        if (!username) {
          res.statusCode = 503;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            data: null,
            meta: { configured: false },
            error: { code: 'github_not_configured', message: 'Username GitHub belum dikonfigurasi.' },
          }));
          return;
        }

        try {
          const repositories: any[] = [];
          let page = 1;
          let hasNext = true;
          while (hasNext && page <= 20) {
            const githubUrl = new URL(
              `https://api.github.com/users/${encodeURIComponent(username)}/repos`
            );
            githubUrl.searchParams.set('sort', 'updated');
            githubUrl.searchParams.set('per_page', '100');
            if (page > 1) githubUrl.searchParams.set('page', String(page));

            const response = await fetch(
              githubUrl,
              {
                headers: {
                  Accept: 'application/vnd.github+json',
                  'User-Agent': 'Muhammad-Arya-Portfolio',
                  ...(env.GITHUB_TOKEN ? { Authorization: `Bearer ${env.GITHUB_TOKEN}` } : {}),
                },
              }
            );
            if (response.status === 404) {
              res.statusCode = 404;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ data: null, meta: null, error: { code: 'user_not_found', message: 'Pengguna GitHub tidak ditemukan.' } }));
              return;
            }
            if (response.status === 403 || response.status === 429) {
              res.statusCode = 429;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ data: null, meta: null, error: { code: 'rate_limit', message: 'Batas permintaan GitHub telah tercapai.' } }));
              return;
            }
            if (!response.ok) {
              res.statusCode = 502;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ data: null, meta: null, error: { code: 'github_upstream', message: 'GitHub tidak dapat dihubungi.' } }));
              return;
            }
            const pageItems = await response.json();
            if (!Array.isArray(pageItems)) throw new Error('Invalid GitHub response');
            repositories.push(...pageItems);
            hasNext = Boolean(response.headers.get('link')?.includes('rel="next"'));
            page += 1;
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

          const languages: Record<string, number> = {};
          let stars = 0;
          let forks = 0;
          normalized.forEach((repo) => {
            stars += repo.stargazersCount || 0;
            forks += repo.forksCount || 0;
            if (repo.language) languages[repo.language] = (languages[repo.language] || 0) + 1;
          });

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify({
            data: normalized,
            meta: {
              username,
              cache: requestUrl.searchParams.get('refresh') === '1' ? 'refresh' : 'miss',
              fromCache: false,
              syncedAt: new Date().toISOString(),
              totalRepositories: normalized.length,
              totalStars: stars,
              totalForks: forks,
              languages,
            },
            error: null,
          }));
        } catch {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ data: null, meta: null, error: { code: 'github_network', message: 'Koneksi GitHub gagal atau kehabisan waktu.' } }));
        }
      });
    },
  };

  return {
    plugins: [
      react(),
      tailwindcss(),
      githubApiPlugin,
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
