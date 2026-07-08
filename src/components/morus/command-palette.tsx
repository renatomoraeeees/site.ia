'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore, NAV_ITEMS, type ModuleId } from '@/lib/store';
import {
  Search,
  ArrowRight,
  UserPlus,
  Upload,
  Clock,
  SearchX,
  LayoutDashboard,
  UserMinus,
  XCircle,
  FileText,
  Zap,
  ArrowLeftRight,
  FileSearch,
  BarChart3,
  Database,
  Shield,
  Puzzle,
  ScrollText,
  Settings,
  type LucideIcon,
} from 'lucide-react';

// ─── Icon registry ───────────────────────────────────────────────────────────
const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  Search,
  UserPlus,
  ArrowLeftRight,
  UserMinus,
  XCircle,
  FileText,
  Zap,
  Upload,
  FileSearch,
  BarChart3,
  Database,
  Shield,
  Puzzle,
  ScrollText,
  Settings,
};

// ─── Data types ──────────────────────────────────────────────────────────────
interface CommandItem {
  id: string;
  label: string;
  icon: LucideIcon;
  shortcut?: string;
  section: 'modules' | 'actions' | 'recent';
  moduleId?: ModuleId;
}

// ─── Quick actions (hardcoded) ──────────────────────────────────────────────
const QUICK_ACTIONS: CommandItem[] = [
  {
    id: 'action-new-registration',
    label: 'Novo Cadastro',
    icon: UserPlus,
    section: 'actions',
    moduleId: 'manual-entry',
  },
  {
    id: 'action-search-agent',
    label: 'Buscar Agente',
    icon: Search,
    section: 'actions',
    moduleId: 'agent-search',
  },
  {
    id: 'action-import-batch',
    label: 'Importar Lote',
    icon: Upload,
    section: 'actions',
    moduleId: 'batch-import',
  },
];

// ─── Recent items (built dynamically from the store) ───────────────────────
// See `recentItems` inside the component — derived from `recentModules`.

const RECENT_MODULES_STORAGE_KEY = 'morus:recent-modules';

