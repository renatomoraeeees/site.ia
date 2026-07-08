'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Bell,
  CheckCheck,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  FileText,
  Users,
  Zap,
  AlertTriangle,
  Info,
  Archive,
  type LucideIcon,
} from 'lucide-react';

// ─── Types ──────────────────────────────────────────────────────────────────
type NotificationKind = 'success' | 'warning' | 'danger' | 'info' | 'purple';

interface Notification {
  id: string;
  kind: NotificationKind;
  icon: LucideIcon;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  archived: boolean;
}

// ─── Kind → styling map ─────────────────────────────────────────────────────
const KIND_STYLES: Record<
  NotificationKind,
  { bg: string; fg: string }
> = {
  success: { bg: 'rgba(16, 185, 129, 0.12)', fg: '#10B981' },
  warning: { bg: 'rgba(245, 158, 11, 0.12)', fg: '#F59E0B' },
  danger: { bg: 'rgba(239, 68, 68, 0.12)', fg: '#EF4444' },
  info: { bg: 'rgba(59, 130, 246, 0.12)', fg: '#3B82F6' },
  purple: { bg: 'rgba(139, 92, 246, 0.12)', fg: '#8B5CF6' },
};

// ─── Initial mock notifications ─────────────────────────────────────────────
const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    kind: 'success',
    icon: CheckCircle2,
    title: 'Novo cadastro concluído',
    description: 'O agente João Pereira foi cadastrado com sucesso na base SP-01.',
    timestamp: 'há 2 min',
    read: false,
    archived: false,
  },
  {
    id: 'n2',
    kind: 'warning',
    icon: FileText,
    title: 'Contrato pendente',
    description: '3 contratos aguardando assinatura há mais de 48 horas.',
    timestamp: 'há 1 h',
    read: false,
    archived: false,
  },
  {
    id: 'n3',
    kind: 'danger',
    icon: Zap,
    title: 'Integração Tiflux instável',
    description: 'Latência acima de 2000ms detectada na sincronização de chamados.',
    timestamp: 'há 3 h',
    read: false,
    archived: false,
  },
  {
    id: 'n4',
    kind: 'info',
    icon: Users,
    title: 'Novo membro na equipe',
    description: 'Marina Costa foi adicionada à equipe de operações — base RJ-02.',
    timestamp: 'há 5 h',
    read: false,
    archived: false,
  },
  {
    id: 'n5',
    kind: 'purple',
    icon: AlertTriangle,
    title: 'Limite de base atingido',
    description: 'A base SP-03 atingiu 95% da capacidade de agentes ativos.',
    timestamp: 'há 1 dia',
    read: true,
    archived: false,
  },
  {
    id: 'n6',
    kind: 'info',
    icon: Info,
    title: 'Relatório mensal disponível',
    description: 'O relatório de desempenho de outubro está pronto para download.',
    timestamp: 'há 3 dias',
    read: true,
    archived: false,
  },
  {
    id: 'n7',
    kind: 'success',
    icon: CheckCircle2,
    title: 'Importação em lote finalizada',
    description: '124 de 130 registros importados com sucesso (6 rejeitados).',
    timestamp: 'há 4 dias',
    read: true,
    archived: false,
  },
  {
    id: 'n8',
    kind: 'danger',
    icon: AlertCircle,
    title: 'Falha na desativação',
    description: 'Não foi possível desativar o agente ID 88241 — vínculos ativos.',
    timestamp: 'há 5 dias',
    read: true,
    archived: false,
  },
];

