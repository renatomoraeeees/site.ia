'use client';

import { useAppStore, NAV_ITEMS } from '@/lib/store';
import { useTheme } from 'next-themes';
import { morusToast } from '@/lib/toast';
import {
  Search,
  Plus,
  Sun,
  Moon,
  ChevronRight,
  UserPlus,
  Upload,
  FileText,
  User,
  Settings,
  LogOut,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { NotificationsPanel } from '@/components/morus/notifications-panel';

export function Topbar() {
  const { activeModule, sidebarCollapsed, setCommandPaletteOpen, navigateTo } =
    useAppStore();
  const { theme, setTheme } = useTheme();

  const currentModule = NAV_ITEMS.find((item) => item.id === activeModule);

  return (
    <header
      className="fixed top-0 right-0 z-40 flex h-[52px] items-center justify-between border-b px-3"
      style={{
        left: sidebarCollapsed ? '68px' : '260px',
        backgroundColor: 'color-mix(in srgb, var(--background) 80%, transparent)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderColor: 'var(--morus-border)',
        transition: 'left 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* ── Breadcrumb ── */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
        <span
          className="text-[13px] font-medium select-none"
          style={{ color: 'var(--muted-foreground)' }}
        >
          MORUS
        </span>
        <ChevronRight
          className="text-muted-foreground/60"
          size={12}
          strokeWidth={2}
        />
        <span className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>
          {currentModule?.label ?? 'Command Center'}
        </span>
      </nav>

      {/* ── Actions ── */}
      <div className="flex items-center gap-1">
        {/* Search trigger */}
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="hidden items-center gap-2 rounded-lg border px-3 py-1.5 text-[13px] transition-colors duration-150 md:flex"
          style={{
            width: '260px',
            backgroundColor: 'var(--morus-surface)',
            borderColor: 'var(--morus-border)',
            color: 'var(--muted-foreground)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--morus-surface-hover)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--morus-surface)';
          }}
          aria-label="Abrir busca"
        >
          <Search size={14} className="shrink-0 opacity-60" />
          <span className="flex-1 text-left opacity-60">Buscar...</span>
          <kbd
            className="shrink-0 rounded border px-1.5 py-px font-mono text-[11px] leading-none"
            style={{
              backgroundColor: 'var(--morus-surface-hover)',
              borderColor: 'var(--morus-border)',
              color: 'var(--muted-foreground)',
            }}
          >
            ⌘K
          </kbd>
        </button>

        {/* Mobile search (visible only on small screens) */}
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-150 md:hidden"
          style={{ color: 'var(--muted-foreground)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--morus-surface-hover)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
          aria-label="Abrir busca"
        >
          <Search size={16} />
        </button>

        {/* Divider */}
        <div
          className="mx-1.5 h-5 w-px"
          style={{ backgroundColor: 'var(--morus-border)' }}
        />

        {/* Notifications */}
        <NotificationsPanel />

        {/* Quick Actions */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-150"
              style={{ color: 'var(--muted-foreground)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--morus-surface-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              aria-label="Ações rápidas"
            >
              <Plus size={18} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuItem
              className="gap-2.5 text-[13px]"
              onSelect={() => {
                navigateTo('manual-entry');
                morusToast.info('Abrindo Entrada Manual', {
                  description: 'Formulário de cadastro de técnico pronto',
                });
              }}
            >
              <UserPlus size={15} className="text-muted-foreground" />
              Novo Cadastro
            </DropdownMenuItem>
            <DropdownMenuItem
              className="gap-2.5 text-[13px]"
              onSelect={() => setCommandPaletteOpen(true)}
            >
              <Search size={15} className="text-muted-foreground" />
              Nova Busca
            </DropdownMenuItem>
            <DropdownMenuItem
              className="gap-2.5 text-[13px]"
              onSelect={() => {
                navigateTo('batch-import');
                morusToast.info('Abrindo Importação em Lote', {
                  description: 'Selecione um arquivo CSV para começar',
                });
              }}
            >
              <Upload size={15} className="text-muted-foreground" />
              Importar Lote
            </DropdownMenuItem>
            <DropdownMenuItem
              className="gap-2.5 text-[13px]"
              onSelect={() => {
                navigateTo('contracts');
                morusToast.success('Gerar Contrato', {
                  description: 'Selecione um técnico na lista de contratos',
                });
              }}
            >
              <FileText size={15} className="text-muted-foreground" />
              Gerar Contrato
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-150"
          style={{ color: 'var(--muted-foreground)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--morus-surface-hover)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
          aria-label="Alternar tema"
        >
          <Sun
            size={18}
            className="rotate-0 scale-100 transition-transform duration-150 dark:-rotate-90 dark:scale-0"
          />
          <Moon
            size={18}
            className="absolute rotate-90 scale-0 transition-transform duration-150 dark:rotate-0 dark:scale-100"
          />
        </button>

        {/* Divider */}
        <div
          className="mx-1.5 h-5 w-px"
          style={{ backgroundColor: 'var(--morus-border)' }}
        />

        {/* User Avatar */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="relative flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold text-white transition-all duration-150"
              style={{
                background: 'linear-gradient(135deg, #059669, #10B981)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 0 2px var(--background), 0 0 0 3.5px var(--morus-border)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
              }}
              aria-label="Menu do usuário"
            >
              RS
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col gap-0.5">
                <p className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>
                  Renato Silva
                </p>
                <p className="text-[12px]" style={{ color: 'var(--muted-foreground)' }}>
                  Administrador
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="gap-2.5 text-[13px]"
              onSelect={() => {
                morusToast.info('Meu Perfil', {
                  description: 'Perfil de Renato Silva · Administrador',
                });
              }}
            >
              <User size={15} className="text-muted-foreground" />
              Meu Perfil
            </DropdownMenuItem>
            <DropdownMenuItem
              className="gap-2.5 text-[13px]"
              onSelect={() => navigateTo('settings')}
            >
              <Settings size={15} className="text-muted-foreground" />
              Configurações
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="gap-2.5 text-[13px] text-red-500 focus:text-red-500"
              onSelect={() => {
                morusToast.warning('Saindo do sistema', {
                  description: 'Encerrando sessão de Renato Silva…',
                  duration: 2500,
                });
              }}
            >
              <LogOut size={15} />
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}