// ─── Animation config ────────────────────────────────────────────────────────
const SPRING_CONFIG = {
  type: 'spring' as const,
  stiffness: 500,
  damping: 32,
  mass: 0.8,
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.97, y: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.15,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: -4,
    transition: {
      duration: 0.1,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

// ─── Section labels ──────────────────────────────────────────────────────────
const SECTION_LABELS: Record<string, string> = {
  recent: 'Recentes',
  actions: 'Ações Rápidas',
  modules: 'Módulos',
};

// ─── Component ───────────────────────────────────────────────────────────────
export function CommandPalette() {
  const commandPaletteOpen = useAppStore((s) => s.commandPaletteOpen);
  const setCommandPaletteOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const navigateTo = useAppStore((s) => s.navigateTo);
  const recentModules = useAppStore((s) => s.recentModules);
  const setRecentModules = useAppStore((s) => s.setRecentModules);

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  // ── Build flat item list from NAV_ITEMS ──
  const moduleItems: CommandItem[] = useMemo(
    () =>
      NAV_ITEMS.map((item) => ({
        id: `module-${item.id}`,
        label: item.label,
        icon: ICON_MAP[item.icon] ?? LayoutDashboard,
        shortcut: item.shortcut,
        section: 'modules' as const,
        moduleId: item.id,
      })),
    [],
  );

  // ── Derive recent items from the store's recentModules ──
  const recentItems: CommandItem[] = useMemo(
    () =>
      recentModules
        .map((id): CommandItem | null => {
          const nav = NAV_ITEMS.find((n) => n.id === id);
          if (!nav) return null;
          return {
            id: `recent-${nav.id}`,
            label: nav.label,
            icon: ICON_MAP[nav.icon] ?? LayoutDashboard,
            shortcut: nav.shortcut,
            section: 'recent',
            moduleId: nav.id,
          };
        })
        .filter((item): item is CommandItem => item !== null),
    [recentModules],
  );

  // ── Hydrate recentModules from localStorage on mount ──
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(RECENT_MODULES_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      const valid = parsed.filter(
        (id): id is ModuleId =>
          typeof id === 'string' &&
          NAV_ITEMS.some((n) => n.id === (id as ModuleId)),
      );
      if (valid.length > 0) {
        setRecentModules(valid);
      }
    } catch {
      // ignore malformed / unavailable localStorage
    }
  }, []);

  // ── Persist recentModules to localStorage whenever it changes ──
  useEffect(() => {
    try {
      window.localStorage.setItem(
        RECENT_MODULES_STORAGE_KEY,
        JSON.stringify(recentModules),
      );
    } catch {
      // ignore persistence failures
    }
  }, [recentModules]);

  // ── Filter items ──
  const filteredItems = useMemo(() => {
    const q = query.toLowerCase().trim();
    const items: CommandItem[] = [];

    // Recentes only show when query is empty
    if (q === '') {
      items.push(...recentItems);
    }

    // Always show quick actions and modules (filtered)
    items.push(
      ...QUICK_ACTIONS.filter((a) => a.label.toLowerCase().includes(q)),
      ...moduleItems.filter((m) => m.label.toLowerCase().includes(q)),
    );

    return items;
  }, [query, moduleItems, recentItems]);

  // ── Grouped items for rendering ──
  const groupedItems = useMemo(() => {
    const groups: { section: string; items: CommandItem[] }[] = [];
    const order = ['recent', 'actions', 'modules'];
    const seen = new Set<string>();

    for (const sectionKey of order) {
      const items = filteredItems.filter((item) => item.section === sectionKey);
      if (items.length === 0) continue;
      // deduplicate by moduleId
      const unique: CommandItem[] = [];
      for (const item of items) {
        const key = item.moduleId ?? item.id;
        if (!seen.has(key)) {
          seen.add(key);
          unique.push(item);
        }
      }
      if (unique.length > 0) {
        groups.push({ section: sectionKey, items: unique });
      }
    }

    return groups;
  }, [filteredItems]);

  // ── Flat list for keyboard navigation (matches rendered order) ──
  const flatItems = useMemo(
    () => groupedItems.flatMap((g) => g.items),
    [groupedItems],
  );

  // ── Reset query/index the moment the palette opens ──
  // Using the "adjust state during render" pattern from the React docs
  // (https://react.dev/learn/you-might-not-need-an-effect#resetting-all-state-when-a-prop-changes)
  // avoids calling setState synchronously inside an effect.
  const [lastOpen, setLastOpen] = useState(commandPaletteOpen);
  if (commandPaletteOpen !== lastOpen) {
    setLastOpen(commandPaletteOpen);
    if (commandPaletteOpen) {
      setQuery('');
      setActiveIndex(0);
    }
  }

  // ── Focus the input shortly after opening ──
  useEffect(() => {
    if (commandPaletteOpen) {
      // Focus input after a tiny frame so animation doesn't steal focus
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [commandPaletteOpen]);

  // ── Derived safe active index (clamped) ──
  const safeActiveIndex =
    flatItems.length === 0
      ? -1
      : Math.min(activeIndex, flatItems.length - 1);

  // ── Scroll active item into view ──
  useEffect(() => {
    const el = itemRefs.current.get(safeActiveIndex);
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [safeActiveIndex]);

  // ── Global ⌘K listener ──
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        e.stopPropagation();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
    };
    window.addEventListener('keydown', handler, true);
    return () => window.removeEventListener('keydown', handler, true);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  // ── Keyboard navigation ──
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowDown': {
          e.preventDefault();
          setActiveIndex((i) => (i + 1) % flatItems.length);
          break;
        }
        case 'ArrowUp': {
          e.preventDefault();
          setActiveIndex((i) => (i - 1 + flatItems.length) % flatItems.length);
          break;
        }
        case 'Enter': {
          e.preventDefault();
          const item = flatItems[safeActiveIndex];
          if (item?.moduleId) {
            navigateTo(item.moduleId);
          }
          break;
        }
        case 'Escape': {
          e.preventDefault();
          setCommandPaletteOpen(false);
          break;
        }
      }
    },
    [flatItems, safeActiveIndex, navigateTo, setCommandPaletteOpen],
  );

  // ── Select handler ──
  const handleSelect = useCallback(
    (item: CommandItem) => {
      if (item.moduleId) {
        navigateTo(item.moduleId);
      }
    },
    [navigateTo],
  );

  // ── Click outside to close ──
  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        setCommandPaletteOpen(false);
      }
    },
    [setCommandPaletteOpen],
  );

  // ── Track global index for item refs ──
  let globalIdx = -1;

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-start justify-center pt-[18vh]"
          style={{ padding: 'max(18vh, 40px) 5vw 5vw' }}
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
          onClick={handleBackdropClick}
          onKeyDown={handleKeyDown}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
            }}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            className="relative flex flex-col w-full overflow-hidden"
            style={{
              maxWidth: 580,
              width: '90vw',
              background: 'var(--card)',
              border: '1px solid var(--morus-border)',
              borderRadius: 12,
              boxShadow:
                '0 25px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)',
              outline: 'none',
            }}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            {/* ── Search Input ── */}
            <div className="flex items-center px-5 py-4 gap-3">
              <Search
                size={16}
                className="shrink-0"
                style={{ color: 'var(--muted-foreground)' }}
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                className="w-full bg-transparent text-[18px] leading-tight placeholder:text-[var(--muted-foreground)] border-none outline-none"
                style={{ color: 'var(--foreground)' }}
                placeholder="Buscar módulos, ações, configurações…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                autoComplete="off"
                spellCheck={false}
              />
            </div>

            {/* ── Separator ── */}
            <div
              className="shrink-0"
              style={{ height: 1, background: 'var(--morus-border)' }}
            />

            {/* ── Results ── */}
            <div
              ref={listRef}
              className="scrollbar-hide overflow-y-auto"
              style={{ maxHeight: 360 }}
              role="listbox"
              aria-label="Search results"
            >
              {flatItems.length === 0 ? (
                /* Empty state */
                <div className="flex flex-col items-center justify-center gap-3 py-12 px-4">
                  <SearchX
                    size={28}
                    style={{ color: 'var(--muted-foreground)' }}
                    strokeWidth={1.5}
                  />
                  <span
                    className="text-sm"
                    style={{ color: 'var(--muted-foreground)' }}
                  >
                    Nenhum resultado encontrado
                  </span>
                </div>
              ) : (
                groupedItems.map((group) => (
                  <div key={group.section} role="group" aria-label={SECTION_LABELS[group.section]}>
                    {/* Section label */}
                    <div
                      className="flex items-center px-4 pt-3 pb-1.5 text-[11px] font-medium uppercase tracking-wider"
                      style={{ color: 'var(--muted-foreground)' }}
                    >
                      {SECTION_LABELS[group.section]}
                    </div>

                    {/* Items */}
                    {group.items.map((item) => {
                      globalIdx += 1;
                      const idx = globalIdx;
                      const Icon = item.icon;
                      const isActive = idx === safeActiveIndex;

                      return (
                        <div
                          key={item.id}
                          ref={(el) => {
                            if (el) itemRefs.current.set(idx, el);
                            else itemRefs.current.delete(idx);
                          }}
                          className="flex items-center gap-3 cursor-pointer transition-colors duration-75"
                          style={{
                            height: 36,
                            paddingLeft: 16,
                            paddingRight: 16,
                            background: isActive
                              ? 'var(--morus-emerald-muted)'
                              : 'transparent',
                            color: isActive
                              ? 'var(--morus-emerald)'
                              : 'var(--foreground)',
                          }}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleSelect(item)}
                          role="option"
                          aria-selected={isActive}
                          tabIndex={-1}
                        >
                          <Icon
                            size={16}
                            className="shrink-0"
                            style={{
                              opacity: isActive ? 1 : 0.6,
                            }}
                          />
                          <span className="flex-1 text-[13px] truncate">{item.label}</span>
                          {item.shortcut && (
                            <kbd
                              className="hidden sm:inline-flex items-center text-[11px] font-mono leading-none px-1.5 py-0.5 rounded"
                              style={{
                                color: isActive
                                  ? 'var(--morus-emerald)'
                                  : 'var(--muted-foreground)',
                                background: isActive
                                  ? 'rgba(16, 185, 129, 0.1)'
                                  : 'var(--morus-surface)',
                                border: '1px solid',
                                borderColor: isActive
                                  ? 'rgba(16, 185, 129, 0.2)'
                                  : 'var(--morus-border)',
                              }}
                            >
                              {item.shortcut}
                            </kbd>
                          )}
                          <ArrowRight
                            size={14}
                            className="shrink-0 transition-opacity duration-75"
                            style={{
                              opacity: isActive ? 0.7 : 0,
                              color: 'var(--morus-emerald)',
                            }}
                          />
                        </div>
                      );
                    })}
                </div>
              ))
            )}
            </div>

            {/* ── Separator ── */}
            <div
              className="shrink-0"
              style={{ height: 1, background: 'var(--morus-border)' }}
            />

            {/* ── Footer ── */}
            <div
              className="shrink-0 flex items-center px-4 py-2 text-[11px]"
              style={{ color: 'var(--muted-foreground)' }}
            >
              <span>
                Use <kbd className="font-mono">↑↓</kbd> para navegar ·{' '}
                <kbd className="font-mono">↵</kbd> para selecionar ·{' '}
                <kbd className="font-mono">esc</kbd> para fechar
              </span>
              <span className="ml-auto hidden sm:inline-flex items-center gap-1 text-[11px] font-mono">
                <kbd
                  className="px-1.5 py-0.5 rounded"
                  style={{
                    background: 'var(--morus-surface)',
                    border: '1px solid var(--morus-border)',
                  }}
                >
                  ⌘K
                </kbd>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}