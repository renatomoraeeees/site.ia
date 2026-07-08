'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Keyboard,
  Search,
  LayoutDashboard,
  UserPlus,
  PanelLeft,
  Sun,
  CornerDownLeft,
  ArrowUp,
  ArrowDown,
  X,
  type LucideIcon,
} from 'lucide-react';

// ─── Types ──────────────────────────────────────────────────────────────────
interface ShortcutRow {
  label: string;
  keys: string[];
  icon?: LucideIcon;
}

interface ShortcutSection {
  title: string;
  rows: ShortcutRow[];
}

// ─── Shortcut definitions ───────────────────────────────────────────────────
const SECTIONS: ShortcutSection[] = [
  {
    title: 'Navegação',
    rows: [
      { label: 'Abrir busca', keys: ['⌘', 'K'], icon: Search },
      { label: 'Command Center', keys: ['⌘', '1'], icon: LayoutDashboard },
      { label: 'Busca de Agente', keys: ['⌘', '2'], icon: Search },
      { label: 'Entrada Manual', keys: ['⌘', '3'], icon: UserPlus },
      { label: 'Fechar dialog / paleta', keys: ['Esc'], icon: X },
    ],
  },
  {
    title: 'Ações',
    rows: [
      { label: 'Abrir esta ajuda', keys: ['?'], icon: Keyboard },
      { label: 'Novo cadastro', keys: ['N'], icon: UserPlus },
      { label: 'Alternar sidebar', keys: ['B'], icon: PanelLeft },
      { label: 'Alternar tema', keys: ['T'], icon: Sun },
    ],
  },
  {
    title: 'Tabela',
    rows: [
      { label: 'Navegar itens', keys: ['↑', '↓'], icon: ArrowDown },
      { label: 'Selecionar', keys: ['↵'], icon: CornerDownLeft },
      { label: 'Selecionar tudo', keys: ['⌘', 'A'] },
    ],
  },
];

// ─── Keyboard shortcut badge ────────────────────────────────────────────────
function KbdBadge({ children }: { children: React.ReactNode }) {
  return (
    <kbd
      className="inline-flex min-w-[22px] items-center justify-center rounded px-1.5 py-0.5 font-mono text-[11px] leading-none"
      style={{
        background: 'var(--morus-surface)',
        border: '1px solid var(--morus-border)',
        color: 'var(--foreground-secondary)',
      }}
    >
      {children}
    </kbd>
  );
}

// ─── Shortcut row ───────────────────────────────────────────────────────────
function ShortcutRowItem({ row }: { row: ShortcutRow }) {
  const Icon = row.icon;
  return (
    <div
      className="flex items-center justify-between gap-3 px-5 py-2 transition-colors duration-100"
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--morus-surface-hover)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      <div className="flex items-center gap-2.5">
        {Icon && (
          <Icon
            size={14}
            strokeWidth={2}
            className="shrink-0"
            style={{ color: 'var(--muted-foreground)' }}
          />
        )}
        <span
          className="text-[13px]"
          style={{ color: 'var(--foreground-secondary)' }}
        >
          {row.label}
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {row.keys.map((key, i) => (
          <KbdBadge key={i}>{key}</KbdBadge>
        ))}
      </div>
    </div>
  );
}

// ─── Main component ─────────────────────────────────────────────────────────
export function KeyboardShortcutsDialog() {
  const [open, setOpen] = useState(false);

  // ── Global `?` listener ──
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.shiftKey && e.key === '?') {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        const isEditable =
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          target?.isContentEditable === true;

        if (isEditable) {
          // Allow typing ? in inputs — don't toggle
          return;
        }

        e.preventDefault();
        setOpen((prev) => !prev);
      }
    },
    [],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton
        className="gap-0 overflow-hidden p-0 sm:max-w-[520px]"
        style={{
          backgroundColor: 'var(--card)',
          border: '1px solid var(--morus-border)',
          borderRadius: 12,
          boxShadow:
            '0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
        }}
      >
        {/* ── Header ── */}
        <DialogHeader
          className="gap-1 px-5 py-4"
          style={{ borderBottom: '1px solid var(--morus-border)' }}
        >
          <DialogTitle
            className="flex items-center gap-2 text-[15px] font-semibold"
            style={{ color: 'var(--foreground)' }}
          >
            <Keyboard
              size={16}
              strokeWidth={2}
              style={{ color: 'var(--morus-emerald)' }}
            />
            Atalhos do Teclado
          </DialogTitle>
          <DialogDescription
            className="text-[12px]"
            style={{ color: 'var(--muted-foreground)' }}
          >
            Use os atalhos abaixo para navegar mais rápido pela plataforma.
          </DialogDescription>
        </DialogHeader>

        {/* ── Body: sections ── */}
        <div className="scrollbar-hide max-h-[60vh] overflow-y-auto py-2">
          {SECTIONS.map((section) => (
            <div key={section.title} className="py-1">
              {/* Section label */}
              <div
                className="px-5 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--foreground-tertiary)' }}
              >
                {section.title}
              </div>
              {/* Rows */}
              <div>
                {section.rows.map((row, i) => (
                  <ShortcutRowItem key={`${section.title}-${i}`} row={row} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Footer hint ── */}
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{
            borderTop: '1px solid var(--morus-border)',
            backgroundColor: 'var(--morus-surface)',
          }}
        >
          <span
            className="text-[11px]"
            style={{ color: 'var(--muted-foreground)' }}
          >
            Pressione{' '}
            <kbd
              className="mx-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded px-1 font-mono text-[10px]"
              style={{
                background: 'var(--morus-surface-hover)',
                border: '1px solid var(--morus-border)',
                color: 'var(--foreground-secondary)',
              }}
            >
              ?
            </kbd>{' '}
            a qualquer momento para abrir esta ajuda.
          </span>
          <kbd
            className="inline-flex h-[18px] min-w-[36px] items-center justify-center rounded px-1.5 font-mono text-[10px]"
            style={{
              background: 'var(--morus-surface-hover)',
              border: '1px solid var(--morus-border)',
              color: 'var(--foreground-tertiary)',
            }}
          >
            Esc
          </kbd>
        </div>
      </DialogContent>
    </Dialog>
  );
}
