import React, { useState } from 'react';
import {
  Copy,
  Github,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import {
  MESSAGE_MAX_LENGTH,
  validateContactForm,
} from '../../utils/portfolioLogic';
import FadeContent from '../ui/FadeContent';
import type {
  ContactFormErrors,
  ContactFormValues,
} from '../../types/portfolio';

interface ContactSectionProps {
  onNotify: (tone: 'success' | 'error' | 'info', title: string, description?: string) => void;
  onCopyEmail: () => void;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  onNotify,
  onCopyEmail,
}) => {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitState, setSubmitState] = useState<'idle' | 'ready'>('idle');

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (touched[field]) {
      const nextErrors = validateContactForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
    if (submitState === 'ready') {
      setSubmitState('idle');
    }
  };

  const handleBlur = (field: keyof ContactFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateContactForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    const validation = validateContactForm(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      onNotify('error', 'Harap periksa kembali kolom yang ditandai.');
      return;
    }

    const recipient = PROFILE.emailPlaceholder;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(recipient)) {
      onNotify('error', 'Alamat penerima belum dikonfigurasi');
      return;
    }

    const subject = encodeURIComponent(`[Portofolio] ${values.subject.trim()}`);
    const body = encodeURIComponent(
      `Nama: ${values.name.trim()}\nEmail pengirim: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    setSubmitState('ready');
    onNotify('success', 'Aplikasi email dibuka', 'Tinjau dan kirim pesan dari akun email Anda.');
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const messageCount = values.message.length;
  const isOverLimit = messageCount > MESSAGE_MAX_LENGTH;

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <FadeContent
          trigger="mount"
          effect="fade"
          blur={4}
          duration={0.6}
          stagger={0.1}
          ease="power2.out"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
        >
          {/* Contact Channels Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Kanal Langsung
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Terbuka untuk kolaborasi belajar, proyek software, dan diskusi teknis yang membangun.
              </p>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-[var(--text-muted)]">Email</p>
                  <p className="text-sm font-mono text-[var(--text-primary)] truncate mt-0.5">
                    {PROFILE.emailPlaceholder}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="btn-stone inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-semibold shrink-0 cursor-pointer"
                  aria-label="Salin alamat email"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Salin</span>
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-[var(--text-muted)]">GitHub</p>
                  <p className="text-sm font-mono text-[var(--text-primary)] truncate mt-0.5">
                    {PROFILE.githubUsername}
                  </p>
                </div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-stone inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-semibold shrink-0"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Buka</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <p className="text-xs text-[var(--text-secondary)]">
                Tombol berikut membuka aplikasi email bawaan Anda. Pesan dikirim menggunakan akun email pengunjung.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Nama <span className="text-[var(--error)]" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Nama lengkap Anda"
                    className={`w-full h-11 px-3.5 rounded-xl border bg-[var(--surface)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                      errors.name
                        ? 'border-[var(--error)] focus:border-[var(--error)]'
                        : 'border-[var(--border-strong)] focus:border-[var(--primary)]'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-[var(--error)]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Email <span className="text-[var(--error)]" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="nama@contoh.com"
                    className={`w-full h-11 px-3.5 rounded-xl border bg-[var(--surface)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-[var(--error)] focus:border-[var(--error)]'
                        : 'border-[var(--border-strong)] focus:border-[var(--primary)]'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-[var(--error)]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Subjek <span className="text-[var(--error)]" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  onBlur={() => handleBlur('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Kolaborasi proyek, pertanyaan, atau masukan"
                  className={`w-full h-11 px-3.5 rounded-xl border bg-[var(--surface)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                    errors.subject
                      ? 'border-[var(--error)] focus:border-[var(--error)]'
                      : 'border-[var(--border-strong)] focus:border-[var(--primary)]'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-[var(--error)]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Pesan <span className="text-[var(--error)]" aria-hidden="true">*</span>
                  </label>
                  <span
                    className={`text-xs font-mono tabular-nums ${
                      isOverLimit ? 'text-[var(--error)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {messageCount} / {MESSAGE_MAX_LENGTH}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tulis pesan Anda di sini (minimal 10 karakter)..."
                  className={`w-full px-3.5 py-2.5 rounded-xl border bg-[var(--surface)] text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors resize-y ${
                    errors.message
                      ? 'border-[var(--error)] focus:border-[var(--error)]'
                      : 'border-[var(--border-strong)] focus:border-[var(--primary)]'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-[var(--error)]">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                <p className="text-xs text-[var(--text-muted)]">
                  Kolom bertanda <span className="text-[var(--error)]">*</span> wajib diisi.
                </p>
                <button
                  type="submit"
                  disabled={false}
                  className="btn-ink inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl text-sm font-bold disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    Buka Email & Kirim
                  </span>
                </button>
              </div>
            </form>
          </div>
        </FadeContent>
      </div>
    </section>
  );
};
