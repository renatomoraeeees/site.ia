'use client';

import { useState, useEffect } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Activity,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  FileText,
  UserMinus,
  UserPlus,
  Search,
  Upload,
  ArrowLeftRight,
  Zap,
  Plus,
} from 'lucide-react';
import { useAppStore, type ModuleId } from '@/lib/store';

/* ─── Animated Counter Hook ────────────────────────────────── */

function useAnimatedCounter(target: number, duration: number = 1200) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

/* ─── Mock Data ─────────────────────────────────────────────── */

const operationsData = Array.from({ length: 30 }, (_, i) => ({
  day: `${i + 1}`,
  value: Math.floor(Math.random() * 30) + 15 + (i > 20 ? 10 : 0),
}));

const distributionData = [
  { name: 'Cadastro Direto', value: 45, color: '#10B981' },
  { name: 'Cadastro Repasse', value: 30, color: '#8B5CF6' },
  { name: 'Troca de Base', value: 15, color: '#F59E0B' },
  { name: 'Outros', value: 10, color: '#6366F6' },
];

const healthItems = [
  { name: 'GO.ON', status: 'Conectado', ok: true },
  { name: 'Tiflux', status: 'Sincronizando', ok: false, warn: true },
  { name: 'ClickSign', status: 'Conectado', ok: true },
  { name: 'SharePoint', status: 'Conectado', ok: true },
  { name: 'Supabase', status: 'Conectado', ok: true },
];

const recentActivity = [
  { text: 'Cadastro de João Silva concluído', time: '2 min atrás', icon: CheckCircle2, color: '#10B981' },
  { text: 'Contrato #4521 enviado para assinatura', time: '15 min atrás', icon: FileTextIcon, color: '#8B5CF6' },
  { text: 'Troca de base: Maria Santos → PARC Alpha', time: '32 min atrás', icon: ArrowRight, color: '#F59E0B' },
  { text: 'Lote de 12 técnicos importado', time: '1h atrás', icon: Activity, color: '#3B82F6' },
  { text: 'Desativação de Carlos Lima processada', time: '2h atrás', icon: UserMinusIcon, color: '#EF4444' },
];

const pendingTasks = [
  { text: 'Revisar 7 contratos pendentes', badge: '7', color: '#F59E0B' },
  { text: 'Atualizar credenciais GO.ON', badge: '1', color: '#EF4444' },
  { text: 'Processar lote de antecedentes', badge: '12', color: '#3B82F6' },
  { text: 'Verificar integração Tiflux', badge: '!', color: '#8B5CF6' },
];

const recentExecutions = [
  { id: '#EX-1847', type: 'Cadastro', agent: 'João Silva', status: 'Concluído', start: '14:32', duration: '2m 14s' },
  { id: '#EX-1846', type: 'Troca Base', agent: 'Maria Santos', status: 'Em andamento', start: '14:28', duration: '—' },
  { id: '#EX-1845', type: 'Contrato', agent: 'Pedro Lima', status: 'Concluído', start: '14:15', duration: '1m 52s' },
  { id: '#EX-1844', type: 'Cadastro', agent: 'Ana Costa', status: 'Erro', start: '14:02', duration: '0m 45s' },
  { id: '#EX-1843', type: 'Importação', agent: 'Lote #12', status: 'Concluído', start: '13:45', duration: '8m 33s' },
];

// Icon placeholders
function FileTextIcon(props: any) { return <FileText {...props} />; }
function UserMinusIcon(props: any) { return <UserMinus {...props} />; }

/* ─── Custom Tooltip ────────────────────────────────────────── */

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-lg px-3 py-2 text-[12px] shadow-xl"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--morus-border)',
      }}
    >
      <div style={{ color: 'var(--foreground-secondary)' }}>Dia {label}</div>
      <div className="mt-1 font-semibold tabular-nums" style={{ color: '#10B981' }}>
        {payload[0].value} operações
      </div>
    </div>
  );
}

