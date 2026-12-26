import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterAndSortProjects,
  filterPaletteItems,
  getAvailableLanguages,
  MESSAGE_MAX_LENGTH,
  parseTerminalCommand,
  resolveRoute,
  validateContactForm,
} from './portfolioLogic';
import type { ProjectEntry } from '../types/portfolio';

const sampleProjects: ProjectEntry[] = [
  {
    slug: 'alpha-watcher',
    name: 'Alpha Watcher',
    category: 'Otomasi',
    language: 'Python',
    secondaryLanguages: ['Bash'],
    shortDescription: 'Memantau folder dan merapikan unduhan.',
    status: 'Konsep',
    isSample: true,
    updatedAt: '2026-10-01T00:00:00Z',
    createdAt: '2026-01-15T00:00:00Z',
    stars: 4,
    forks: 1,
    visualVariant: 'watcher',
  },
  {
    slug: 'beta-ui',
    name: 'Beta UI',
    category: 'Web',
    language: 'TypeScript',
    secondaryLanguages: ['CSS'],
    shortDescription: 'Eksperimen komponen minimalis dengan React.',
    status: 'Proyek Belajar',
    isSample: true,
    updatedAt: '2026-11-10T00:00:00Z',
    createdAt: '2026-05-20T00:00:00Z',
    stars: 9,
    forks: 3,
    visualVariant: 'media-web',
  },
  {
    slug: 'gamma-adb',
    name: 'Gamma ADB',
    category: 'Sistem & Utilitas',
    language: 'Python',
    secondaryLanguages: ['ADB'],
    shortDescription: 'Alat bantu desktop untuk Android Debug Bridge.',
    status: 'Konsep',
    isSample: true,
    updatedAt: '2026-08-05T00:00:00Z',
    createdAt: '2026-07-01T00:00:00Z',
    stars: null,
    forks: null,
    visualVariant: 'adb',
  },
];

test('resolveRoute handles root, dedicated section routes, project detail, privacy, handoff, and 404', () => {
  assert.deepEqual(resolveRoute('/'), { type: 'landing' });
  assert.deepEqual(resolveRoute('/home'), { type: 'home' });
  assert.deepEqual(resolveRoute('/home/'), { type: 'home' });
  assert.deepEqual(resolveRoute('/about'), { type: 'about' });
  assert.deepEqual(resolveRoute('/about/'), { type: 'about' });
  assert.deepEqual(resolveRoute('/skills'), { type: 'skills' });
  assert.deepEqual(resolveRoute('/projects'), { type: 'projects' });
  assert.deepEqual(resolveRoute('/github'), { type: 'github' });
  assert.deepEqual(resolveRoute('/experience'), { type: 'experience' });
  assert.deepEqual(resolveRoute('/learning'), { type: 'learning' });
  assert.deepEqual(resolveRoute('/terminal'), { type: 'terminal' });
  assert.deepEqual(resolveRoute('/contact'), { type: 'contact' });
  assert.deepEqual(resolveRoute('/privacy/'), { type: 'privacy' });
  assert.deepEqual(resolveRoute('/handoff'), { type: 'handoff' });
  assert.deepEqual(resolveRoute('/projects/alpha-watcher'), {
    type: 'project',
    slug: 'alpha-watcher',
  });
  assert.deepEqual(resolveRoute('/does-not-exist'), {
    type: 'not-found',
    path: '/does-not-exist',
  });
  assert.deepEqual(resolveRoute('/projects/a/b'), {
    type: 'not-found',
    path: '/projects/a/b',
  });
});

test('getAvailableLanguages returns sorted unique languages prefixed with Semua', () => {
  assert.deepEqual(getAvailableLanguages(sampleProjects), [
    'Semua',
    'Python',
    'TypeScript',
  ]);
});

test('filterAndSortProjects filters by category, language, search, and sorts accurately', () => {
  const pythonOnly = filterAndSortProjects(sampleProjects, {
    category: 'Semua',
    language: 'Python',
    sort: 'alpha',
  });
  assert.deepEqual(
    pythonOnly.map((p) => p.slug),
    ['alpha-watcher', 'gamma-adb']
  );

  const byUpdated = filterAndSortProjects(sampleProjects, {
    category: 'Semua',
    language: 'Semua',
    sort: 'updated',
  });
  assert.equal(byUpdated[0].slug, 'beta-ui');

  const byStars = filterAndSortProjects(sampleProjects, {
    category: 'Semua',
    language: 'Semua',
    sort: 'stars',
  });
  assert.deepEqual(
    byStars.map((p) => p.slug),
    ['beta-ui', 'alpha-watcher', 'gamma-adb']
  );

  const empty = filterAndSortProjects(sampleProjects, {
    category: 'Editorial',
    language: 'Semua',
    sort: 'alpha',
  });
  assert.equal(empty.length, 0);
});

test('parseTerminalCommand only allows safe internal commands and rejects shell commands', () => {
  assert.equal(parseTerminalCommand('clear').kind, 'clear');

  const helpRes = parseTerminalCommand('  HELP ');
  assert.equal(helpRes.kind, 'output');
  assert.equal(helpRes.isError, undefined);

  const aboutRes = parseTerminalCommand('about');
  assert.equal(aboutRes.kind, 'output');
  assert.equal(aboutRes.navigateTo, 'about');

  const unsafeRes = parseTerminalCommand('rm -rf /');
  assert.equal(unsafeRes.kind, 'output');
  assert.equal(unsafeRes.isError, true);
});

test('validateContactForm validates required fields, email format, and message bounds', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Pendek',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const tooLong = validateContactForm({
    name: 'Arya',
    email: 'arya@example.com',
    subject: 'Halo',
    message: 'a'.repeat(MESSAGE_MAX_LENGTH + 5),
  });
  assert.ok(tooLong.message);

  const valid = validateContactForm({
    name: 'Budi',
    email: 'budi@example.com',
    subject: 'Pertanyaan kolaborasi',
    message: 'Halo Muhammad Arya, saya ingin berdiskusi tentang proyek open source.',
  });
  assert.deepEqual(valid, {});
});

test('filterPaletteItems matches label, group, and keywords', () => {
  const items = [
    { id: '1', label: 'Buka Proyek', group: 'Navigasi' as const, keywords: ['karya'], action: () => {} },
    { id: '2', label: 'Ubah Tema', group: 'Aksi' as const, keywords: ['gelap', 'terang'], action: () => {} },
  ];
  assert.equal(filterPaletteItems(items, 'gelap').length, 1);
  assert.equal(filterPaletteItems(items, 'karya')[0].id, '1');
  assert.equal(filterPaletteItems(items, 'tidakada').length, 0);
});
