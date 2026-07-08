'use client';

import { useState, useEffect } from 'react';
import {
  Activity,
  Globe,
  Server,
  Clock,
  Keyboard,
  Github,
  FileText,
  HelpCircle,
  ChevronUp,
} from 'lucide-react';

/* ─── System status indicator with pulse ─────────────────────── */
function SystemStatusPulse() {
  return (
    <div className="flex items-center gap-2">
      <span className="relative flex h-2 w-2">
        <span
          className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
          style={{ background: 'var(--morus-emerald)' }}
        />
        <span
          className="relative inline-flex h-2 w-2 rounded-full"
          style={{ background: 'var(--morus-emerald)' }}
        />
      </span>
      <span
        className="text-[11px] font-medium"
        style={{ color: 'var(--foreground-secondary)' }}
      >
        Todos os sistemas operacionais
      </span>
    </div>
  );
}

/* ─── Live clock ─────────────────────────────────────────────── */
function LiveClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className="flex items-center gap-1.5 tabular-nums"
      style={{ color: 'var(--foreground-tertiary)' }}
    >
      <Clock size={11} strokeWidth={1.8} />
      {time}
    </span>
  );
}

/* ─── Footer link helper ─────────────────────────────────────── */
function FooterLink({
  icon: Icon,
  label,
  onClick,
}: {
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 text-[11px] font-medium transition-colors duration-150 hover:text-foreground"
      style={{ color: 'var(--foreground-tertiary)' }}
    >
      <Icon size={11} strokeWidth={1.8} />
      {label}
    </button>
  );
}

/* ─── Main footer ────────────────────────────────────────────── */
export function MorusFooter() {
  const [latency, setLatency] = useState(42);
  const [region] = useState('São Paulo · BR');

  // Simulate live latency updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(38 + Math.floor(Math.random() * 12));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer
      className="mt-auto shrink-0 border-t"
      style={{
        borderColor: 'var(--morus-border)',
        background:
          'color-mix(in srgb, var(--background) 92%, transparent)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-3 px-6 py-3 sm:flex-row sm:justify-between sm:gap-4">
        {/* Left — System status + version */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <SystemStatusPulse />

          <div
            className="hidden h-3 w-px sm:block"
            style={{ background: 'var(--morus-border)' }}
          />

          <span
            className="flex items-center gap-1.5 text-[11px] tabular-nums"
            style={{ color: 'var(--foreground-tertiary)' }}
          >
            <Server size={11} strokeWidth={1.8} />
            {latency}ms
          </span>

          <span
            className="hidden items-center gap-1.5 text-[11px] sm:flex"
            style={{ color: 'var(--foreground-tertiary)' }}
          >
            <Globe size={11} strokeWidth={1.8} />
            {region}
          </span>

          <span
            className="hidden text-[11px] sm:inline"
            style={{ color: 'var(--foreground-tertiary)' }}
          >
            v2.4.1 · build 8472
          </span>
        </div>

        {/* Right — Links + clock */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <LiveClock />

          <div
            className="hidden h-3 w-px sm:block"
            style={{ background: 'var(--morus-border)' }}
          />

          <FooterLink icon={FileText} label="Docs" />
          <FooterLink icon={Activity} label="API Status" />
          <FooterLink icon={Github} label="Changelog" />
          <FooterLink icon={HelpCircle} label="Ajuda" />

          <div
            className="hidden h-3 w-px sm:block"
            style={{ background: 'var(--morus-border)' }}
          />

          <span
            className="hidden items-center gap-1.5 text-[11px] sm:flex"
            style={{ color: 'var(--foreground-tertiary)' }}
          >
            <Keyboard size={11} strokeWidth={1.8} />
            Pressione{' '}
            <kbd
              className="rounded px-1.5 py-0.5 font-mono text-[10px] leading-none"
              style={{
                background: 'var(--morus-surface)',
                border: '1px solid var(--morus-border)',
                color: 'var(--foreground-secondary)',
              }}
            >
              ?
            </kbd>
            para atalhos
          </span>
        </div>
      </div>

      {/* Subtle gradient accent line */}
      <div
        className="h-px w-full opacity-50"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.3), transparent)',
        }}
      />
    </footer>
  );
}

/* ─── Back to top button (floating, appears on scroll) ───────── */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Listen to scroll on the main scroll container (window)
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Voltar ao topo"
      className="fixed bottom-6 right-6 z-30 flex h-10 w-10 items-center justify-center rounded-full border shadow-lg transition-all duration-200 hover:scale-105"
      style={{
        background: 'var(--card)',
        borderColor: 'var(--morus-border)',
        color: 'var(--foreground-secondary)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
      }}
    >
      <ChevronUp size={18} strokeWidth={2} />
    </button>
  );
}