/* ─── KPI Card ──────────────────────────────────────────────── */

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const chartData = data.map((v, i) => ({ i, v }));
  const id = `spark-${color.replace('#', '')}`;
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={chartData} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={1.5}
          fill={`url(#${id})`}
          dot={false}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function KpiCard({
  label,
  value,
  trend,
  trendLabel,
  accentColor,
  sparkData,
}: {
  label: string;
  value: number;
  trend: number;
  trendLabel: string;
  accentColor: string;
  sparkData: number[];
}) {
  const count = useAnimatedCounter(value);
  const isPositive = trend > 0;

  return (
    <div className="card-premium group rounded-xl bg-card p-6">
      <div className="flex items-start justify-between">
        <div
          className="text-[11px] font-medium uppercase tracking-wider"
          style={{ color: 'var(--foreground-tertiary)' }}
        >
          {label}
        </div>
        <div
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: accentColor, opacity: 0.6 }}
        />
      </div>
      <div className="mt-2 flex items-end justify-between gap-3">
        <div className="tabular-nums text-[32px] font-bold leading-none" style={{ color: 'var(--foreground)' }}>
          {count.toLocaleString('pt-BR')}
        </div>
        {/* Sparkline */}
        <div className="h-9 w-20 shrink-0 opacity-70 transition-opacity duration-200 group-hover:opacity-100">
          <Sparkline data={sparkData} color={accentColor} />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {isPositive ? (
            <TrendingUp size={14} style={{ color: '#10B981' }} />
          ) : (
            <TrendingDown size={14} style={{ color: '#EF4444' }} />
          )}
          <span
            className="text-[12px] font-medium tabular-nums"
            style={{ color: isPositive ? '#10B981' : '#EF4444' }}
          >
            {isPositive ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        </div>
        <span className="text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>
          {trendLabel}
        </span>
      </div>
    </div>
  );
}

/* ─── Main Dashboard Component ──────────────────────────────── */

const QUICK_ACTIONS: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  label: string;
  description: string;
  moduleId: ModuleId;
  color: string;
}[] = [
  { icon: UserPlus, label: 'Novo Cadastro', description: 'Cadastrar técnico manualmente', moduleId: 'manual-entry', color: '#10B981' },
  { icon: Search, label: 'Buscar Agente', description: 'Localizar técnico por CPF/nome', moduleId: 'agent-search', color: '#3B82F6' },
  { icon: ArrowLeftRight, label: 'Troca de Base', description: 'Transferir técnico entre bases', moduleId: 'base-transfer', color: '#F59E0B' },
  { icon: FileText, label: 'Gerar Contrato', description: 'Criar contrato para assinatura', moduleId: 'contracts', color: '#8B5CF6' },
  { icon: Upload, label: 'Importar Lote', description: 'Cadastro em massa via CSV', moduleId: 'batch-import', color: '#EC4899' },
  { icon: Zap, label: 'Tiflux', description: 'Sincronizar chamados', moduleId: 'tiflux', color: '#06B6D4' },
];

