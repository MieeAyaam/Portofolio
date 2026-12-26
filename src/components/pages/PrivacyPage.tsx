import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

interface PrivacyPageProps {
  onBackHome: () => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onBackHome }) => {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Portofolio</span>
        </button>

        <article className="typeset typeset-docs max-w-[68ch]">
          <h1>Kebijakan Privasi</h1>
          <p className="font-mono text-xs text-[var(--text-muted)] mt-2">
            Terakhir diperbarui · 2026
          </p>

          <hr />

          <h2>1. Pengelolaan Data Lokal</h2>
          <p>
            Portofolio ini berjalan langsung di browser Anda dan tidak mengirim data analitik maupun informasi pribadi ke server pelacak pihak ketiga. Preferensi tema tampilan (<code>dark</code> atau <code>light</code>) disimpan secara lokal di <code>localStorage</code> semata-mata untuk mengingat pilihan Anda.
          </p>

          <h2>2. Pengiriman Formulir Kontak</h2>
          <p>
            Formulir kontak membuka aplikasi email pengunjung. Nama, alamat email, subjek, dan pesan diproses oleh aplikasi email yang dipilih pengunjung, bukan disimpan atau dikirim melalui server website ini. Isi pesan hanya digunakan untuk keperluan balasan komunikasi.
          </p>

          <h2>3. Tautan Eksternal &amp; Data GitHub</h2>
          <p>
            Tautan menuju GitHub atau profil sosial akan mengarah ke luar situs ini dan mengikuti kebijakan privasi masing-masing layanan. Data publik GitHub, saat diintegrasikan, akan diambil tanpa menampilkan token akses pribadi di sisi browser.
          </p>

          <h2>4. Kontak</h2>
          <p>
            Untuk pertanyaan terkait privasi, silakan hubungi <code>{PROFILE.emailPlaceholder}</code>.
          </p>
        </article>
      </div>
    </div>
  );
};
