import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  HANDOFF_ASSETS,
  HANDOFF_COMPONENTS,
  HANDOFF_DESIGN_TOKENS,
  HANDOFF_INTERACTIONS,
  HANDOFF_RESPONSIVE_RULES,
  PROFILE,
} from '../../data/portfolioData';

interface HandoffPageProps {
  onBackHome: () => void;
}

type HandoffTab =
  | 'tokens'
  | 'components'
  | 'interactions'
  | 'assets'
  | 'responsive'
  | 'notes';

const TABS: Array<{ id: HandoffTab; label: string }> = [
  { id: 'tokens', label: 'Token Desain' },
  { id: 'components', label: 'Daftar Komponen' },
  { id: 'interactions', label: 'Interaksi' },
  { id: 'assets', label: 'Aset' },
  { id: 'responsive', label: 'Responsif' },
  { id: 'notes', label: 'Aksesibilitas & Catatan Teknis' },
];

export const HandoffPage: React.FC<HandoffPageProps> = ({ onBackHome }) => {
  const [activeTab, setActiveTab] = useState<HandoffTab>('tokens');

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Portofolio</span>
        </button>

        <header className="pb-8 border-b border-[var(--border)]">
          <p className="text-xs font-mono text-[var(--primary)] mb-2">
            Spesifikasi Serah Terima Desain · PRD §12
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Panduan Desain Portofolio {PROFILE.displayName}
          </h1>
          <p className="mt-3 text-[15px] sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Dokumentasi referensi yang mencakup token warna, tipografi, kontrak komponen, status interaksi, aset, breakpoint responsif, serta panduan aksesibilitas.
          </p>
        </header>

        {/* Tab Navigation */}
        <div
          role="tablist"
          aria-label="Bagian spesifikasi serah terima"
          className="mt-8 flex flex-wrap gap-1.5 pb-6 border-b border-[var(--border-subtle)]"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`h-9 px-3.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--on-primary)]'
                    : 'bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        <div className="mt-8">
          {activeTab === 'tokens' && (
            <div className="space-y-8">
              <div className="overflow-x-auto rounded-2xl surface-card">
                <table className="w-full text-left text-sm min-w-[600px]">
                  <thead className="border-b border-[var(--border-strong)] bg-[var(--surface-elevated)] text-xs font-mono text-[var(--text-primary)]">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Token</th>
                      <th className="px-4 py-3 font-semibold">Terang (Bawaan)</th>
                      <th className="px-4 py-3 font-semibold">Mode Gelap</th>
                      <th className="px-4 py-3 font-semibold">Penggunaan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {HANDOFF_DESIGN_TOKENS.map((row) => (
                      <tr key={row.token}>
                        <td className="px-4 py-3 font-mono text-xs text-[var(--text-primary)]">
                          {row.token}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">
                          <span
                            className="inline-block w-3.5 h-3.5 rounded-sm border border-[var(--border)] align-middle mr-2"
                            style={{ backgroundColor: row.light }}
                            aria-hidden="true"
                          />
                          {row.light}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">
                          <span
                            className="inline-block w-3.5 h-3.5 rounded-sm border border-[var(--border)] align-middle mr-2"
                            style={{ backgroundColor: row.dark }}
                            aria-hidden="true"
                          />
                          {row.dark}
                        </td>
                        <td className="px-4 py-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                          {row.usage}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <h2 className="text-sm font-semibold text-[var(--text-primary)]">Tipografi</h2>
                  <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                    Sistem tipografi editorial memadukan Fraunces (display &amp; tajuk), Plus Jakarta Sans (teks isi &amp; UI), dan IBM Plex Mono (kode, terminal, serta angka tabular).
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <h2 className="text-sm font-semibold text-[var(--text-primary)]">Radius &amp; Elevasi</h2>
                  <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                    Kontrol: 8px–12px (rounded-lg/xl). Kartu: 16px (rounded-2xl). Elevasi menggunakan garis halus arsitektural 1px dengan bayangan lembut agar tetap bersih dan tenang.
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <h2 className="text-sm font-semibold text-[var(--text-primary)]">Anggaran Gerak</h2>
                  <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                    Transisi selesai dalam 150–200ms memakai cubic-bezier(0.16, 1, 0.3, 1). Hanya menganimasikan opacity/transform. Media query prefers-reduced-motion menonaktifkan animasi secara global.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'components' && (
            <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              <table className="w-full text-left text-sm min-w-[640px]">
                <thead className="border-b border-[var(--border)] text-xs font-mono text-[var(--text-muted)]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Komponen</th>
                    <th className="px-4 py-3 font-medium">Tanggung Jawab</th>
                    <th className="px-4 py-3 font-medium">Status Utama</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {HANDOFF_COMPONENTS.map((comp) => (
                    <tr key={comp.name}>
                      <td className="px-4 py-3 font-mono text-xs font-medium text-[var(--primary)] whitespace-nowrap">
                        {comp.name}
                      </td>
                      <td className="px-4 py-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                        {comp.responsibility}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-[var(--text-muted)]">
                        {comp.states}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'interactions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {HANDOFF_INTERACTIONS.map((item) => (
                <article
                  key={item.feature}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <h2 className="text-base font-semibold text-[var(--text-primary)]">
                    {item.feature}
                  </h2>
                  <p className="mt-2 text-xs font-mono text-[var(--primary)]">
                    Pemicu: {item.trigger}
                  </p>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.behavior}
                  </p>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'assets' && (
            <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              <table className="w-full text-left text-sm min-w-[600px]">
                <thead className="border-b border-[var(--border)] text-xs font-mono text-[var(--text-muted)]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Slot Aset</th>
                    <th className="px-4 py-3 font-medium">Format</th>
                    <th className="px-4 py-3 font-medium">Rasio Aspek</th>
                    <th className="px-4 py-3 font-medium">Perilaku Cadangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {HANDOFF_ASSETS.map((row) => (
                    <tr key={row.asset}>
                      <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                        {row.asset}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">
                        {row.format}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">
                        {row.ratio}
                      </td>
                      <td className="px-4 py-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                        {row.fallback}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'responsive' && (
            <div className="space-y-4">
              {HANDOFF_RESPONSIVE_RULES.map((rule) => (
                <div
                  key={rule.breakpoint}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8"
                >
                  <p className="font-mono text-xs font-medium text-[var(--primary)] md:w-56 shrink-0">
                    {rule.breakpoint}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {rule.layout}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                  Checklist Aksesibilitas
                </h2>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)] list-disc pl-5">
                  <li>Garis fokus (focus-visible) yang jelas menggunakan --primary pada seluruh kontrol interaktif.</li>
                  <li>Semua input formulir memasangkan label terlihat, tanda wajib, aria-invalid, serta pesan galat aria-describedby.</li>
                  <li>Penanda semantik (&lt;header&gt;, &lt;nav&gt;, &lt;main&gt;, &lt;footer&gt;) dan hierarki tajuk yang logis.</li>
                  <li>Warna tidak pernah menjadi satu-satunya penanda status (selalu dipadukan dengan ikon dan teks).</li>
                  <li>Target sentuh seluler memenuhi tinggi minimal 40–44px; tinggi header tetap di bawah 15% tinggi layar.</li>
                  <li>Animasi menghormati preferensi prefers-reduced-motion.</li>
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                  Catatan Teknis Implementasi
                </h2>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)] list-disc pl-5">
                  <li>Ganti nama pengguna GitHub contoh dan ambil daftar repositori publik dari server-side agar tidak mengekspos token.</li>
                  <li>Tampilkan grafik kontribusi hanya ketika data kontribusi GraphQL tersedia; pertahankan status kosong yang jujur jika belum ada.</li>
                  <li>Formulir kontak membuka aplikasi email pengunjung melalui tautan mailto tanpa menyimpan atau mengirim data ke server.</li>
                  <li>Pastikan izin penayangan nama sekolah (MA Plus Abu Hurairah) sebelum mengganti penanda Pendidikan.</li>
                  <li>Pertahankan InteractiveTerminal dengan daftar perintah yang ketat — jangan pernah meneruskan input pengguna ke eksekusi shell.</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