export function DashboardPage() {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  const { navigateTo } = useAppStore();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
      setDate(
        now.toLocaleDateString('pt-BR', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const hour = new Date().getHours();
  const greeting = hour >= 6 && hour < 12 ? 'Bom dia' : hour >= 12 && hour < 18 ? 'Boa tarde' : 'Boa noite';

  return (
    <div className="space-y-6 p-8">
      {/* ─── Premium Hero Greeting Banner ─── */}
      <div
        className="relative overflow-hidden rounded-2xl border p-6"
        style={{
          borderColor: 'var(--morus-border)',
          background:
            'linear-gradient(135deg, var(--card) 0%, var(--morus-surface) 100%)',
        }}
      >
        {/* Decorative gradient glow */}
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl"
          style={{ background: 'var(--morus-emerald)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-48 rounded-full opacity-10 blur-3xl"
          style={{ background: 'var(--morus-purple)' }}
        />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
                style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  color: 'var(--morus-emerald)',
                }}
              >
                <span className="status-dot status-dot-success status-dot-animated" />
                Sistema operacional
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium"
                style={{
                  background: 'var(--morus-surface-hover)',
                  color: 'var(--foreground-secondary)',
                }}
              >
                <Activity size={11} />
                3 automações ativas
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
              {greeting}, Renato
            </h1>
            <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
              Nenhum alerta crítico · Última sincronização há 2 min
            </p>
          </div>
          <div className="flex items-center gap-4 sm:text-right">
            <div
              className="flex items-center justify-center rounded-xl"
              style={{
                background: 'var(--morus-surface-hover)',
                width: 56,
                height: 56,
              }}
            >
              <Clock size={22} style={{ color: 'var(--morus-emerald)' }} />
            </div>
            <div>
              <div className="text-sm font-medium tabular-nums" style={{ color: 'var(--foreground-secondary)' }}>
                {date}
              </div>
              <div className="text-2xl font-bold tabular-nums" style={{ color: 'var(--foreground)' }}>
                {time}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── KPI Cards ─── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 stagger-children">
        <KpiCard label="Técnicos Ativos" value={1847} trend={12.5} trendLabel="vs. mês anterior" accentColor="#10B981" sparkData={[42, 45, 48, 44, 52, 58, 61, 65, 70, 68, 74, 82]} />
        <KpiCard label="Cadastros Hoje" value={23} trend={8.2} trendLabel="vs. ontem" accentColor="#3B82F6" sparkData={[12, 15, 14, 18, 16, 20, 19, 22, 21, 23, 25, 23]} />
        <KpiCard label="Automações Executadas" value={156} trend={23.1} trendLabel="vs. semana passada" accentColor="#8B5CF6" sparkData={[88, 92, 98, 105, 110, 118, 125, 132, 140, 148, 152, 156]} />
        <KpiCard label="Contratos Pendentes" value={7} trend={-15.4} trendLabel="vs. semana passada" accentColor="#F59E0B" sparkData={[18, 16, 15, 14, 12, 13, 11, 10, 9, 8, 7, 7]} />
      </div>

      {/* ─── Quick Actions Grid ─── */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <Plus size={14} style={{ color: 'var(--morus-emerald)' }} />
            Ações Rápidas
          </h2>
          <span className="text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>
            Atalhos para as operações mais comuns
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                onClick={() => navigateTo(action.moduleId)}
                className="card-premium group flex flex-col items-start gap-3 rounded-xl bg-card p-4 text-left transition-all duration-200"
                style={{ borderColor: 'var(--morus-border)' }}
              >
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-110"
                  style={{
                    background: `${action.color}15`,
                    color: action.color,
                  }}
                >
                  <Icon size={18} strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold" style={{ color: 'var(--foreground)' }}>
                    {action.label}
                  </div>
                  <div
                    className="mt-0.5 truncate text-[11px]"
                    style={{ color: 'var(--foreground-tertiary)' }}
                  >
                    {action.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── Charts Row ─── */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Area Chart */}
        <div className="col-span-1 rounded-xl border bg-card p-6 xl:col-span-3" style={{ borderColor: 'var(--morus-border)' }}>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-sm font-semibold">Volume de Operações</h2>
            <span className="text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>Últimos 30 dias</span>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={operationsData} margin={{ top: 5, right: 5, bottom: 5, left: -15 }}>
                <defs>
                  <linearGradient id="morusGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--morus-border)" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 12, fill: 'var(--foreground-tertiary)', fontWeight: 500 }}
                  tickLine={false}
                  axisLine={false}
                  interval={4}
                  dy={6}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: 'var(--foreground-tertiary)', fontWeight: 500 }}
                  tickLine={false}
                  axisLine={false}
                  width={36}
                />
                <RechartsTooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#10B981"
                  strokeWidth={2}
                  fill="url(#morusGradient)"
                  dot={false}
                  activeDot={{ r: 4, fill: '#10B981', stroke: 'var(--card)', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="col-span-1 rounded-xl border bg-card p-6 xl:col-span-2" style={{ borderColor: 'var(--morus-border)' }}>
          <div className="mb-4">
            <h2 className="text-sm font-semibold">Distribuição por Tipo</h2>
          </div>
          <div className="relative mx-auto h-[200px] w-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={2}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            {/* Center text */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="tabular-nums text-2xl font-bold">1,247</span>
              <span className="text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>operações</span>
            </div>
          </div>
          {/* Legend */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            {distributionData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[12px]" style={{ color: 'var(--foreground-secondary)' }}>
                  {item.name}
                </span>
                <span className="ml-auto text-[12px] font-medium tabular-nums">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Three Column Grid ─── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* System Health */}
        <div className="rounded-xl border bg-card p-6" style={{ borderColor: 'var(--morus-border)' }}>
          <h2 className="mb-4 text-sm font-semibold">Saúde Operacional</h2>
          <div className="space-y-3">
            {healthItems.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors duration-150"
                style={{ background: 'var(--morus-surface)' }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`status-dot status-dot-${item.ok ? 'success' : 'warning'} ${!item.ok ? 'status-dot-animated' : ''}`}
                  />
                  <span className="text-[13px] font-medium">{item.name}</span>
                </div>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                  style={{
                    background: item.ok ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
                    color: item.ok ? '#10B981' : '#F59E0B',
                  }}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border bg-card p-6" style={{ borderColor: 'var(--morus-border)' }}>
          <h2 className="mb-4 text-sm font-semibold">Atividade Recente</h2>
          <div className="relative">
            {/* Timeline line */}
            <div
              className="absolute left-[7px] top-2 bottom-2 w-px"
              style={{ background: 'var(--morus-border)' }}
            />
            <div className="space-y-4">
              {recentActivity.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="relative flex gap-3 pl-5">
                    {/* Timeline dot */}
                    <div
                      className="absolute left-0 top-1 h-[14px] w-[14px] rounded-full border-2"
                      style={{
                        borderColor: 'var(--card)',
                        background: item.color,
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] leading-snug" style={{ color: 'var(--foreground)' }}>
                        {item.text}
                      </p>
                      <div className="mt-1 flex items-center gap-1">
                        <Clock size={11} style={{ color: 'var(--foreground-tertiary)' }} />
                        <span className="text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>
                          {item.time}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="rounded-xl border bg-card p-6" style={{ borderColor: 'var(--morus-border)' }}>
          <h2 className="mb-4 text-sm font-semibold">Tarefas Pendentes</h2>
          <div className="space-y-1">
            {pendingTasks.map((task, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors duration-150"
                style={{ background: 'var(--morus-surface)' }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-4 w-4 items-center justify-center rounded border" style={{ borderColor: 'var(--morus-border)' }} />
                  <span className="text-[13px]" style={{ color: 'var(--foreground-secondary)' }}>
                    {task.text}
                  </span>
                </div>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums"
                  style={{
                    background: `${task.color}15`,
                    color: task.color,
                  }}
                >
                  {task.badge}
                </span>
              </div>
            ))}
          </div>
          <button className="mt-4 flex items-center gap-1 text-[12px] font-medium text-morus-emerald hover:underline">
            Ver todas as tarefas
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* ─── Recent Executions Table ─── */}
      <div className="rounded-xl border bg-card overflow-hidden" style={{ borderColor: 'var(--morus-border)' }}>
        <div className="flex items-center justify-between border-b px-6 py-4" style={{ borderColor: 'var(--morus-border)' }}>
          <h2 className="text-sm font-semibold">Execuções Recentes</h2>
          <button className="flex items-center gap-1 text-[12px] font-medium" style={{ color: 'var(--foreground-tertiary)' }}>
            Ver todas
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: 'var(--morus-surface)' }}>
                {['ID', 'Tipo', 'Agente', 'Status', 'Início', 'Duração'].map((col) => (
                  <th
                    key={col}
                    className="px-6 py-3 text-left text-[11px] font-medium uppercase tracking-wider"
                    style={{ color: 'var(--foreground-tertiary)' }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentExecutions.map((row, i) => (
                <tr
                  key={row.id}
                  className="transition-colors duration-100"
                  style={{
                    borderTop: '1px solid var(--morus-border)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--morus-surface-hover)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <td className="px-6 py-3 text-[13px] font-medium tabular-nums" style={{ color: 'var(--morus-emerald)' }}>
                    {row.id}
                  </td>
                  <td className="px-6 py-3 text-[13px]" style={{ color: 'var(--foreground)' }}>{row.type}</td>
                  <td className="px-6 py-3 text-[13px]" style={{ color: 'var(--foreground-secondary)' }}>{row.agent}</td>
                  <td className="px-6 py-3">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                      style={{
                        background:
                          row.status === 'Concluído'
                            ? 'rgba(16,185,129,0.1)'
                            : row.status === 'Em andamento'
                              ? 'rgba(245,158,11,0.1)'
                              : 'rgba(239,68,68,0.1)',
                        color:
                          row.status === 'Concluído'
                            ? '#10B981'
                            : row.status === 'Em andamento'
                              ? '#F59E0B'
                              : '#EF4444',
                      }}
                    >
                      {row.status === 'Concluído' && <CheckCircle2 size={11} />}
                      {row.status === 'Em andamento' && <AlertCircle size={11} />}
                      {row.status === 'Erro' && <AlertCircle size={11} />}
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-[13px] tabular-nums" style={{ color: 'var(--foreground-secondary)' }}>{row.start}</td>
                  <td className="px-6 py-3 text-[13px] tabular-nums" style={{ color: 'var(--foreground-tertiary)' }}>{row.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}