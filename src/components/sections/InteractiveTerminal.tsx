import React, { useRef, useState } from 'react';
import { CornerDownLeft } from 'lucide-react';
import { parseTerminalCommand } from '../../utils/portfolioLogic';

interface TerminalEntry {
  id: string;
  command: string;
  lines: string[];
  isError?: boolean;
}

interface InteractiveTerminalProps {
  onNavigatePath: (path: string) => void;
}

const QUICK_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'github',
  'contact',
  'clear',
];

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  onNavigatePath,
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 'init-1',
      command: 'help',
      lines: [
        'Selamat datang di navigator portofolio interaktif Muhammad Arya.',
        'Perintah yang diizinkan: help, about, skills, projects, github, contact, clear.',
        'Menjalankan perintah navigasi akan membuka halamannya (mis. /about).',
        'Tidak ada perintah shell atau sistem operasi yang dijalankan.',
      ],
    },
  ]);
  const [commandLog, setCommandLog] = useState<string[]>([]);
  const [cursorIndex, setCursorIndex] = useState<number>(-1);
  const outputRef = useRef<HTMLDivElement>(null);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const result = parseTerminalCommand(trimmed);

    if (result.kind === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const entry: TerminalEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      command: trimmed || '(kosong)',
      lines: result.lines,
      isError: result.isError,
    };

    setHistory((prev) => [...prev, entry]);
    if (trimmed) {
      setCommandLog((prev) => [trimmed, ...prev].slice(0, 20));
    }
    setCursorIndex(-1);
    setInput('');

    window.requestAnimationFrame(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    });

    if (result.navigateTo) {
      const targetPath = `/${result.navigateTo}`;
      window.setTimeout(() => {
        onNavigatePath(targetPath);
      }, 360);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      if (commandLog.length === 0) return;
      e.preventDefault();
      const next = Math.min(cursorIndex + 1, commandLog.length - 1);
      setCursorIndex(next);
      setInput(commandLog[next]);
    } else if (e.key === 'ArrowDown') {
      if (cursorIndex <= 0) {
        setCursorIndex(-1);
        setInput('');
        return;
      }
      e.preventDefault();
      const next = cursorIndex - 1;
      setCursorIndex(next);
      setInput(commandLog[next]);
    }
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <div className="surface-card rounded-2xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface-elevated)] flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
              navigator-portofolio · daftar perintah aman
            </span>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Perintah cepat terminal">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="px-2.5 py-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-[11px] font-medium text-[var(--text-primary)] hover:bg-[var(--primary)] hover:border-[var(--primary)] hover:text-[var(--on-primary)] transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={outputRef}
            className="p-5 sm:p-7 min-h-[260px] max-h-[420px] overflow-y-auto font-mono text-xs sm:text-[13px] space-y-4"
            aria-live="polite"
            aria-label="Keluaran terminal"
          >
            {history.length === 0 ? (
              <p className="text-[var(--text-muted)]">
                Riwayat dibersihkan. Ketik &quot;help&quot; atau klik perintah cepat di atas.
              </p>
            ) : (
              history.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  <p className="text-[var(--text-primary)]">
                    <span className="text-[var(--primary)] mr-2">$</span>
                    <span>{entry.command}</span>
                  </p>
                  <div
                    className={`pl-4 space-y-0.5 leading-relaxed ${
                      entry.isError
                        ? 'text-[var(--error)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {entry.lines.map((line, idx) => (
                      <p key={idx} className="whitespace-pre-wrap break-words">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-[var(--border)] px-5 sm:px-7 py-3.5 flex items-center gap-2.5 bg-[var(--surface-elevated)]/60"
          >
            <label htmlFor="terminal-input" className="sr-only">
              Masukkan perintah internal portofolio
            </label>
            <span className="font-mono text-sm font-bold text-[var(--text-primary)] shrink-0" aria-hidden="true">
              $
            </span>
            <input
              id="terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              spellCheck={false}
              placeholder="Ketik help, about, skills, projects, github, contact, atau clear..."
              className="flex-1 min-w-0 bg-transparent font-mono text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none py-1.5"
            />
            <button
              type="submit"
              className="btn-ink inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Jalankan perintah"
            >
              <span>Jalankan</span>
              <CornerDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