// ─── Animation variants ─────────────────────────────────────────────────────
const panelVariants = {
  hidden: { opacity: 0, scale: 0.96, y: -6 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.15, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

// ─── Notification Row ───────────────────────────────────────────────────────
function NotificationRow({
  notification,
  onClick,
}: {
  notification: Notification;
  onClick: () => void;
}) {
  const { bg, fg } = KIND_STYLES[notification.kind];
  const Icon = notification.icon;

  return (
    <button
      onClick={onClick}
      className="group relative flex w-full items-start gap-3 px-4 py-3 text-left transition-colors duration-150"
      style={{ background: 'transparent' }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--morus-surface-hover)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      {/* Unread indicator */}
      {!notification.read && (
        <span
          aria-hidden="true"
          className="absolute left-1.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full"
          style={{ backgroundColor: 'var(--morus-emerald)' }}
        />
      )}

      {/* Icon circle */}
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
        style={{ backgroundColor: bg }}
      >
        <Icon size={15} style={{ color: fg }} strokeWidth={2} />
      </span>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-baseline justify-between gap-2">
          <span
            className="truncate text-[13px] font-medium"
            style={{
              color: notification.read ? 'var(--foreground-secondary)' : 'var(--foreground)',
            }}
          >
            {notification.title}
          </span>
          <span
            className="shrink-0 text-[11px] tabular-nums"
            style={{ color: 'var(--foreground-tertiary)' }}
          >
            {notification.timestamp}
          </span>
        </div>
        <p
          className="truncate text-[12px] leading-snug"
          style={{ color: 'var(--muted-foreground)' }}
        >
          {notification.description}
        </p>
      </div>
    </button>
  );
}

// ─── Main component ─────────────────────────────────────────────────────────
export function NotificationsPanel() {
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [open, setOpen] = useState(false);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read && !n.archived).length,
    [notifications],
  );

  const activeNotifications = useMemo(
    () => notifications.filter((n) => !n.archived),
    [notifications],
  );

  const archivedNotifications = useMemo(
    () => notifications.filter((n) => n.archived),
    [notifications],
  );

  const unreadNotifications = useMemo(
    () => activeNotifications.filter((n) => !n.read),
    [activeNotifications],
  );

  const handleMarkAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, []);

  const handleMarkAllAsRead = useCallback(() => {
    setNotifications((prev) =>
      prev.map((n) => (n.archived ? n : { ...n, read: true })),
    );
  }, []);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          className="relative flex h-8 w-8 items-center justify-center rounded-md transition-colors duration-150"
          style={{ color: 'var(--muted-foreground)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--morus-surface-hover)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
          aria-label="Notificações"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span
              className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full"
              style={{ backgroundColor: '#EF4444' }}
            />
          )}
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={6}
        className="p-0 outline-none"
        style={{
          width: 380,
          maxWidth: '92vw',
          backgroundColor: 'var(--card)',
          border: '1px solid var(--morus-border)',
          borderRadius: 12,
          boxShadow:
            '0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
          padding: 0,
        }}
      >
        <motion.div
          variants={panelVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="flex max-h-[480px] flex-col overflow-hidden"
        >
          {/* ── Header ── */}
          <div
            className="flex shrink-0 items-center justify-between px-4 py-3"
            style={{ borderBottom: '1px solid var(--morus-border)' }}
          >
            <div className="flex items-center gap-2">
              <h3
                className="text-[14px] font-semibold"
                style={{ color: 'var(--foreground)' }}
              >
                Notificações
              </h3>
              {unreadCount > 0 && (
                <Badge
                  variant="secondary"
                  className="h-5 px-1.5 text-[10px] font-semibold tabular-nums"
                  style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.12)',
                    color: 'var(--morus-emerald)',
                    border: '1px solid rgba(16, 185, 129, 0.2)',
                  }}
                >
                  {unreadCount}
                </Badge>
              )}
            </div>
            <button
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0}
              className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-40"
              style={{ color: 'var(--morus-emerald)' }}
              onMouseEnter={(e) => {
                if (unreadCount > 0) {
                  e.currentTarget.style.backgroundColor = 'rgba(16, 185, 129, 0.08)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              aria-label="Marcar todas como lidas"
            >
              <CheckCheck size={13} />
              Marcar todas como lidas
            </button>
          </div>

          {/* ── Tabs ── */}
          <Tabs defaultValue="all" className="flex min-h-0 flex-1 flex-col gap-0">
            <div
              className="shrink-0 px-3 pt-3"
            >
              <TabsList
                className="h-8 w-full justify-start gap-1 bg-transparent p-0"
                style={{ backgroundColor: 'transparent' }}
              >
                <TabsTrigger
                  value="all"
                  className="h-7 px-2.5 text-[12px] data-[state=active]:bg-[var(--morus-surface-hover)] data-[state=active]:shadow-none"
                  style={{
                    color: 'var(--muted-foreground)',
                  }}
                >
                  Todas
                </TabsTrigger>
                <TabsTrigger
                  value="unread"
                  className="relative h-7 px-2.5 text-[12px] data-[state=active]:bg-[var(--morus-surface-hover)] data-[state=active]:shadow-none"
                  style={{
                    color: 'var(--muted-foreground)',
                  }}
                >
                  Não lidas
                  {unreadCount > 0 && (
                    <span
                      className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold tabular-nums"
                      style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.15)',
                        color: 'var(--morus-emerald)',
                      }}
                    >
                      {unreadCount}
                    </span>
                  )}
                </TabsTrigger>
                <TabsTrigger
                  value="archived"
                  className="h-7 px-2.5 text-[12px] data-[state=active]:bg-[var(--morus-surface-hover)] data-[state=active]:shadow-none"
                  style={{
                    color: 'var(--muted-foreground)',
                  }}
                >
                  Arquivadas
                </TabsTrigger>
              </TabsList>
            </div>

            {/* ── Tab content (scrollable) ── */}
            <div
              className="scrollbar-hide min-h-0 flex-1 overflow-y-auto"
              style={{ maxHeight: 360 }}
            >
              {/* All */}
              <TabsContent value="all" className="mt-0">
                {activeNotifications.length === 0 ? (
                  <EmptyState label="Nenhuma notificação" />
                ) : (
                  activeNotifications.map((n) => (
                    <NotificationRow
                      key={n.id}
                      notification={n}
                      onClick={() => handleMarkAsRead(n.id)}
                    />
                  ))
                )}
              </TabsContent>

              {/* Unread */}
              <TabsContent value="unread" className="mt-0">
                {unreadNotifications.length === 0 ? (
                  <EmptyState label="Tudo em dia — sem não lidas" />
                ) : (
                  unreadNotifications.map((n) => (
                    <NotificationRow
                      key={n.id}
                      notification={n}
                      onClick={() => handleMarkAsRead(n.id)}
                    />
                  ))
                )}
              </TabsContent>

              {/* Archived */}
              <TabsContent value="archived" className="mt-0">
                {archivedNotifications.length === 0 ? (
                  <EmptyState label="Nenhuma notificação arquivada" icon={Archive} />
                ) : (
                  archivedNotifications.map((n) => (
                    <NotificationRow
                      key={n.id}
                      notification={n}
                      onClick={() => handleMarkAsRead(n.id)}
                    />
                  ))
                )}
              </TabsContent>
            </div>
          </Tabs>

          {/* ── Footer ── */}
          <div
            className="shrink-0"
            style={{ borderTop: '1px solid var(--morus-border)' }}
          >
            <button
              className="flex w-full items-center justify-center gap-1.5 px-4 py-2.5 text-[12px] font-medium transition-colors duration-150"
              style={{ color: 'var(--muted-foreground)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--morus-surface-hover)';
                e.currentTarget.style.color = 'var(--morus-emerald)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'var(--muted-foreground)';
              }}
            >
              Ver todas as notificações
              <ChevronRight size={13} />
            </button>
          </div>
        </motion.div>
      </PopoverContent>
    </Popover>
  );
}

// ─── Empty state ────────────────────────────────────────────────────────────
function EmptyState({
  label,
  icon: Icon = Bell,
}: {
  label: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-4 py-10">
      <span
        className="flex h-10 w-10 items-center justify-center rounded-full"
        style={{ backgroundColor: 'var(--morus-surface)' }}
      >
        <Icon size={16} style={{ color: 'var(--foreground-tertiary)' }} strokeWidth={1.5} />
      </span>
      <span
        className="text-[12px]"
        style={{ color: 'var(--foreground-tertiary)' }}
      >
        {label}
      </span>
    </div>
  );
}
