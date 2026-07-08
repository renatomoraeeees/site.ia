'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  UserPlus,
  ArrowLeftRight,
  UserMinus,
  XCircle,
  FileText,
  Zap,
  TrendingUp,
  TrendingDown,
  Database,
  FileSearch,
  Upload,
  Settings,
  ScrollText,
  Shield,
  Puzzle,
  ArrowRight,
  Check,
  Clock,
  AlertTriangle,
  X,
  Eye,
  EyeOff,
  RefreshCw,
  Download,
  FileUp,
  Trash2,
  ChevronDown,
  ChevronUp,
  MoreHorizontal,
  ExternalLink,
  CircleDot,
  ArrowRightLeft,
  Filter,
  Calendar,
  Activity,
  FileSpreadsheet,
  HardDrive,
  Globe,
  PenTool,
  Layers,
  UserCog,
  Users,
  KeyRound,
  Palette,
  Database as DbIcon,
  MonitorSmartphone,
  ChevronRight,
  Inbox,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Info,
  Copy,
  Config as Cog,
  Link2,
  Play,
  BadgeCheck,
  Sun,
  Moon,
  Loader2,
  Send,
  Archive,
  Save,
  Wifi,
  Unplug,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useAppStore, ACCENT_COLORS, type AccentColor } from '@/lib/store';
import { morusToast } from '@/lib/toast';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Switch } from '@/components/ui/switch';
import { motion } from 'framer-motion';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';

/* ═══════════════════════════════════════════════════════════
   SHARED HELPERS
   ═══════════════════════════════════════════════════════════ */

function ModuleTable({
  columns,
  data,
}: {
  columns: { key: string; label: string }[];
  data: Record<string, any>[];
}) {
  return (
    <div
      className="overflow-hidden rounded-xl border"
      style={{
        borderColor: 'var(--morus-border)',
        background: 'var(--card)',
      }}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-[13px]">
          <thead>
            <tr style={{ background: 'var(--morus-surface)' }}>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-wider"
                  style={{ color: 'var(--foreground-tertiary)' }}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr
                key={i}
                className="transition-colors duration-100 cursor-pointer"
                style={{
                  borderTop: `1px solid var(--morus-border)`,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background =
                    'var(--morus-surface-hover)')
                }
                onMouseLeave={(e) => (e.currentTarget.style.background = '')}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="px-4 py-3"
                    style={{ color: 'var(--foreground)' }}
                  >
                    {row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ModuleEmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
        style={{ background: 'var(--morus-emerald-muted)' }}
      >
        <Icon size={24} className="text-morus-emerald" />
      </div>
      <h3 className="text-[15px] font-semibold" style={{ color: 'var(--foreground)' }}>
        {title}
      </h3>
      <p
        className="mt-1 max-w-sm text-[13px]"
        style={{ color: 'var(--foreground-secondary)' }}
      >
        {description}
      </p>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-5 rounded-lg bg-morus-emerald px-4 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STATUS PILL HELPER
   ═══════════════════════════════════════════════════════════ */

function StatusPill({
  status,
  variant,
}: {
  status: string;
  variant: 'success' | 'danger' | 'muted' | 'warning' | 'info';
}) {
  const colorMap: Record<string, string> = {
    success: 'var(--morus-emerald)',
    danger: 'var(--morus-danger)',
    muted: 'var(--foreground-tertiary)',
    warning: 'var(--morus-amber)',
    info: 'var(--morus-info)',
  };

  const bgMap: Record<string, string> = {
    success: 'rgba(16, 185, 129, 0.1)',
    danger: 'rgba(239, 68, 68, 0.1)',
    muted: 'rgba(99, 101, 122, 0.1)',
    warning: 'rgba(245, 158, 11, 0.1)',
    info: 'rgba(59, 130, 246, 0.1)',
  };

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium"
      style={{
        color: colorMap[variant],
        background: bgMap[variant],
      }}
    >
      <span className="status-dot" style={{ background: colorMap[variant] }} />
      {status}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════
   1. AGENT SEARCH PAGE
   ═══════════════════════════════════════════════════════════ */

export function AgentSearchPage() {
  const [query, setQuery] = useState('');

  const historyData = [
    { nome: 'Carlos Eduardo Silva', cpf: '123.456.789-00', email: 'carlos.silva@email.com', status: <StatusPill status="Ativo" variant="success" />, data: '12/01/2025' },
    { nome: 'Ana Beatriz Costa', cpf: '987.654.321-00', email: 'ana.costa@email.com', status: <StatusPill status="Ativo" variant="success" />, data: '11/01/2025' },
    { nome: 'Rafael Mendes Lima', cpf: '456.789.123-00', email: 'rafael.lima@email.com', status: <StatusPill status="Desativado" variant="danger" />, data: '10/01/2025' },
    { nome: 'Juliana Ferreira Santos', cpf: '321.654.987-00', email: 'juliana.santos@email.com', status: <StatusPill status="Não cadastrado" variant="muted" />, data: '09/01/2025' },
    { nome: 'Marcos Oliveira Pereira', cpf: '654.321.987-00', email: 'marcos.pereira@email.com', status: <StatusPill status="Ativo" variant="success" />, data: '08/01/2025' },
  ];

  const normalizedQuery = query.toLowerCase().trim();
  const filteredData = normalizedQuery === ''
    ? historyData
    : historyData.filter((item) =>
        item.nome.toLowerCase().includes(normalizedQuery) ||
        item.cpf.toLowerCase().includes(normalizedQuery) ||
        item.email.toLowerCase().includes(normalizedQuery)
      );

  const isSearching = normalizedQuery !== '';

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Busca de Agente
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Pesquise técnicos por nome, CPF ou email para visualizar informações detalhadas
        </p>
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="relative">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--foreground-tertiary)' }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome, CPF ou email..."
            className="input-premium w-full rounded-xl py-4 pl-12 pr-12 text-[14px] outline-none"
            style={{ color: 'var(--foreground)' }}
          />
          {isSearching && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-md transition-colors hover:bg-morus-surface-hover"
              style={{ color: 'var(--foreground-tertiary)' }}
              aria-label="Limpar busca"
            >
              <X size={16} />
            </button>
          )}
        </div>
        {/* Search hint */}
        {isSearching && (
          <p className="mt-2 text-center text-[12px]" style={{ color: 'var(--foreground-tertiary)' }}>
            {filteredData.length > 0
              ? `${filteredData.length} resultado${filteredData.length > 1 ? 's' : ''} encontrado${filteredData.length > 1 ? 's' : ''} para "${query}"`
              : `Nenhum resultado para "${query}"`}
          </p>
        )}
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
            {isSearching ? 'Resultados da Busca' : 'Buscas Recentes'}
          </h2>
          {!isSearching && (
            <button
              onClick={() => morusToast.info('Histórico limpo', { description: 'As buscas recentes foram removidas' })}
              className="rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors hover:bg-morus-surface"
              style={{ color: 'var(--foreground-tertiary)' }}
            >
              Limpar histórico
            </button>
          )}
        </div>
        {filteredData.length > 0 ? (
          <ModuleTable
            columns={[
              { key: 'nome', label: 'Nome' },
              { key: 'cpf', label: 'CPF' },
              { key: 'email', label: 'Email' },
              { key: 'status', label: 'Status' },
              { key: 'data', label: 'Data' },
            ]}
            data={filteredData}
          />
        ) : (
          <ModuleEmptyState
            icon={Search}
            title="Nenhum técnico encontrado"
            description={`Não encontramos resultados para "${query}". Tente buscar por outro nome, CPF ou email.`}
          />
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   2. MANUAL ENTRY PAGE
   ═══════════════════════════════════════════════════════════ */

export function ManualEntryPage() {
  const [form, setForm] = useState({
    nome: '',
    cpf: '',
    email: '',
    telefone: '',
    tipo: '',
    parc: '',
    atendente: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const flowSteps = [
    { label: 'Dados do Técnico', active: currentStep === 0, done: currentStep > 0 },
    { label: 'GO.ON', active: currentStep === 1, done: currentStep > 1 },
    { label: 'Tiflux', active: currentStep === 2, done: currentStep > 2 },
    { label: 'Contrato', active: currentStep === 3, done: currentStep > 3 },
    { label: 'Métricas', active: currentStep === 4, done: currentStep > 4 },
  ];

  const update = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isFormValid =
    form.nome.trim().length >= 3 &&
    form.cpf.trim().length >= 11 &&
    form.email.includes('@') &&
    form.tipo !== '' &&
    form.parc !== '';

  const handleSubmit = () => {
    if (!isFormValid || submitting) return;
    setSubmitting(true);
    morusToast.loading('Processando cadastro', {
      description: 'Enviando dados para GO.ON e Tiflux…',
    });
    setTimeout(() => {
      setSubmitting(false);
      setCurrentStep(5);
      morusToast.success('Cadastro concluído!', {
        description: `${form.nome} foi cadastrado com sucesso`,
        duration: 5000,
      });
    }, 2500);
  };

  const handleReset = () => {
    setForm({ nome: '', cpf: '', email: '', telefone: '', tipo: '', parc: '', atendente: '' });
    setCurrentStep(0);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Entrada Manual
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Cadastre um novo técnico manualmente no sistema
        </p>
      </div>

      {currentStep === 5 ? (
        /* Success state */
        <div
          className="mx-auto max-w-2xl rounded-xl border p-10 text-center"
          style={{
            background: 'var(--card)',
            borderColor: 'rgba(16, 185, 129, 0.2)',
          }}
        >
          <div
            className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{ background: 'rgba(16, 185, 129, 0.1)' }}
          >
            <CheckCircle2 size={30} className="text-morus-emerald" />
          </div>
          <h2 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
            Cadastro Concluído!
          </h2>
          <p className="mt-2 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
            {form.nome} foi cadastrado com sucesso no sistema.
          </p>
          <div
            className="mx-auto mt-6 max-w-sm rounded-lg p-4 text-left"
            style={{ background: 'var(--morus-surface)' }}
          >
            <div className="space-y-2 text-[12px]">
              <div className="flex justify-between">
                <span style={{ color: 'var(--foreground-tertiary)' }}>CPF</span>
                <span className="tabular-nums" style={{ color: 'var(--foreground)' }}>{form.cpf}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--foreground-tertiary)' }}>Email</span>
                <span style={{ color: 'var(--foreground)' }}>{form.email}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--foreground-tertiary)' }}>Tipo</span>
                <span style={{ color: 'var(--foreground)' }}>{form.tipo === 'direto' ? 'Direto' : 'Repasse'}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--foreground-tertiary)' }}>PARC</span>
                <span style={{ color: 'var(--foreground)' }}>{form.parc}</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="mt-6 rounded-lg bg-morus-emerald px-6 py-2.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
          >
            Novo Cadastro
          </button>
        </div>
      ) : (
        <div className="flex gap-8">
          <div className="flex-1">
            <div
              className="rounded-xl border p-6"
              style={{
                background: 'var(--card)',
                borderColor: 'var(--morus-border)',
              }}
            >
              <div className="grid grid-cols-2 gap-5">
                <div className="col-span-2">
                  <label
                    className="mb-1.5 block text-[12px] font-medium"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    value={form.nome}
                    onChange={(e) => update('nome', e.target.value)}
                    placeholder="Digite o nome completo"
                    className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none"
                    style={{ color: 'var(--foreground)' }}
                  />
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-[12px] font-medium"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    CPF
                  </label>
                  <input
                    type="text"
                    value={form.cpf}
                    onChange={(e) => update('cpf', e.target.value)}
                    placeholder="000.000.000-00"
                    className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none tabular-nums"
                    style={{ color: 'var(--foreground)' }}
                  />
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-[12px] font-medium"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="email@exemplo.com"
                    className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none"
                    style={{ color: 'var(--foreground)' }}
                  />
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-[12px] font-medium"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    Telefone
                  </label>
                  <input
                    type="tel"
                    value={form.telefone}
                    onChange={(e) => update('telefone', e.target.value)}
                    placeholder="(00) 00000-0000"
                    className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none tabular-nums"
                    style={{ color: 'var(--foreground)' }}
                  />
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-[12px] font-medium"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    Tipo
                  </label>
                  <select
                    value={form.tipo}
                    onChange={(e) => update('tipo', e.target.value)}
                    className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none appearance-none"
                    style={{ color: 'var(--foreground)' }}
                  >
                    <option value="" disabled>
                      Selecione o tipo
                    </option>
                    <option value="direto">Direto</option>
                    <option value="repasse">Repasse</option>
                  </select>
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-[12px] font-medium"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    PARC
                  </label>
                  <select
                    value={form.parc}
                    onChange={(e) => update('parc', e.target.value)}
                    className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none appearance-none"
                    style={{ color: 'var(--foreground)' }}
                  >
                    <option value="" disabled>
                      Selecione a PARC
                    </option>
                    <option value="PARC São Paulo">PARC São Paulo</option>
                    <option value="PARC Rio de Janeiro">PARC Rio de Janeiro</option>
                    <option value="PARC Minas Gerais">PARC Minas Gerais</option>
                  </select>
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-[12px] font-medium"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    Atendente
                  </label>
                  <select
                    value={form.atendente}
                    onChange={(e) => update('atendente', e.target.value)}
                    className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none appearance-none"
                    style={{ color: 'var(--foreground)' }}
                  >
                    <option value="" disabled>
                      Selecione o atendente
                    </option>
                    <option value="Renato Silva">Renato Silva</option>
                    <option value="Ana Costa">Ana Costa</option>
                  </select>
                </div>
              </div>

              {/* Validation hint */}
              {!isFormValid && (
                <p className="mt-4 text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>
                  Preencha nome, CPF, email, tipo e PARC para continuar
                </p>
              )}

              <div className="mt-8 flex items-center justify-between">
                <span className="text-[12px]" style={{ color: 'var(--foreground-tertiary)' }}>
                  {isFormValid ? 'Formulário válido ✓' : 'Campos obrigatórios pendentes'}
                </span>
                <button
                  onClick={handleSubmit}
                  disabled={!isFormValid || submitting}
                  className="flex items-center gap-2 rounded-lg bg-morus-emerald px-6 py-2.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Processando…
                    </>
                  ) : (
                    'Iniciar Cadastro'
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Flow Panel */}
          <div className="w-72 shrink-0">
            <div
              className="rounded-xl border p-5"
              style={{
                background: 'var(--card)',
                borderColor: 'var(--morus-border)',
              }}
            >
              <h3
                className="mb-5 text-[13px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--foreground-tertiary)' }}
              >
                Fluxo do Cadastro
              </h3>
              <div className="flex flex-col gap-1">
                {flowSteps.map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold"
                        style={{
                          background: step.active
                            ? 'var(--morus-emerald)'
                            : step.done
                              ? 'var(--morus-emerald-muted)'
                              : 'var(--morus-surface)',
                          color: step.active
                            ? '#fff'
                            : step.done
                              ? 'var(--morus-emerald)'
                              : 'var(--foreground-tertiary)',
                        }}
                      >
                        {step.done ? (
                          <Check size={13} />
                        ) : (
                          i + 1
                        )}
                      </div>
                      {i < flowSteps.length - 1 && (
                        <div
                          className="mt-1 h-4 w-px"
                          style={{
                            background:
                              step.done
                                ? 'var(--morus-emerald)'
                                : 'var(--morus-border)',
                          }}
                        />
                      )}
                    </div>
                    <span
                      className="text-[13px] font-medium"
                      style={{
                        color: step.active
                          ? 'var(--foreground)'
                          : 'var(--foreground-tertiary)',
                      }}
                    >
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   3. BASE TRANSFER PAGE
   ═══════════════════════════════════════════════════════════ */

export function BaseTransferPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Troca de Base
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Transfira um técnico entre PARCs de forma eficiente
        </p>
      </div>

      <div className="mx-auto max-w-3xl">
        <div
          className="rounded-xl border p-6"
          style={{
            background: 'var(--card)',
            borderColor: 'var(--morus-border)',
          }}
        >
          <div className="mb-6">
            <label
              className="mb-1.5 block text-[12px] font-medium"
              style={{ color: 'var(--foreground-secondary)' }}
            >
              Técnico
            </label>
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--foreground-tertiary)' }}
              />
              <input
                type="text"
                placeholder="Nome ou CPF do técnico"
                className="input-premium w-full rounded-lg py-2.5 pl-10 pr-4 text-[13px] outline-none"
                style={{ color: 'var(--foreground)' }}
              />
            </div>
          </div>

          {/* Transfer selectors */}
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label
                className="mb-1.5 block text-[12px] font-medium"
                style={{ color: 'var(--foreground-secondary)' }}
              >
                Base Atual
              </label>
              <select
                className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none appearance-none"
                style={{ color: 'var(--foreground)' }}
                defaultValue=""
              >
                <option value="" disabled>Selecione a base atual</option>
                <option value="sp">PARC São Paulo</option>
                <option value="rj">PARC Rio de Janeiro</option>
                <option value="mg">PARC Minas Gerais</option>
              </select>
            </div>

            <div className="mt-5">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ background: 'var(--morus-emerald-muted)' }}
              >
                <ArrowRight className="text-morus-emerald" size={18} />
              </div>
            </div>

            <div className="flex-1">
              <label
                className="mb-1.5 block text-[12px] font-medium"
                style={{ color: 'var(--foreground-secondary)' }}
              >
                Nova Base
              </label>
              <select
                className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none appearance-none"
                style={{ color: 'var(--foreground)' }}
                defaultValue=""
              >
                <option value="" disabled>Selecione a nova base</option>
                <option value="sp">PARC São Paulo</option>
                <option value="rj">PARC Rio de Janeiro</option>
                <option value="mg">PARC Minas Gerais</option>
              </select>
            </div>
          </div>

          {/* Current assignment card */}
          <div
            className="mt-6 rounded-lg p-4"
            style={{ background: 'var(--morus-surface)' }}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-morus-purple/10">
                <UserMinus size={16} className="text-morus-purple" />
              </div>
              <div>
                <p className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>
                  Atribuição Atual
                </p>
                <p className="text-[12px]" style={{ color: 'var(--foreground-tertiary)' }}>
                  Nenhum técnico selecionado
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button className="rounded-lg bg-morus-emerald px-5 py-2.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90">
              Executar Troca
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   4. DEACTIVATION PAGE
   ═══════════════════════════════════════════════════════════ */

export function DeactivationPage() {
  const [query, setQuery] = useState('');
  const [reason, setReason] = useState('');
  const [deactivated, setDeactivated] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const agents = [
    { nome: 'Carlos Eduardo Silva', cpf: '123.456.789-00', base: 'PARC São Paulo', initials: 'CE', ativo: true },
    { nome: 'Ana Beatriz Costa', cpf: '987.654.321-00', base: 'PARC Rio de Janeiro', initials: 'AB', ativo: true },
    { nome: 'Rafael Mendes Lima', cpf: '456.789.123-00', base: 'PARC Minas Gerais', initials: 'RM', ativo: true },
    { nome: 'Marcos Oliveira Pereira', cpf: '654.321.987-00', base: 'PARC Curitiba', initials: 'MO', ativo: true },
  ];

  const normalizedQuery = query.toLowerCase().trim();
  const filteredAgents = normalizedQuery === ''
    ? agents
    : agents.filter((a) =>
        a.nome.toLowerCase().includes(normalizedQuery) ||
        a.cpf.includes(normalizedQuery)
      );

  const selectedAgent = filteredAgents[0] ?? null;
  const canDeactivate = selectedAgent && reason !== '' && !deactivated;

  const handleDeactivate = () => {
    if (!selectedAgent) return;
    setDeactivated(true);
    setConfirmOpen(false);
    morusToast.warning('Agente desativado', {
      description: `${selectedAgent.nome} foi desativado do sistema`,
      duration: 5000,
    });
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Desativação
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Desative um agente do sistema com registro de motivo
        </p>
      </div>

      <div className="mx-auto max-w-2xl space-y-6">
        {/* Search */}
        <div
          className="rounded-xl border p-6"
          style={{
            background: 'var(--card)',
            borderColor: 'var(--morus-border)',
          }}
        >
          <label
            className="mb-1.5 block text-[12px] font-medium"
            style={{ color: 'var(--foreground-secondary)' }}
          >
            Buscar Agente
          </label>
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--foreground-tertiary)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setDeactivated(false);
              }}
              placeholder="Nome ou CPF do agente"
              className="input-premium w-full rounded-lg py-2.5 pl-10 pr-4 text-[13px] outline-none"
              style={{ color: 'var(--foreground)' }}
            />
          </div>
          {normalizedQuery !== '' && filteredAgents.length === 0 && (
            <p className="mt-2 text-[12px]" style={{ color: 'var(--foreground-tertiary)' }}>
              Nenhum agente encontrado para "{query}"
            </p>
          )}
        </div>

        {/* Agent Info */}
        {selectedAgent && (
          <div
            className="rounded-xl border p-6"
            style={{
              background: 'var(--card)',
              borderColor: 'var(--morus-border)',
            }}
          >
            <h3
              className="mb-4 text-[13px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--foreground-tertiary)' }}
            >
              Informações do Agente
            </h3>
            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl text-[14px] font-semibold"
                style={{
                  background: deactivated ? 'rgba(239, 68, 68, 0.1)' : 'var(--morus-emerald-muted)',
                  color: deactivated ? 'var(--morus-danger)' : 'var(--morus-emerald)',
                }}
              >
                {selectedAgent.initials}
              </div>
              <div>
                <p className="text-[14px] font-medium" style={{ color: 'var(--foreground)' }}>
                  {selectedAgent.nome}
                </p>
                <p className="text-[12px]" style={{ color: 'var(--foreground-secondary)' }}>
                  {selectedAgent.cpf} · {selectedAgent.base}
                </p>
              </div>
              <div className="ml-auto">
                {deactivated ? (
                  <StatusPill status="Desativado" variant="danger" />
                ) : (
                  <StatusPill status="Ativo" variant="success" />
                )}
              </div>
            </div>
          </div>
        )}

        {/* Reason */}
        <div
          className="rounded-xl border p-6"
          style={{
            background: 'var(--card)',
            borderColor: 'var(--morus-border)',
          }}
        >
          <label
            className="mb-1.5 block text-[12px] font-medium"
            style={{ color: 'var(--foreground-secondary)' }}
          >
            Motivo da Desativação
          </label>
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            disabled={deactivated}
            className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none appearance-none disabled:opacity-50"
            style={{ color: 'var(--foreground)' }}
          >
            <option value="" disabled>Selecione o motivo</option>
            <option value="resignation">Rescisão voluntária</option>
            <option value="termination">Desligamento por justa causa</option>
            <option value="inactivity">Inatividade prolongada</option>
            <option value="transfer">Transferência para outra PARC</option>
            <option value="other">Outro</option>
          </select>
        </div>

        {/* Confirmation warning */}
        {!deactivated && (
          <div
            className="rounded-xl border p-6"
            style={{
              background: 'rgba(239, 68, 68, 0.04)',
              borderColor: 'rgba(239, 68, 68, 0.15)',
            }}
          >
            <div className="flex items-start gap-3">
              <AlertTriangle size={18} className="mt-0.5 text-morus-danger" />
              <div>
                <p className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>
                  Confirmação Necessária
                </p>
                <p className="mt-1 text-[12px]" style={{ color: 'var(--foreground-secondary)' }}>
                  Esta ação irá desativar o agente e cancelar todos os seus chamados ativos. Esta operação não pode ser desfeita automaticamente.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Success state */}
        {deactivated && (
          <div
            className="rounded-xl border p-6"
            style={{
              background: 'rgba(16, 185, 129, 0.04)',
              borderColor: 'rgba(16, 185, 129, 0.15)',
            }}
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 size={18} className="mt-0.5 text-morus-emerald" />
              <div>
                <p className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>
                  Agente Desativado com Sucesso
                </p>
                <p className="mt-1 text-[12px]" style={{ color: 'var(--foreground-secondary)' }}>
                  {selectedAgent?.nome} foi desativado. Chamados ativos foram cancelados.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3">
          {deactivated ? (
            <button
              onClick={() => {
                setDeactivated(false);
                setReason('');
                setQuery('');
              }}
              className="rounded-lg border px-5 py-2.5 text-[13px] font-medium transition-colors hover:bg-morus-surface-hover"
              style={{ borderColor: 'var(--morus-border)', color: 'var(--foreground-secondary)' }}
            >
              Nova Desativação
            </button>
          ) : (
            <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
              <button
                onClick={() => setConfirmOpen(true)}
                disabled={!canDeactivate}
                className="rounded-lg bg-morus-danger px-5 py-2.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Desativar Agente
              </button>
              <AlertDialogContent style={{ background: 'var(--card)', borderColor: 'var(--morus-border)' }}>
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2" style={{ color: 'var(--foreground)' }}>
                    <AlertTriangle size={18} className="text-morus-danger" />
                    Confirmar Desativação
                  </AlertDialogTitle>
                  <AlertDialogDescription style={{ color: 'var(--foreground-secondary)' }}>
                    Você está prestes a desativar <strong style={{ color: 'var(--foreground)' }}>{selectedAgent?.nome}</strong>.
                    Esta ação cancelará todos os chamados ativos e não pode ser desfeita automaticamente.
                    Deseja continuar?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel style={{ background: 'var(--morus-surface)', borderColor: 'var(--morus-border)', color: 'var(--foreground-secondary)' }}>
                    Cancelar
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDeactivate}
                    style={{ background: 'var(--morus-danger)', color: '#fff' }}
                  >
                    Sim, Desativar
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   5. CANCEL TICKET PAGE
   ═══════════════════════════════════════════════════════════ */

export function CancelTicketPage() {
  const [ticketNumber, setTicketNumber] = useState('');
  const [cancelReason, setCancelReason] = useState('');
  const [cancelled, setCancelled] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const isValidTicket = ticketNumber.trim().length >= 8;
  const canCancel = isValidTicket && cancelReason !== '' && !cancelled;

  const handleCancel = () => {
    setCancelled(true);
    setConfirmOpen(false);
    morusToast.success('Chamado cancelado', {
      description: `Ticket ${ticketNumber} foi cancelado com sucesso`,
      duration: 5000,
    });
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Cancelar Chamado
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Cancele um chamado existente informando o número do ticket
        </p>
      </div>

      <div className="mx-auto max-w-lg">
        <div
          className="rounded-xl border p-8 text-center"
          style={{
            background: 'var(--card)',
            borderColor: cancelled ? 'rgba(16, 185, 129, 0.2)' : 'var(--morus-border)',
          }}
        >
          <div
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{ background: cancelled ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.08)' }}
          >
            {cancelled ? (
              <CheckCircle2 size={24} className="text-morus-emerald" />
            ) : (
              <XCircle size={24} className="text-morus-danger" />
            )}
          </div>

          <h2 className="text-[15px] font-semibold" style={{ color: 'var(--foreground)' }}>
            {cancelled ? 'Chamado Cancelado' : 'Número do Chamado'}
          </h2>
          <p
            className="mt-1 text-[12px]"
            style={{ color: 'var(--foreground-tertiary)' }}
          >
            {cancelled
              ? `O ticket ${ticketNumber} foi cancelado com sucesso`
              : 'Digite o número do ticket que deseja cancelar'}
          </p>

          <input
            type="text"
            value={ticketNumber}
            onChange={(e) => {
              setTicketNumber(e.target.value);
              setCancelled(false);
            }}
            disabled={cancelled}
            placeholder="Ex: CH-20250112-0042"
            className="input-premium mx-auto mt-6 block w-full rounded-xl px-5 py-3.5 text-center text-[15px] font-medium tracking-wider outline-none tabular-nums disabled:opacity-50"
            style={{ color: 'var(--foreground)' }}
          />

          {/* Reason dropdown */}
          {!cancelled && (
            <div className="mt-4 text-left">
              <label
                className="mb-1.5 block text-[12px] font-medium"
                style={{ color: 'var(--foreground-secondary)' }}
              >
                Motivo do Cancelamento
              </label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none appearance-none"
                style={{ color: 'var(--foreground)' }}
              >
                <option value="" disabled>Selecione o motivo</option>
                <option value="duplicado">Chamado duplicado</option>
                <option value="resolvido">Problema resolvido pelo cliente</option>
                <option value="erro">Erro de cadastramento</option>
                <option value="outros">Outros</option>
              </select>
            </div>
          )}

          {ticketNumber && !cancelled && (
            <div
              className="mx-auto mt-5 inline-flex items-center gap-2 rounded-lg px-3.5 py-2"
              style={{ background: 'var(--morus-surface)' }}
            >
              <span className="status-dot status-dot-warning" />
              <span
                className="text-[12px] font-medium"
                style={{ color: 'var(--morus-amber)' }}
              >
                Em andamento
              </span>
            </div>
          )}

          {cancelled && (
            <div
              className="mx-auto mt-5 inline-flex items-center gap-2 rounded-lg px-3.5 py-2"
              style={{ background: 'rgba(16, 185, 129, 0.08)' }}
            >
              <span className="status-dot status-dot-success" />
              <span
                className="text-[12px] font-medium"
                style={{ color: 'var(--morus-emerald)' }}
              >
                Cancelado
              </span>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-center gap-3">
          {cancelled ? (
            <button
              onClick={() => {
                setCancelled(false);
                setTicketNumber('');
                setCancelReason('');
              }}
              className="rounded-lg border px-6 py-2.5 text-[13px] font-medium transition-colors hover:bg-morus-surface-hover"
              style={{ borderColor: 'var(--morus-border)', color: 'var(--foreground-secondary)' }}
            >
              Novo Cancelamento
            </button>
          ) : (
            <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
              <button
                onClick={() => setConfirmOpen(true)}
                disabled={!canCancel}
                className="rounded-lg bg-morus-danger px-6 py-2.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Cancelar Chamado
              </button>
              <AlertDialogContent style={{ background: 'var(--card)', borderColor: 'var(--morus-border)' }}>
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2" style={{ color: 'var(--foreground)' }}>
                    <XCircle size={18} className="text-morus-danger" />
                    Confirmar Cancelamento
                  </AlertDialogTitle>
                  <AlertDialogDescription style={{ color: 'var(--foreground-secondary)' }}>
                    Você está prestes a cancelar o chamado <strong style={{ color: 'var(--foreground)' }}>{ticketNumber}</strong>.
                    Esta ação não pode ser desfeita. Deseja continuar?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel style={{ background: 'var(--morus-surface)', borderColor: 'var(--morus-border)', color: 'var(--foreground-secondary)' }}>
                    Voltar
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleCancel}
                    style={{ background: 'var(--morus-danger)', color: '#fff' }}
                  >
                    Sim, Cancelar
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   6. CONTRACTS PAGE
   ═══════════════════════════════════════════════════════════ */

type ContractStatus = 'Pendente' | 'Assinado' | 'Expirado';
type StatusVariant = 'success' | 'danger' | 'muted' | 'warning' | 'info';

type ContractRow = {
  id: string;
  tecnico: string;
  tipo: 'Direto' | 'Repasse';
  enviado: string;
  status: ContractStatus;
  statusVariant: StatusVariant;
  cpf: string;
  email: string;
  base: string;
  valor: string;
  vigencia: string;
  documento: string;
  timelineStep: number; // 1=Enviado, 2=Visualizado, 3=Assinado
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
}

export function ContractsPage() {
  const [activeTab, setActiveTab] = useState('Todos');
  const [selectedContract, setSelectedContract] = useState<ContractRow | null>(
    null,
  );

  const tabs = ['Todos', 'Pendentes', 'Assinados', 'Expirados'];

  const stats = [
    { label: 'Pendentes', value: '7', color: 'var(--morus-amber)' },
    { label: 'Assinados', value: '234', color: 'var(--morus-emerald)' },
    { label: 'Expirados', value: '3', color: 'var(--morus-danger)' },
  ];

  const contractsData: ContractRow[] = [
    {
      id: 'CT-2025-0142',
      tecnico: 'Carlos Eduardo Silva',
      tipo: 'Direto',
      enviado: '10/01/2025',
      status: 'Pendente',
      statusVariant: 'warning',
      cpf: '123.456.789-00',
      email: 'carlos.silva@email.com',
      base: 'PARC SP — São Paulo/SP',
      valor: 'R$ 2.450,00',
      vigencia: '12 meses',
      documento: 'contrato_carlos_silva_0142.pdf',
      timelineStep: 2,
    },
    {
      id: 'CT-2025-0141',
      tecnico: 'Ana Beatriz Costa',
      tipo: 'Repasse',
      enviado: '09/01/2025',
      status: 'Assinado',
      statusVariant: 'success',
      cpf: '987.654.321-00',
      email: 'ana.costa@email.com',
      base: 'PARC RJ — Rio de Janeiro/RJ',
      valor: 'R$ 1.890,00',
      vigencia: '6 meses',
      documento: 'contrato_ana_costa_0141.pdf',
      timelineStep: 3,
    },
    {
      id: 'CT-2025-0140',
      tecnico: 'Rafael Mendes Lima',
      tipo: 'Direto',
      enviado: '08/01/2025',
      status: 'Assinado',
      statusVariant: 'success',
      cpf: '456.789.123-00',
      email: 'rafael.lima@email.com',
      base: 'PARC BH — Belo Horizonte/MG',
      valor: 'R$ 3.200,00',
      vigencia: '12 meses',
      documento: 'contrato_rafael_lima_0140.pdf',
      timelineStep: 3,
    },
    {
      id: 'CT-2025-0139',
      tecnico: 'Juliana Ferreira',
      tipo: 'Direto',
      enviado: '07/01/2025',
      status: 'Expirado',
      statusVariant: 'danger',
      cpf: '321.654.987-00',
      email: 'juliana.ferreira@email.com',
      base: 'PARC CWB — Curitiba/PR',
      valor: 'R$ 2.100,00',
      vigencia: '12 meses',
      documento: 'contrato_juliana_ferreira_0139.pdf',
      timelineStep: 1,
    },
    {
      id: 'CT-2025-0138',
      tecnico: 'Marcos Oliveira',
      tipo: 'Repasse',
      enviado: '06/01/2025',
      status: 'Pendente',
      statusVariant: 'warning',
      cpf: '654.321.987-00',
      email: 'marcos.oliveira@email.com',
      base: 'PARC POA — Porto Alegre/RS',
      valor: 'R$ 1.750,00',
      vigencia: '6 meses',
      documento: 'contrato_marcos_oliveira_0138.pdf',
      timelineStep: 1,
    },
  ];

  const filteredContracts = useMemo(() => {
    const statusMap: Record<string, ContractStatus | undefined> = {
      Todos: undefined,
      Pendentes: 'Pendente',
      Assinados: 'Assinado',
      Expirados: 'Expirado',
    };
    const statusFilter = statusMap[activeTab];
    if (!statusFilter) return contractsData;
    return contractsData.filter((c) => c.status === statusFilter);
  }, [activeTab]);

  const timeline = [
    { step: 1, label: 'Enviado', desc: 'Contrato enviado ao técnico' },
    { step: 2, label: 'Visualizado', desc: 'Técnico abriu o documento' },
    { step: 3, label: 'Assinado', desc: 'Assinatura digital concluída' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Contratos
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Gerencie os contratos e termos de adesão dos técnicos
        </p>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border p-5"
            style={{
              background: 'var(--card)',
              borderColor: 'var(--morus-border)',
            }}
          >
            <p
              className="text-[12px] font-medium"
              style={{ color: 'var(--foreground-tertiary)' }}
            >
              {s.label}
            </p>
            <p
              className="mt-2 text-2xl font-semibold tabular-nums"
              style={{ color: s.color }}
            >
              {s.value}
            </p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div
        className="mb-5 flex gap-1 rounded-lg p-1"
        style={{ background: 'var(--morus-surface)' }}
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="rounded-md px-3.5 py-1.5 text-[12px] font-medium transition-colors"
            style={{
              color:
                activeTab === tab
                  ? 'var(--foreground)'
                  : 'var(--foreground-tertiary)',
              background:
                activeTab === tab ? 'var(--card)' : 'transparent',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Custom clickable-row table */}
      <div
        className="overflow-hidden rounded-xl border"
        style={{
          borderColor: 'var(--morus-border)',
          background: 'var(--card)',
        }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr style={{ background: 'var(--morus-surface)' }}>
                {['Técnico', 'Tipo', 'Enviado', 'Status', 'Ações'].map(
                  (label, idx) => (
                    <th
                      key={label}
                      className="px-4 py-3 text-[11px] font-medium uppercase tracking-wider"
                      style={{
                        color: 'var(--foreground-tertiary)',
                        textAlign: idx === 4 ? 'right' : 'left',
                      }}
                    >
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {filteredContracts.map((contract) => (
                <tr
                  key={contract.id}
                  className="transition-colors duration-100 cursor-pointer"
                  style={{ borderTop: '1px solid var(--morus-border)' }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      'var(--morus-surface-hover)')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = '')
                  }
                  onClick={() => setSelectedContract(contract)}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold"
                        style={{
                          background: 'var(--morus-emerald-muted)',
                          color: 'var(--morus-emerald)',
                        }}
                      >
                        {getInitials(contract.tecnico)}
                      </div>
                      <div className="min-w-0">
                        <p
                          className="truncate font-medium"
                          style={{ color: 'var(--foreground)' }}
                        >
                          {contract.tecnico}
                        </p>
                        <p
                          className="text-[11px] tabular-nums"
                          style={{ color: 'var(--foreground-tertiary)' }}
                        >
                          {contract.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td
                    className="px-4 py-3"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    {contract.tipo}
                  </td>
                  <td
                    className="px-4 py-3 tabular-nums"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    {contract.enviado}
                  </td>
                  <td className="px-4 py-3">
                    <StatusPill
                      status={contract.status}
                      variant={contract.statusVariant}
                    />
                  </td>
                  <td
                    className="px-4 py-3 text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-morus-surface-hover"
                          style={{ color: 'var(--foreground-tertiary)' }}
                          aria-label="Ações do contrato"
                        >
                          <MoreHorizontal size={16} />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-44"
                        style={{
                          background: 'var(--card)',
                          borderColor: 'var(--morus-border)',
                        }}
                      >
                        <DropdownMenuItem
                          className="cursor-pointer gap-2 text-[13px]"
                          onClick={() => setSelectedContract(contract)}
                        >
                          <Eye size={14} />
                          Ver Detalhes
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer gap-2 text-[13px]">
                          <Send size={14} />
                          Reenviar
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer gap-2 text-[13px]">
                          <Download size={14} />
                          Baixar PDF
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Sheet */}
      <Sheet
        open={selectedContract !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedContract(null);
        }}
      >
        {selectedContract && (
          <SheetContent
            side="right"
            className="w-[400px] sm:max-w-[400px] p-0 flex flex-col"
            style={{
              background: 'var(--card)',
              borderColor: 'var(--morus-border)',
            }}
          >
            <SheetHeader
              className="p-5 border-b"
              style={{ borderColor: 'var(--morus-border)' }}
            >
              <div className="flex items-start justify-between pr-8 gap-3">
                <div className="min-w-0">
                  <SheetTitle
                    className="text-[15px] font-semibold tabular-nums"
                    style={{ color: 'var(--foreground)' }}
                  >
                    {selectedContract.id}
                  </SheetTitle>
                  <p
                    className="mt-0.5 text-[12px]"
                    style={{ color: 'var(--foreground-tertiary)' }}
                  >
                    Contrato · {selectedContract.tipo}
                  </p>
                </div>
                <StatusPill
                  status={selectedContract.status}
                  variant={selectedContract.statusVariant}
                />
              </div>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Technician info */}
              <section>
                <p
                  className="mb-3 text-[11px] font-medium uppercase tracking-wider"
                  style={{ color: 'var(--foreground-tertiary)' }}
                >
                  Técnico
                </p>
                <div
                  className="flex items-center gap-3 rounded-xl border p-4"
                  style={{
                    borderColor: 'var(--morus-border)',
                    background: 'var(--morus-surface)',
                  }}
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold"
                    style={{
                      background: 'var(--morus-emerald-muted)',
                      color: 'var(--morus-emerald)',
                    }}
                  >
                    {getInitials(selectedContract.tecnico)}
                  </div>
                  <div className="min-w-0">
                    <p
                      className="text-[14px] font-semibold truncate"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {selectedContract.tecnico}
                    </p>
                    <p
                      className="text-[12px] tabular-nums"
                      style={{ color: 'var(--foreground-tertiary)' }}
                    >
                      CPF {selectedContract.cpf}
                    </p>
                  </div>
                </div>
                <div className="mt-2 space-y-2">
                  <div
                    className="flex items-center justify-between rounded-lg border px-3 py-2"
                    style={{ borderColor: 'var(--morus-border)' }}
                  >
                    <span
                      className="text-[12px]"
                      style={{ color: 'var(--foreground-tertiary)' }}
                    >
                      Email
                    </span>
                    <span
                      className="truncate text-[12px] ml-2"
                      style={{ color: 'var(--foreground-secondary)' }}
                    >
                      {selectedContract.email}
                    </span>
                  </div>
                  <div
                    className="flex items-center justify-between rounded-lg border px-3 py-2"
                    style={{ borderColor: 'var(--morus-border)' }}
                  >
                    <span
                      className="text-[12px]"
                      style={{ color: 'var(--foreground-tertiary)' }}
                    >
                      Base
                    </span>
                    <span
                      className="text-[12px] text-right ml-2"
                      style={{ color: 'var(--foreground-secondary)' }}
                    >
                      {selectedContract.base}
                    </span>
                  </div>
                </div>
              </section>

              {/* Contract details */}
              <section>
                <p
                  className="mb-3 text-[11px] font-medium uppercase tracking-wider"
                  style={{ color: 'var(--foreground-tertiary)' }}
                >
                  Detalhes do Contrato
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div
                    className="rounded-lg border p-3"
                    style={{ borderColor: 'var(--morus-border)' }}
                  >
                    <p
                      className="text-[11px]"
                      style={{ color: 'var(--foreground-tertiary)' }}
                    >
                      Tipo
                    </p>
                    <p
                      className="mt-1 text-[13px] font-medium"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {selectedContract.tipo}
                    </p>
                  </div>
                  <div
                    className="rounded-lg border p-3"
                    style={{ borderColor: 'var(--morus-border)' }}
                  >
                    <p
                      className="text-[11px]"
                      style={{ color: 'var(--foreground-tertiary)' }}
                    >
                      Valor
                    </p>
                    <p
                      className="mt-1 text-[13px] font-semibold tabular-nums"
                      style={{ color: 'var(--morus-emerald)' }}
                    >
                      {selectedContract.valor}
                    </p>
                  </div>
                  <div
                    className="rounded-lg border p-3"
                    style={{ borderColor: 'var(--morus-border)' }}
                  >
                    <p
                      className="text-[11px]"
                      style={{ color: 'var(--foreground-tertiary)' }}
                    >
                      Vigência
                    </p>
                    <p
                      className="mt-1 text-[13px] font-medium"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {selectedContract.vigencia}
                    </p>
                  </div>
                  <div
                    className="rounded-lg border p-3"
                    style={{ borderColor: 'var(--morus-border)' }}
                  >
                    <p
                      className="text-[11px]"
                      style={{ color: 'var(--foreground-tertiary)' }}
                    >
                      Enviado
                    </p>
                    <p
                      className="mt-1 text-[13px] font-medium tabular-nums"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {selectedContract.enviado}
                    </p>
                  </div>
                </div>
                <div
                  className="mt-2 flex items-center gap-2 rounded-lg border p-3"
                  style={{ borderColor: 'var(--morus-border)' }}
                >
                  <FileText
                    size={14}
                    className="shrink-0"
                    style={{ color: 'var(--morus-emerald)' }}
                  />
                  <span
                    className="truncate text-[12px]"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    {selectedContract.documento}
                  </span>
                </div>
              </section>

              {/* Timeline */}
              <section>
                <p
                  className="mb-3 text-[11px] font-medium uppercase tracking-wider"
                  style={{ color: 'var(--foreground-tertiary)' }}
                >
                  Status do Contrato
                </p>
                <div className="space-y-0">
                  {timeline.map((item, i) => {
                    const isComplete =
                      selectedContract.timelineStep >= item.step;
                    const isCurrent =
                      selectedContract.timelineStep === item.step;
                    const isLast = i === timeline.length - 1;
                    return (
                      <div key={item.step} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div
                            className="flex h-6 w-6 items-center justify-center rounded-full shrink-0"
                            style={{
                              background: isComplete
                                ? 'var(--morus-emerald)'
                                : 'var(--morus-surface)',
                              border: `1px solid ${
                                isComplete
                                  ? 'var(--morus-emerald)'
                                  : 'var(--morus-border)'
                              }`,
                            }}
                          >
                            {isComplete ? (
                              <CheckCircle2 size={14} className="text-white" />
                            ) : (
                              <Clock
                                size={12}
                                style={{
                                  color: 'var(--foreground-tertiary)',
                                }}
                              />
                            )}
                          </div>
                          {!isLast && (
                            <div
                              className="w-px flex-1 my-1"
                              style={{
                                background: isComplete
                                  ? 'var(--morus-emerald)'
                                  : 'var(--morus-border)',
                                minHeight: 18,
                              }}
                            />
                          )}
                        </div>
                        <div className="pb-4 last:pb-0">
                          <p
                            className="text-[13px] font-medium flex items-center gap-2"
                            style={{
                              color:
                                isComplete || isCurrent
                                  ? 'var(--foreground)'
                                  : 'var(--foreground-tertiary)',
                            }}
                          >
                            {item.label}
                            {isCurrent && (
                              <span
                                className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                                style={{
                                  background: 'var(--morus-emerald-muted)',
                                  color: 'var(--morus-emerald)',
                                }}
                              >
                                atual
                              </span>
                            )}
                          </p>
                          <p
                            className="mt-0.5 text-[11px]"
                            style={{ color: 'var(--foreground-tertiary)' }}
                          >
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            <SheetFooter
              className="border-t p-4 flex-row gap-2"
              style={{
                borderColor: 'var(--morus-border)',
                background: 'var(--card)',
              }}
            >
              <button
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-[12px] font-medium transition-colors hover:bg-morus-surface-hover"
                style={{
                  borderColor: 'var(--morus-border)',
                  color: 'var(--foreground-secondary)',
                }}
                onClick={() => {
                  morusToast.success('Contrato reenviado', {
                    description: selectedContract
                      ? `${selectedContract.id} enviado para ${selectedContract.tecnico}`
                      : 'Contrato reenviado para assinatura',
                    action: {
                      label: 'Ver fila',
                      onClick: () => {},
                    },
                  });
                }}
              >
                <Send size={13} />
                Reenviar
              </button>
              <button
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-[12px] font-medium transition-colors hover:bg-morus-surface-hover"
                style={{
                  borderColor: 'var(--morus-border)',
                  color: 'var(--foreground-secondary)',
                }}
                onClick={() => {
                  morusToast.info('Baixando PDF', {
                    description: selectedContract
                      ? `Preparando ${selectedContract.documento}`
                      : 'Preparando documento para download',
                  });
                }}
              >
                <Download size={13} />
                Baixar PDF
              </button>
              <button
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-[12px] font-medium transition-colors hover:opacity-90"
                style={{
                  borderColor: 'var(--morus-danger)',
                  color: 'var(--morus-danger)',
                  background: 'rgba(239, 68, 68, 0.06)',
                }}
                onClick={() => {
                  morusToast.warning('Contrato arquivado', {
                    description: selectedContract
                      ? `${selectedContract.id} movido para o arquivo`
                      : 'Contrato movido para o arquivo',
                    duration: 3000,
                  });
                }}
              >
                <Archive size={13} />
                Arquivar
              </button>
            </SheetFooter>
          </SheetContent>
        )}
      </Sheet>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   7. TIFLUX PAGE
   ═══════════════════════════════════════════════════════════ */

export function TifluxPage() {
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState('12/01/2025 — 14:32');

  const [syncHistory, setSyncHistory] = useState([
    { data: '12/01/2025 14:32', tipo: 'Completa', registros: '1.247', status: <StatusPill status="Sucesso" variant="success" /> },
    { data: '12/01/2025 08:00', tipo: 'Automática', registros: '23', status: <StatusPill status="Sucesso" variant="success" /> },
    { data: '11/01/2025 14:32', tipo: 'Automática', registros: '45', status: <StatusPill status="Sucesso" variant="success" /> },
    { data: '11/01/2025 08:00', tipo: 'Automática', registros: '12', status: <StatusPill status="Sucesso" variant="success" /> },
    { data: '10/01/2025 14:32', tipo: 'Completa', registros: '1.189', status: <StatusPill status="Sucesso" variant="success" /> },
  ]);

  const handleSync = () => {
    if (syncing) return;
    setSyncing(true);
    morusToast.loading('Sincronizando com Tiflux', {
      description: 'Buscando registros atualizados…',
    });
    setTimeout(() => {
      const now = new Date();
      const ts = `${String(now.getDate()).padStart(2, '0')}/01/2025 ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const count = Math.floor(Math.random() * 50) + 10;
      setSyncHistory((prev) => [
        { data: ts, tipo: 'Manual', registros: String(count), status: <StatusPill status="Sucesso" variant="success" /> },
        ...prev,
      ]);
      setLastSync(ts);
      setSyncing(false);
      morusToast.success('Sincronização concluída', {
        description: `${count} registros processados com sucesso`,
      });
    }, 2200);
  };

  const stats = [
    { label: 'Registros Sincronizados', value: '8.427', icon: Database, color: 'var(--morus-emerald)' },
    { label: 'Chamados Abertos', value: '128', icon: Inbox, color: 'var(--morus-amber)' },
    { label: 'Taxa de Sucesso', value: '99.2%', icon: CheckCircle2, color: 'var(--morus-info)' },
    { label: 'Próxima Sincronização', value: '15 min', icon: Clock, color: 'var(--morus-purple)' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
            Tiflux
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
            Monitore e gerencie a integração com o Tiflux
          </p>
        </div>
        <button
          onClick={handleSync}
          disabled={syncing}
          className="flex items-center gap-2 rounded-lg bg-morus-emerald px-4 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          <RefreshCw size={14} className={syncing ? 'animate-spin' : ''} />
          {syncing ? 'Sincronizando…' : 'Sincronizar Agora'}
        </button>
      </div>

      {/* Stats Row */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="card-premium rounded-xl p-5"
              style={{ background: 'var(--card)' }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{ background: `${stat.color === 'var(--morus-emerald)' ? 'rgba(16,185,129,0.1)' : stat.color === 'var(--morus-amber)' ? 'rgba(245,158,11,0.1)' : stat.color === 'var(--morus-info)' ? 'rgba(59,130,246,0.1)' : 'rgba(139,92,246,0.1)'}` }}
                >
                  <Icon size={15} style={{ color: stat.color }} />
                </div>
                <span className="text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--foreground-tertiary)' }}>
                  {stat.label}
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums" style={{ color: 'var(--foreground)' }}>
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Status Card */}
      <div
        className="card-premium mb-6 rounded-xl p-6"
        style={{ background: 'var(--card)' }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl"
              style={{ background: 'rgba(245, 158, 11, 0.1)' }}
            >
              <Zap size={20} className="text-morus-amber" />
            </div>
            <div>
              <p className="text-[14px] font-medium" style={{ color: 'var(--foreground)' }}>
                Conexão Tiflux
              </p>
              <div className="mt-0.5 flex items-center gap-2">
                <span className={`status-dot status-dot-success ${syncing ? 'status-dot-animated' : ''}`} />
                <span
                  className="text-[12px] font-medium"
                  style={{ color: 'var(--morus-emerald)' }}
                >
                  {syncing ? 'Sincronizando…' : 'Conectado'}
                </span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p
              className="text-[12px]"
              style={{ color: 'var(--foreground-tertiary)' }}
            >
              Última sincronização
            </p>
            <p
              className="text-[13px] font-medium tabular-nums"
              style={{ color: 'var(--foreground-secondary)' }}
            >
              {lastSync}
            </p>
          </div>
        </div>
        {syncing && (
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>
                Processando registros…
              </span>
              <span className="text-[11px] tabular-nums" style={{ color: 'var(--morus-emerald)' }}>
                em andamento
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full" style={{ background: 'var(--morus-surface)' }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: '40%',
                  background: 'linear-gradient(90deg, transparent, var(--morus-emerald), transparent)',
                  backgroundSize: '200% 100%',
                  animation: 'morus-shimmer 1.5s infinite',
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Sync History */}
      <h2 className="mb-4 text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
        Histórico de Sincronização
      </h2>
      <ModuleTable
        columns={[
          { key: 'data', label: 'Data' },
          { key: 'tipo', label: 'Tipo' },
          { key: 'registros', label: 'Registros' },
          { key: 'status', label: 'Status' },
        ]}
        data={syncHistory}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   8. METRICS CENTER PAGE
   ═══════════════════════════════════════════════════════════ */

function MetricsBarTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-lg px-3 py-2 text-[12px] shadow-xl"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--morus-border)',
      }}
    >
      <div style={{ color: 'var(--foreground-secondary)' }}>{label}</div>
      <div className="mt-1 font-semibold tabular-nums" style={{ color: '#10B981' }}>
        {payload[0].value} operações
      </div>
    </div>
  );
}

function BasesBarTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div
      className="rounded-lg px-3 py-2 text-[12px] shadow-xl"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--morus-border)',
      }}
    >
      <div style={{ color: 'var(--foreground-secondary)' }}>{item.name}</div>
      <div className="mt-1 font-semibold tabular-nums" style={{ color: item.color }}>
        {item.value} operações
      </div>
    </div>
  );
}

export function MetricsCenterPage() {
  const [dateRange, setDateRange] = useState('7d');

  const dateTabs = [
    { key: '7d', label: 'Últimos 7 dias' },
    { key: '30d', label: 'Últimos 30 dias' },
    { key: '90d', label: 'Últimos 90 dias' },
    { key: 'month', label: 'Este mês' },
  ];

  const metrics = [
    { label: 'Cadastros', value: '47', change: '+12%', up: true, icon: UserPlus, color: '#10B981' },
    { label: 'Chamados Abertos', value: '128', change: '-5%', up: false, icon: Inbox, color: '#F59E0B' },
    { label: 'Tempo Médio', value: '2.4h', change: '-18%', up: true, icon: Clock, color: '#8B5CF6' },
    { label: 'Contratos Assinados', value: '39', change: '+8%', up: true, icon: FileText, color: '#3B82F6' },
  ];

  const operationsData = useMemo(() => {
    if (dateRange === '7d') {
      const labels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
      return labels.map((d, i) => ({
        day: d,
        value: Math.floor(28 + Math.sin(i * 0.7) * 8 + i * 2),
      }));
    }
    if (dateRange === '90d') {
      return Array.from({ length: 13 }, (_, i) => ({
        day: `S${i + 1}`,
        value: Math.floor(120 + Math.sin(i * 0.5) * 30 + i * 4),
      }));
    }
    // 30d and month share a daily cadence with slightly different shapes
    const days = dateRange === 'month' ? 31 : 30;
    return Array.from({ length: days }, (_, i) => ({
      day: `${i + 1}`,
      value: Math.floor(22 + Math.sin(i * 0.4) * 10 + (i > 20 ? 12 : 0) + (i % 7 === 0 ? 4 : 0)),
    }));
  }, [dateRange]);

  const topBases = [
    { name: 'PARC SP', value: 412, color: '#10B981' },
    { name: 'PARC RJ', value: 318, color: '#8B5CF6' },
    { name: 'PARC BH', value: 246, color: '#F59E0B' },
    { name: 'PARC CWB', value: 184, color: '#3B82F6' },
    { name: 'PARC POA', value: 132, color: '#EC4899' },
  ];

  const insights = [
    { icon: TrendingUp, color: '#10B981', text: 'Cadastros cresceram 12% esta semana' },
    { icon: AlertCircle, color: '#F59E0B', text: 'Tempo médio de atendimento reduziu 18%' },
    { icon: CheckCircle2, color: '#10B981', text: '39 contratos assinados no período' },
    { icon: Activity, color: '#3B82F6', text: 'PARC SP lidera o volume operacional' },
  ];

  const rangeLabel = dateTabs.find((t) => t.key === dateRange)?.label ?? '';
  const totalBases = topBases.reduce((sum, b) => sum + b.value, 0);
  const showEveryTick = dateRange === '7d' || dateRange === '90d';

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Central de Métricas
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Acompanhe os indicadores de desempenho operacional
        </p>
      </div>

      {/* Date Range */}
      <div
        className="mb-6 inline-flex gap-1 rounded-lg p-1"
        style={{ background: 'var(--morus-surface)' }}
      >
        {dateTabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setDateRange(t.key)}
            className="rounded-md px-3.5 py-1.5 text-[12px] font-medium transition-colors"
            style={{
              color: dateRange === t.key ? 'var(--foreground)' : 'var(--foreground-tertiary)',
              background: dateRange === t.key ? 'var(--card)' : 'transparent',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Metric Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 stagger-children">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="card-premium relative overflow-hidden rounded-xl border p-5"
              style={{
                background: 'var(--card)',
                borderColor: 'var(--morus-border)',
              }}
            >
              {/* Accent bar */}
              <div
                className="absolute left-0 top-0 h-full w-1"
                style={{ background: m.color }}
              />
              <div className="flex items-start justify-between">
                <p
                  className="text-[12px] font-medium"
                  style={{ color: 'var(--foreground-tertiary)' }}
                >
                  {m.label}
                </p>
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{
                    background: `${m.color}15`,
                    color: m.color,
                  }}
                >
                  <Icon size={16} strokeWidth={2} />
                </div>
              </div>
              <p
                className="mt-3 text-2xl font-semibold tabular-nums"
                style={{ color: 'var(--foreground)' }}
              >
                {m.value}
              </p>
              <div className="mt-2 flex items-center gap-1">
                {m.up ? (
                  <TrendingUp size={12} style={{ color: 'var(--morus-emerald)' }} />
                ) : (
                  <TrendingDown size={12} style={{ color: 'var(--morus-danger)' }} />
                )}
                <span
                  className="text-[12px] font-medium tabular-nums"
                  style={{
                    color: m.up ? 'var(--morus-emerald)' : 'var(--morus-danger)',
                  }}
                >
                  {m.change}
                </span>
                <span
                  className="ml-1 text-[11px]"
                  style={{ color: 'var(--foreground-tertiary)' }}
                >
                  vs. período anterior
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row: Bar chart + Insights */}
      <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Bar Chart - Operações por Dia */}
        <div
          className="col-span-1 rounded-xl border bg-card p-6 xl:col-span-3"
          style={{ borderColor: 'var(--morus-border)' }}
        >
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h2 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
                Operações por Dia
              </h2>
              <p className="mt-0.5 text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>
                Volume de operações concluídas por período
              </p>
            </div>
            <span
              className="rounded-full px-2.5 py-1 text-[11px] font-medium"
              style={{
                background: 'rgba(16,185,129,0.1)',
                color: '#10B981',
              }}
            >
              {rangeLabel}
            </span>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={operationsData} margin={{ top: 5, right: 5, bottom: 5, left: -15 }}>
                <defs>
                  <linearGradient id="morusMetricsBarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={1} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0.35} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--morus-border)" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 12, fill: 'var(--foreground-tertiary)' }}
                  tickLine={false}
                  axisLine={false}
                  interval={showEveryTick ? 0 : 4}
                  dy={6}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: 'var(--foreground-tertiary)' }}
                  tickLine={false}
                  axisLine={false}
                  width={36}
                />
                <RechartsTooltip
                  content={<MetricsBarTooltip />}
                  cursor={{ fill: 'rgba(16,185,129,0.06)' }}
                />
                <Bar
                  dataKey="value"
                  fill="url(#morusMetricsBarGradient)"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={42}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Insights Card */}
        <div
          className="col-span-1 rounded-xl border bg-card p-6 xl:col-span-2"
          style={{ borderColor: 'var(--morus-border)' }}
        >
          <div className="mb-5">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
              Insights do Período
            </h2>
            <p className="mt-0.5 text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>
              Destaques identificados automaticamente
            </p>
          </div>
          <div className="space-y-3">
            {insights.map((insight, i) => {
              const Icon = insight.icon;
              return (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-lg p-3 transition-colors duration-150"
                  style={{ background: 'var(--morus-surface)' }}
                >
                  <div
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      background: `${insight.color}15`,
                      color: insight.color,
                    }}
                  >
                    <Icon size={14} strokeWidth={2} />
                  </div>
                  <p
                    className="text-[13px] leading-snug"
                    style={{ color: 'var(--foreground)' }}
                  >
                    {insight.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top 5 Bases Operacionais - Horizontal Bar Chart */}
      <div
        className="rounded-xl border bg-card p-6"
        style={{ borderColor: 'var(--morus-border)' }}
      >
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
              Top 5 Bases Operacionais
            </h2>
            <p className="mt-0.5 text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>
              Volume de operações por base no período
            </p>
          </div>
          <span
            className="text-[11px] tabular-nums"
            style={{ color: 'var(--foreground-tertiary)' }}
          >
            Total: {totalBases} operações
          </span>
        </div>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={topBases}
              layout="vertical"
              margin={{ top: 5, right: 20, bottom: 5, left: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--morus-border)" horizontal={false} />
              <XAxis
                type="number"
                tick={{ fontSize: 12, fill: 'var(--foreground-tertiary)' }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 12, fill: 'var(--foreground-secondary)' }}
                tickLine={false}
                axisLine={false}
                width={80}
              />
              <RechartsTooltip
                content={<BasesBarTooltip />}
                cursor={{ fill: 'rgba(255,255,255,0.04)' }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={28}>
                {topBases.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   9. OPERATIONAL BASES PAGE
   ═══════════════════════════════════════════════════════════ */

export function OperationalBasesPage() {
  const [activeTab, setActiveTab] = useState('Valor de Parceiros');
  const tabs = ['Valor de Parceiros', 'Troca de Rede', 'Gestão Cadastral'];

  const parceirosData = [
    { parceiro: 'TechSol Ltda', rede: 'Claro', tecnicos: '34', valor: 'R$ 12.400' },
    { parceiro: 'ConnectPro', rede: 'Vivo', tecnicos: '28', valor: 'R$ 10.200' },
    { parceiro: 'NetService SA', rede: 'Oi', tecnicos: '22', valor: 'R$ 8.600' },
    { parceiro: 'InfoTech', rede: 'Claro', tecnicos: '19', valor: 'R$ 7.100' },
    { parceiro: 'DataLink', rede: 'Vivo', tecnicos: '15', valor: 'R$ 5.800' },
  ];

  const trocaRedeData = [
    { tecnico: 'Carlos Silva', de: 'Claro', para: 'Vivo', data: '10/01/2025', status: <StatusPill status="Concluída" variant="success" /> },
    { tecnico: 'Ana Costa', de: 'Vivo', para: 'Oi', data: '09/01/2025', status: <StatusPill status="Pendente" variant="warning" /> },
    { tecnico: 'Rafael Lima', de: 'Oi', para: 'Claro', data: '08/01/2025', status: <StatusPill status="Concluída" variant="success" /> },
    { tecnico: 'Juliana Santos', de: 'Claro', para: 'Vivo', data: '07/01/2025', status: <StatusPill status="Concluída" variant="success" /> },
    { tecnico: 'Marcos Pereira', de: 'Vivo', para: 'Oi', data: '06/01/2025', status: <StatusPill status="Erro" variant="danger" /> },
  ];

  const gestaoData = [
    { tecnico: 'Lucas Almeida', parc: 'São Paulo', docs: 'Completo', atualizado: '12/01/2025' },
    { tecnico: 'Patrícia Rocha', parc: 'Rio de Janeiro', docs: 'Pendente', atualizado: '11/01/2025' },
    { tecnico: 'Fernando Souza', parc: 'Minas Gerais', docs: 'Completo', atualizado: '10/01/2025' },
    { tecnico: 'Camila Dias', parc: 'São Paulo', docs: 'Incompleto', atualizado: '09/01/2025' },
    { tecnico: 'Roberto Nunes', parc: 'Rio de Janeiro', docs: 'Completo', atualizado: '08/01/2025' },
  ];

  const tabContent: Record<string, { columns: { key: string; label: string }[]; data: Record<string, any>[] }> = {
    'Valor de Parceiros': {
      columns: [
        { key: 'parceiro', label: 'Parceiro' },
        { key: 'rede', label: 'Rede' },
        { key: 'tecnicos', label: 'Técnicos' },
        { key: 'valor', label: 'Valor' },
      ],
      data: parceirosData,
    },
    'Troca de Rede': {
      columns: [
        { key: 'tecnico', label: 'Técnico' },
        { key: 'de', label: 'De' },
        { key: 'para', label: 'Para' },
        { key: 'data', label: 'Data' },
        { key: 'status', label: 'Status' },
      ],
      data: trocaRedeData,
    },
    'Gestão Cadastral': {
      columns: [
        { key: 'tecnico', label: 'Técnico' },
        { key: 'parc', label: 'PARC' },
        { key: 'docs', label: 'Documentos' },
        { key: 'atualizado', label: 'Atualizado' },
      ],
      data: gestaoData,
    },
  };

  const current = tabContent[activeTab];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Bases Operacionais
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Gerencie parceiros, trocas de rede e cadastros operacionais
        </p>
      </div>

      {/* Tabs */}
      <div
        className="mb-5 flex gap-1 rounded-lg p-1"
        style={{ background: 'var(--morus-surface)' }}
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="rounded-md px-3.5 py-1.5 text-[12px] font-medium transition-colors"
            style={{
              color: activeTab === tab ? 'var(--foreground)' : 'var(--foreground-tertiary)',
              background: activeTab === tab ? 'var(--card)' : 'transparent',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <ModuleTable columns={current.columns} data={current.data} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   10. DOCUMENTS PAGE
   ═══════════════════════════════════════════════════════════ */

export function DocumentsPage() {
  const [docFilter, setDocFilter] = useState('Todos');
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const filterPills = [
    'Todos',
    'Antecedentes',
    'Identidade',
    'Residência',
    'Certidões',
  ];

  const summaryStats = [
    {
      label: 'Total Documentos',
      value: '1.247',
      icon: FileSearch,
      color: 'var(--morus-info)',
      bg: 'rgba(59, 130, 246, 0.1)',
      spin: false,
    },
    {
      label: 'Processando',
      value: '1',
      icon: Loader2,
      color: 'var(--morus-amber)',
      bg: 'rgba(245, 158, 11, 0.1)',
      spin: true,
    },
    {
      label: 'Concluídos Hoje',
      value: '23',
      icon: CheckCircle2,
      color: 'var(--morus-emerald)',
      bg: 'rgba(16, 185, 129, 0.1)',
      spin: false,
    },
  ];

  type DocStatus = 'Concluído' | 'Processando' | 'Erro' | 'Na fila';
  type DocVariant = 'success' | 'info' | 'danger' | 'muted';
  type DocTipo = 'Antecedentes' | 'Identidade' | 'Residência' | 'Certidões';

  const queueItems: {
    name: string;
    size: string;
    status: DocStatus;
    statusVariant: DocVariant;
    tipo: DocTipo;
    date: string;
  }[] = [
    {
      name: 'antecedentes_carlos_silva.pdf',
      size: '2.4 MB',
      status: 'Concluído',
      statusVariant: 'success',
      tipo: 'Antecedentes',
      date: '12/01/2025',
    },
    {
      name: 'rg_ana_costa.jpg',
      size: '1.1 MB',
      status: 'Processando',
      statusVariant: 'info',
      tipo: 'Identidade',
      date: '12/01/2025',
    },
    {
      name: 'comp_residencia_rafael.pdf',
      size: '890 KB',
      status: 'Concluído',
      statusVariant: 'success',
      tipo: 'Residência',
      date: '11/01/2025',
    },
    {
      name: 'certidao_negativa_juliana.pdf',
      size: '1.7 MB',
      status: 'Erro',
      statusVariant: 'danger',
      tipo: 'Certidões',
      date: '11/01/2025',
    },
    {
      name: 'pis_marcos_pereira.pdf',
      size: '540 KB',
      status: 'Na fila',
      statusVariant: 'muted',
      tipo: 'Antecedentes',
      date: '10/01/2025',
    },
  ];

  const filteredQueue = useMemo(() => {
    if (docFilter === 'Todos') return queueItems;
    return queueItems.filter((q) => q.tipo === docFilter);
  }, [docFilter]);

  function handleUploadClick() {
    setUploading(true);
    console.log('Upload iniciado');
    window.setTimeout(() => setUploading(false), 1500);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    console.log('Upload iniciado');
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Documentos & Antecedentes
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Faça upload e gerencie documentos e certidões de antecedentes
        </p>
      </div>

      {/* Summary stats */}
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {summaryStats.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-4 rounded-xl border p-5"
            style={{
              background: 'var(--card)',
              borderColor: 'var(--morus-border)',
            }}
          >
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
              style={{ background: s.bg, color: s.color }}
            >
              <s.icon size={18} className={s.spin ? 'animate-spin' : ''} />
            </div>
            <div className="min-w-0">
              <p
                className="text-[12px] font-medium"
                style={{ color: 'var(--foreground-tertiary)' }}
              >
                {s.label}
              </p>
              <p
                className="mt-0.5 text-xl font-semibold tabular-nums"
                style={{ color: s.color }}
              >
                {s.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter pills */}
      <div className="mb-5 flex flex-wrap gap-2">
        {filterPills.map((pill) => {
          const active = docFilter === pill;
          return (
            <button
              key={pill}
              onClick={() => setDocFilter(pill)}
              className="rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors"
              style={{
                background: active
                  ? 'var(--morus-emerald-muted)'
                  : 'var(--morus-surface)',
                color: active
                  ? 'var(--morus-emerald)'
                  : 'var(--foreground-tertiary)',
                border: `1px solid ${
                  active ? 'var(--morus-emerald)' : 'var(--morus-border)'
                }`,
              }}
            >
              {pill}
            </button>
          );
        })}
      </div>

      {/* Upload area with drag-over state */}
      <div
        className="mb-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-12 transition-colors"
        style={{
          borderColor: isDragging
            ? 'var(--morus-emerald)'
            : 'var(--morus-border)',
          background: isDragging
            ? 'var(--morus-emerald-muted)'
            : 'var(--morus-surface)',
        }}
        onMouseEnter={(e) => {
          if (!isDragging)
            e.currentTarget.style.borderColor = 'var(--morus-emerald)';
        }}
        onMouseLeave={(e) => {
          if (!isDragging)
            e.currentTarget.style.borderColor = 'var(--morus-border)';
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
      >
        <UploadCloud
          size={32}
          className="mb-3"
          style={{
            color: isDragging
              ? 'var(--morus-emerald)'
              : 'var(--foreground-tertiary)',
          }}
        />
        <p
          className="text-[14px] font-medium"
          style={{ color: 'var(--foreground-secondary)' }}
        >
          {isDragging ? 'Solte os arquivos aqui' : 'Arraste documentos aqui'}
        </p>
        <p
          className="mt-1 text-[12px]"
          style={{ color: 'var(--foreground-tertiary)' }}
        >
          ou clique para selecionar · PDF, JPG, PNG até 10MB
        </p>
        <button
          onClick={handleUploadClick}
          disabled={uploading}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-morus-emerald px-4 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-70"
        >
          {uploading ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Enviando...
            </>
          ) : (
            'Selecionar Arquivos'
          )}
        </button>
      </div>

      {/* Processing queue */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
          Fila de Processamento
        </h2>
        <span
          className="text-[12px] tabular-nums"
          style={{ color: 'var(--foreground-tertiary)' }}
        >
          {filteredQueue.length}{' '}
          {filteredQueue.length === 1 ? 'registro' : 'registros'}
        </span>
      </div>
      <div
        className="overflow-hidden rounded-xl border"
        style={{
          borderColor: 'var(--morus-border)',
          background: 'var(--card)',
        }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr style={{ background: 'var(--morus-surface)' }}>
                {['Arquivo', 'Tipo', 'Tamanho', 'Status', 'Data'].map(
                  (label) => (
                    <th
                      key={label}
                      className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-wider"
                      style={{ color: 'var(--foreground-tertiary)' }}
                    >
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {filteredQueue.map((item, i) => (
                <tr
                  key={i}
                  className="transition-colors duration-100"
                  style={{ borderTop: '1px solid var(--morus-border)' }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      'var(--morus-surface-hover)')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = '')
                  }
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <FileText
                        size={14}
                        className="shrink-0"
                        style={{ color: 'var(--foreground-tertiary)' }}
                      />
                      <span
                        className="truncate"
                        style={{ color: 'var(--foreground)' }}
                      >
                        {item.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="rounded-full px-2 py-0.5 text-[11px] font-medium"
                      style={{
                        background: 'var(--morus-surface)',
                        color: 'var(--foreground-secondary)',
                        border: '1px solid var(--morus-border-subtle)',
                      }}
                    >
                      {item.tipo}
                    </span>
                  </td>
                  <td
                    className="px-4 py-3 tabular-nums"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    {item.size}
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <StatusPill
                        status={item.status}
                        variant={item.statusVariant}
                      />
                      {item.status === 'Processando' && (
                        <div
                          className="mt-2 h-1 w-32 overflow-hidden rounded-full"
                          style={{ background: 'var(--morus-surface)' }}
                        >
                          <div
                            className="h-full w-full animate-morus-shimmer rounded-full"
                            style={{
                              background:
                                'linear-gradient(90deg, transparent, var(--morus-emerald), transparent)',
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </td>
                  <td
                    className="px-4 py-3 tabular-nums"
                    style={{ color: 'var(--foreground-secondary)' }}
                  >
                    {item.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   11. BATCH IMPORT PAGE
   ═══════════════════════════════════════════════════════════ */

export function BatchImportPage() {
  const [wizard, setWizard] = useState<'idle' | 'importing' | 'complete'>('idle');
  const [progress, setProgress] = useState(0);
  const [durationSec, setDurationSec] = useState(12);
  const startTimeRef = useRef<number | null>(null);

  const previewData = [
    { nome: 'Carlos Eduardo Silva', cpf: '123.456.789-00', email: 'carlos@email.com', tipo: 'Direto' },
    { nome: 'Ana Beatriz Costa', cpf: '987.654.321-00', email: 'ana@email.com', tipo: 'Repasse' },
    { nome: 'Rafael Mendes Lima', cpf: '456.789.123-00', email: 'rafael@email.com', tipo: 'Direto' },
    { nome: 'Juliana Ferreira', cpf: '321.654.987-00', email: 'juliana@email.com', tipo: 'Direto' },
    { nome: 'Marcos Oliveira', cpf: '654.321.987-00', email: 'marcos@email.com', tipo: 'Repasse' },
  ];

  const totalRecords = previewData.length;

  const columnMappings = [
    { csv: 'nome', field: 'Nome Completo' },
    { csv: 'cpf', field: 'CPF' },
    { csv: 'email', field: 'Email' },
    { csv: 'tipo', field: 'Tipo de Cadastro' },
  ];

  useEffect(() => {
    if (wizard !== 'importing') return;
    const id = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 3 + Math.random() * 2;
        if (next >= 100) {
          clearInterval(id);
          const elapsed = startTimeRef.current
            ? Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000))
            : 12;
          setDurationSec(elapsed);
          setTimeout(() => {
            setWizard('complete');
            morusToast.success('Importação concluída!', {
              description: `${totalRecords} técnicos importados com sucesso`,
              duration: 5000,
            });
          }, 250);
          return 100;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(id);
  }, [wizard, totalRecords]);

  const handleStart = () => {
    if (wizard !== 'idle') return;
    startTimeRef.current = Date.now();
    setProgress(0);
    setWizard('importing');
    morusToast.info('Importação iniciada', {
      description: `${totalRecords} registros sendo processados…`,
    });
  };

  const handleReset = () => {
    setWizard('idle');
    setProgress(0);
    startTimeRef.current = null;
  };

  const handleViewTechnicians = () => {
    morusToast.info('Abrindo lista de técnicos', {
      description: `${totalRecords} técnicos cadastrados nesta importação`,
    });
  };

  const currentRecord =
    wizard === 'importing'
      ? Math.min(totalRecords, Math.max(1, Math.ceil((progress / 100) * totalRecords)))
      : totalRecords;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Importação em Lote
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Importe múltiplos técnicos via arquivo CSV ou Excel
        </p>
      </div>

      {/* Upload section */}
      <div
        className="mb-6 flex items-center justify-center gap-6 rounded-xl border p-8"
        style={{
          background: 'var(--card)',
          borderColor: 'var(--morus-border)',
        }}
      >
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
          style={{ background: 'rgba(139, 92, 246, 0.1)' }}
        >
          <FileSpreadsheet size={24} className="text-morus-purple" />
        </div>
        <div className="flex-1">
          <p className="text-[14px] font-medium" style={{ color: 'var(--foreground)' }}>
            dados_tecnicos_janeiro.csv
          </p>
          <p className="text-[12px]" style={{ color: 'var(--foreground-tertiary)' }}>
            5 registros · 12 KB · Última modificação: 12/01/2025
          </p>
        </div>
        <button
          className="rounded-lg px-3 py-2 text-[12px] font-medium transition-colors hover:bg-morus-surface"
          style={{ color: 'var(--foreground-tertiary)' }}
        >
          Trocar arquivo
        </button>
      </div>

      {/* Column mapping — idle only */}
      {wizard === 'idle' && (
        <div
          className="mb-6 rounded-xl border p-5"
          style={{
            background: 'var(--card)',
            borderColor: 'var(--morus-border)',
          }}
        >
          <div className="mb-4 flex items-center gap-2">
            <ArrowRightLeft size={15} style={{ color: 'var(--morus-emerald)' }} />
            <h3 className="text-[13px] font-semibold" style={{ color: 'var(--foreground)' }}>
              Mapeamento de Colunas
            </h3>
            <span className="ml-auto text-[11px]" style={{ color: 'var(--morus-emerald)' }}>
              4 de 4 mapeadas
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {columnMappings.map((m) => (
              <div
                key={m.csv}
                className="flex items-center gap-3 rounded-lg px-3 py-2"
                style={{ background: 'var(--morus-surface)' }}
              >
                <code
                  className="rounded px-1.5 py-0.5 font-mono text-[12px]"
                  style={{ color: 'var(--morus-purple)', background: 'rgba(139, 92, 246, 0.1)' }}
                >
                  {m.csv}
                </code>
                <ArrowRight size={13} style={{ color: 'var(--foreground-tertiary)' }} />
                <span
                  className="flex-1 text-[12px] font-medium"
                  style={{ color: 'var(--foreground-secondary)' }}
                >
                  {m.field}
                </span>
                <CheckCircle2 size={15} style={{ color: 'var(--morus-emerald)' }} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Preview heading + validation summary */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
          Pré-visualização
        </h2>
        <div className="flex flex-wrap items-center gap-3 text-[12px]">
          <span
            className="inline-flex items-center gap-1.5"
            style={{ color: 'var(--morus-emerald)' }}
          >
            <CheckCircle2 size={14} />
            <span className="tabular-nums">5 registros válidos</span>
          </span>
          <span
            className="inline-flex items-center gap-1.5"
            style={{ color: 'var(--morus-amber)' }}
          >
            <AlertCircle size={14} />
            <span className="tabular-nums">0 com erros</span>
          </span>
          <span
            className="inline-flex items-center gap-1.5"
            style={{ color: 'var(--foreground-tertiary)' }}
          >
            <Copy size={14} />
            <span className="tabular-nums">0 duplicados</span>
          </span>
        </div>
      </div>

      <ModuleTable
        columns={[
          { key: 'nome', label: 'Nome' },
          { key: 'cpf', label: 'CPF' },
          { key: 'email', label: 'Email' },
          { key: 'tipo', label: 'Tipo' },
        ]}
        data={previewData}
      />

      {/* Wizard body */}
      {wizard === 'complete' ? (
        <div
          className="relative mt-6 overflow-hidden rounded-xl border p-6"
          style={{
            background: 'var(--card)',
            borderColor: 'rgba(16, 185, 129, 0.3)',
          }}
        >
          {/* confetti dots */}
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              initial={{ opacity: 1, y: 0, scale: 1 }}
              animate={{ opacity: 0, y: -40 - i * 8, scale: 0.4, x: (i - 2) * 16 }}
              transition={{ duration: 1.2, delay: i * 0.06, ease: 'easeOut' }}
              className="pointer-events-none absolute rounded-full"
              style={{
                top: 28,
                left: '48%',
                width: 6,
                height: 6,
                background: 'var(--morus-emerald)',
              }}
            />
          ))}

          <div className="flex items-start gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{ background: 'rgba(16, 185, 129, 0.12)' }}
            >
              <CheckCircle2 size={26} style={{ color: 'var(--morus-emerald)' }} />
            </div>
            <div className="flex-1">
              <h3 className="text-[15px] font-semibold" style={{ color: 'var(--foreground)' }}>
                Importação Concluída
              </h3>
              <p
                className="mt-1 text-[12px] tabular-nums"
                style={{ color: 'var(--foreground-secondary)' }}
              >
                {totalRecords} registros importados · 0 erros · {durationSec}s
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium"
                  style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--morus-emerald)' }}
                >
                  <CheckCircle2 size={12} /> 5 técnicos
                </span>
                <span
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium"
                  style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--morus-info)' }}
                >
                  <Clock size={12} /> {durationSec}s
                </span>
                <span
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium"
                  style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--morus-amber)' }}
                >
                  <AlertCircle size={12} /> 0 erros
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <button
              onClick={handleReset}
              className="rounded-lg px-4 py-2 text-[13px] font-medium transition-colors hover:bg-morus-surface"
              style={{ color: 'var(--foreground-secondary)', border: '1px solid var(--morus-border)' }}
            >
              Nova Importação
            </button>
            <button
              onClick={handleViewTechnicians}
              className="rounded-lg bg-morus-emerald px-5 py-2 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
            >
              Ver Técnicos
            </button>
          </div>
        </div>
      ) : (
        <div
          className="mt-6 rounded-xl border p-5"
          style={{
            background: 'var(--card)',
            borderColor:
              wizard === 'importing' ? 'rgba(16, 185, 129, 0.3)' : 'var(--morus-border)',
          }}
        >
          <div className="mb-2 flex items-center justify-between">
            <span
              className="text-[12px] font-medium"
              style={{ color: 'var(--foreground-secondary)' }}
            >
              Progresso da Importação
            </span>
            <span
              className="text-[12px] font-semibold tabular-nums"
              style={{ color: 'var(--morus-emerald)' }}
            >
              {Math.round(progress)}%
            </span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full"
            style={{ background: 'var(--morus-surface)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-150 ease-out"
              style={{
                width: `${progress}%`,
                background: 'var(--morus-emerald)',
                boxShadow:
                  wizard === 'importing' ? '0 0 12px rgba(16, 185, 129, 0.5)' : 'none',
              }}
            />
          </div>
          <p
            className="mt-2 flex items-center gap-1.5 text-[11px]"
            style={{ color: 'var(--foreground-tertiary)' }}
          >
            {wizard === 'importing' ? (
              <>
                <Loader2
                  size={12}
                  className="animate-spin"
                  style={{ color: 'var(--morus-emerald)' }}
                />
                <span className="tabular-nums">
                  Processando registro {currentRecord} de {totalRecords}…
                </span>
              </>
            ) : (
              <span>Nenhuma importação em andamento</span>
            )}
          </p>
        </div>
      )}

      {/* Action row — idle / importing only */}
      {wizard !== 'complete' && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleStart}
            disabled={wizard === 'importing'}
            className="inline-flex items-center gap-2 rounded-lg bg-morus-emerald px-6 py-2.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {wizard === 'importing' ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                Importando…
              </>
            ) : (
              <>
                <Upload size={15} />
                Iniciar Importação
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   12. SETTINGS PAGE
   ═══════════════════════════════════════════════════════════ */

export function SettingsPage() {
  const [showGoOn, setShowGoOn] = useState(false);
  const [showClickSign, setShowClickSign] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const accentColor = useAppStore((s) => s.accentColor);
  const setAccentColor = useAppStore((s) => s.setAccentColor);

  // next-themes returns undefined on first render — treat that as "system".
  const selectedTheme = theme ?? 'system';
  const accentEntries = Object.entries(ACCENT_COLORS) as [AccentColor, (typeof ACCENT_COLORS)[AccentColor]][];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Configurações
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Gerencie credenciais, integrações e preferências do sistema
        </p>
      </div>

      <div className="max-w-2xl space-y-5">
        {/* GO.ON Credentials */}
        <div className="card-premium rounded-xl p-6" style={{ background: 'var(--card)' }}>
          <div className="mb-4 flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-lg"
              style={{ background: 'rgba(16, 185, 129, 0.1)' }}
            >
              <Globe size={16} className="text-morus-emerald" />
            </div>
            <div>
              <h3 className="text-[14px] font-semibold" style={{ color: 'var(--foreground)' }}>
                Credenciais GO.ON
              </h3>
              <p className="text-[12px]" style={{ color: 'var(--foreground-tertiary)' }}>
                API de autenticação e gestão de agentes
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <label className="mb-1.5 block text-[12px] font-medium" style={{ color: 'var(--foreground-secondary)' }}>
                Client ID
              </label>
              <div className="relative">
                <input
                  type={showGoOn ? 'text' : 'password'}
                  value="goon_***************a3f2"
                  readOnly
                  className="input-premium w-full rounded-lg px-3.5 py-2.5 pr-10 text-[13px] outline-none font-mono"
                  style={{ color: 'var(--foreground)' }}
                />
                <button
                  onClick={() => setShowGoOn(!showGoOn)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--foreground-tertiary)' }}
                >
                  {showGoOn ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-[12px] font-medium" style={{ color: 'var(--foreground-secondary)' }}>
                Client Secret
              </label>
              <div className="relative">
                <input
                  type={showGoOn ? 'text' : 'password'}
                  value="••••••••••••••••••••"
                  readOnly
                  className="input-premium w-full rounded-lg px-3.5 py-2.5 pr-10 text-[13px] outline-none font-mono"
                  style={{ color: 'var(--foreground)' }}
                />
                <button
                  onClick={() => setShowGoOn(!showGoOn)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--foreground-tertiary)' }}
                >
                  {showGoOn ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ClickSign Credentials */}
        <div className="card-premium rounded-xl p-6" style={{ background: 'var(--card)' }}>
          <div className="mb-4 flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-lg"
              style={{ background: 'rgba(139, 92, 246, 0.1)' }}
            >
              <FileText size={16} className="text-morus-purple" />
            </div>
            <div>
              <h3 className="text-[14px] font-semibold" style={{ color: 'var(--foreground)' }}>
                Credenciais ClickSign
              </h3>
              <p className="text-[12px]" style={{ color: 'var(--foreground-tertiary)' }}>
                Serviço de assinatura digital de contratos
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <label className="mb-1.5 block text-[12px] font-medium" style={{ color: 'var(--foreground-secondary)' }}>
                API Key
              </label>
              <div className="relative">
                <input
                  type={showClickSign ? 'text' : 'password'}
                  value="csk_***************b7e1"
                  readOnly
                  className="input-premium w-full rounded-lg px-3.5 py-2.5 pr-10 text-[13px] outline-none font-mono"
                  style={{ color: 'var(--foreground)' }}
                />
                <button
                  onClick={() => setShowClickSign(!showClickSign)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--foreground-tertiary)' }}
                >
                  {showClickSign ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-[12px] font-medium" style={{ color: 'var(--foreground-secondary)' }}>
                Access Token
              </label>
              <div className="relative">
                <input
                  type={showClickSign ? 'text' : 'password'}
                  value="••••••••••••••••••••"
                  readOnly
                  className="input-premium w-full rounded-lg px-3.5 py-2.5 pr-10 text-[13px] outline-none font-mono"
                  style={{ color: 'var(--foreground)' }}
                />
                <button
                  onClick={() => setShowClickSign(!showClickSign)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--foreground-tertiary)' }}
                >
                  {showClickSign ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Supabase */}
        <div className="card-premium rounded-xl p-6" style={{ background: 'var(--card)' }}>
          <div className="mb-4 flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-lg"
              style={{ background: 'rgba(59, 130, 246, 0.1)' }}
            >
              <HardDrive size={16} className="text-morus-info" />
            </div>
            <div>
              <h3 className="text-[14px] font-semibold" style={{ color: 'var(--foreground)' }}>
                Supabase
              </h3>
              <p className="text-[12px]" style={{ color: 'var(--foreground-tertiary)' }}>
                Banco de dados e armazenamento
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-lg px-3.5 py-2.5" style={{ background: 'var(--morus-surface)' }}>
              <span className="text-[12px]" style={{ color: 'var(--foreground-secondary)' }}>URL</span>
              <span className="text-[12px] font-mono" style={{ color: 'var(--foreground)' }}>https://morus.supabase.co</span>
            </div>
            <div className="flex items-center justify-between rounded-lg px-3.5 py-2.5" style={{ background: 'var(--morus-surface)' }}>
              <span className="text-[12px]" style={{ color: 'var(--foreground-secondary)' }}>Status</span>
              <div className="flex items-center gap-1.5">
                <span className="status-dot status-dot-success status-dot-animated" />
                <span className="text-[12px] font-medium" style={{ color: 'var(--morus-emerald)' }}>Conectado</span>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg px-3.5 py-2.5" style={{ background: 'var(--morus-surface)' }}>
              <span className="text-[12px]" style={{ color: 'var(--foreground-secondary)' }}>Registros</span>
              <span className="text-[12px] font-mono tabular-nums" style={{ color: 'var(--foreground)' }}>12,847</span>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="card-premium rounded-xl p-6" style={{ background: 'var(--card)' }}>
          <div className="mb-5 flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-lg"
              style={{ background: 'rgba(245, 158, 11, 0.1)' }}
            >
              <Palette size={16} className="text-morus-amber" />
            </div>
            <div>
              <h3 className="text-[14px] font-semibold" style={{ color: 'var(--foreground)' }}>
                Aparência
              </h3>
              <p className="text-[12px]" style={{ color: 'var(--foreground-tertiary)' }}>
                Personalize a interface do sistema
              </p>
            </div>
          </div>

          {/* ── Sub-section 1: Tema da Interface ── */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span
                className="text-[12px] font-medium"
                style={{ color: 'var(--foreground-secondary)' }}
              >
                Tema da Interface
              </span>
              <span
                className="text-[11px] font-medium"
                style={{ color: 'var(--foreground-tertiary)' }}
              >
                {resolvedTheme === 'light' ? 'Claro' : resolvedTheme === 'dark' ? 'Escuro' : '—'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  { key: 'light', label: 'Claro', Icon: Sun },
                  { key: 'dark', label: 'Escuro', Icon: Moon },
                  { key: 'system', label: 'Sistema', Icon: MonitorSmartphone },
                ] as const
              ).map(({ key, label, Icon }) => {
                const isSelected = selectedTheme === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTheme(key)}
                    aria-pressed={isSelected}
                    aria-label={`Tema ${label.toLowerCase()}`}
                    className="relative flex flex-col items-center justify-center gap-2 rounded-lg border p-4 transition-all duration-150"
                    style={{
                      borderColor: isSelected
                        ? 'var(--morus-emerald)'
                        : 'var(--morus-border)',
                      background: isSelected
                        ? 'var(--morus-emerald-muted)'
                        : 'transparent',
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.borderColor = 'var(--morus-surface-hover)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.borderColor = 'var(--morus-border)';
                      }
                    }}
                  >
                    <Icon
                      size={20}
                      style={{
                        color: isSelected
                          ? 'var(--morus-emerald)'
                          : 'var(--foreground-secondary)',
                      }}
                    />
                    <span
                      className="text-[12px] font-medium"
                      style={{
                        color: isSelected
                          ? 'var(--foreground)'
                          : 'var(--foreground-secondary)',
                      }}
                    >
                      {label}
                    </span>
                    {isSelected && (
                      <span
                        className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full"
                        style={{ background: 'var(--morus-emerald)' }}
                        aria-hidden="true"
                      >
                        <Check size={10} className="text-white" strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p
              className="mt-2 text-[11px]"
              style={{ color: 'var(--foreground-tertiary)' }}
            >
              O tema “Sistema” segue automaticamente a preferência do seu sistema operacional.
            </p>
          </div>

          {/* ── Divider ── */}
          <div
            className="my-5"
            style={{ height: 1, background: 'var(--morus-border)' }}
            aria-hidden="true"
          />

          {/* ── Sub-section 2: Cor de Destaque ── */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span
                className="text-[12px] font-medium"
                style={{ color: 'var(--foreground-secondary)' }}
              >
                Cor de Destaque
              </span>
              <span
                className="text-[12px] font-semibold"
                style={{ color: ACCENT_COLORS[accentColor].hex }}
              >
                {ACCENT_COLORS[accentColor].name}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {accentEntries.map(([key, config]) => {
                const isSelected = accentColor === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setAccentColor(key)}
                    aria-pressed={isSelected}
                    aria-label={`Cor de destaque ${config.name}`}
                    title={config.name}
                    className="relative flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-150 hover:scale-110 focus-visible:outline-none"
                    style={{
                      background: config.hex,
                      boxShadow: isSelected
                        ? `0 0 0 2px var(--card), 0 0 0 4px ${config.hex}`
                        : 'none',
                    }}
                  >
                    {isSelected && (
                      <Check size={14} className="text-white" strokeWidth={3} />
                    )}
                  </button>
                );
              })}
            </div>
            <p
              className="mt-2 text-[11px]"
              style={{ color: 'var(--foreground-tertiary)' }}
            >
              A cor de destaque é aplicada instantaneamente a botões, indicadores e gráficos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   13. LOGS PAGE
   ═══════════════════════════════════════════════════════════ */

export function LogsPage() {
  const [level, setLevel] = useState('Todos');

  const levels = ['Todos', 'Info', 'Warning', 'Error'];

  const logEntries = [
    { time: '14:32:15.432', level: 'info', msg: 'Sincronização com Tiflux concluída — 1.247 registros processados' },
    { time: '14:30:01.891', level: 'info', msg: 'Novo cadastro iniciado para Carlos Eduardo Silva (CPF: 123.456.789-00)' },
    { time: '14:28:44.102', level: 'warning', msg: 'Contrato expirado detectado — Juliana Ferreira Santos (CH-20241215-0089)' },
    { time: '14:25:33.567', level: 'error', msg: 'Falha na autenticação GO.ON — Token expirado. Tentativa de renovação...' },
    { time: '14:22:11.205', level: 'info', msg: 'Troca de base executada — Rafael Mendes Lima: PARC SP → PARC RJ' },
    { time: '14:18:09.734', level: 'warning', msg: 'Upload de documento com tamanho acima do recomendado — 9.8MB (limite: 10MB)' },
    { time: '14:15:42.891', level: 'error', msg: 'Erro ao enviar contrato via ClickSign — Timeout após 30s' },
    { time: '14:12:05.123', level: 'info', msg: 'Importação em lote concluída — 5 registros importados com sucesso' },
  ];

  const filteredLogs =
    level === 'Todos'
      ? logEntries
      : logEntries.filter((l) => l.level === level.toLowerCase());

  const levelBadge = (lvl: string) => {
    const config: Record<string, { color: string; bg: string }> = {
      info: { color: 'var(--morus-info)', bg: 'rgba(59, 130, 246, 0.1)' },
      warning: { color: 'var(--morus-amber)', bg: 'rgba(245, 158, 11, 0.1)' },
      error: { color: 'var(--morus-danger)', bg: 'rgba(239, 68, 68, 0.1)' },
    };
    const c = config[lvl] || config.info;
    return (
      <span
        className="inline-flex items-center rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
        style={{ color: c.color, background: c.bg }}
      >
        {lvl}
      </span>
    );
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Logs
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Monitore atividades e eventos do sistema em tempo real
        </p>
      </div>

      {/* Filters */}
      <div className="mb-5 flex items-center gap-4">
        <div
          className="flex gap-1 rounded-lg p-1"
          style={{ background: 'var(--morus-surface)' }}
        >
          {levels.map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className="rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors"
              style={{
                color: level === l ? 'var(--foreground)' : 'var(--foreground-tertiary)',
                background: level === l ? 'var(--card)' : 'transparent',
              }}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <Calendar size={14} style={{ color: 'var(--foreground-tertiary)' }} />
          <span className="text-[12px]" style={{ color: 'var(--foreground-tertiary)' }}>
            Hoje, 12 de Janeiro 2025
          </span>
        </div>
      </div>

      {/* Log entries */}
      <div
        className="overflow-hidden rounded-xl border"
        style={{
          borderColor: 'var(--morus-border)',
          background: 'var(--card)',
        }}
      >
        <div className="max-h-[600px] overflow-y-auto scrollbar-hide">
          {filteredLogs.map((log, i) => (
            <div
              key={i}
              className="flex items-start gap-4 px-4 py-3 font-mono text-[12px] transition-colors"
              style={{
                borderTop: i > 0 ? '1px solid var(--morus-border)' : 'none',
                color: 'var(--foreground-secondary)',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background =
                  'var(--morus-surface-hover)')
              }
              onMouseLeave={(e) => (e.currentTarget.style.background = '')}
            >
              <span
                className="shrink-0 tabular-nums"
                style={{ color: 'var(--foreground-tertiary)' }}
              >
                {log.time}
              </span>
              <div className="shrink-0 w-16">{levelBadge(log.level)}</div>
              <span className="leading-relaxed">{log.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   14. ADMINISTRATION PAGE
   ═══════════════════════════════════════════════════════════ */

export function AdministrationPage() {
  const users = [
    { usuario: 'Renato Silva', perfil: 'Administrador', status: <StatusPill status="Ativo" variant="success" />, ultimo: '12/01/2025 14:32' },
    { usuario: 'Ana Beatriz Costa', perfil: 'Operador', status: <StatusPill status="Ativo" variant="success" />, ultimo: '12/01/2025 13:15' },
    { usuario: 'Pedro Henrique Alves', perfil: 'Operador', status: <StatusPill status="Ativo" variant="success" />, ultimo: '11/01/2025 17:45' },
    { usuario: 'Mariana Oliveira', perfil: 'Visualizador', status: <StatusPill status="Inativo" variant="muted" />, ultimo: '05/01/2025 09:20' },
  ];

  const permissions = [
    { perm: 'Busca de Agentes', admin: true, operador: true, viewer: true },
    { perm: 'Entrada Manual', admin: true, operador: true, viewer: false },
    { perm: 'Troca de Base', admin: true, operador: true, viewer: false },
    { perm: 'Desativação', admin: true, operador: false, viewer: false },
    { perm: 'Cancelar Chamado', admin: true, operador: false, viewer: false },
    { perm: 'Importação em Lote', admin: true, operador: true, viewer: false },
    { perm: 'Configurações', admin: true, operador: false, viewer: false },
    { perm: 'Administração', admin: true, operador: false, viewer: false },
  ];

  const CheckMark = ({ value }: { value: boolean }) => (
    <div className="flex justify-center">
      {value ? (
        <Check size={14} style={{ color: 'var(--morus-emerald)' }} />
      ) : (
        <span style={{ color: 'var(--morus-border)' }}>—</span>
      )}
    </div>
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
          Administração
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
          Gerencie usuários, permissões e acessos do sistema
        </p>
      </div>

      {/* Users */}
      <h2 className="mb-4 text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
        Usuários
      </h2>
      <ModuleTable
        columns={[
          { key: 'usuario', label: 'Usuário' },
          { key: 'perfil', label: 'Perfil' },
          { key: 'status', label: 'Status' },
          { key: 'ultimo', label: 'Último Acesso' },
        ]}
        data={users}
      />

      {/* Permission Matrix */}
      <h2 className="mb-4 mt-8 text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
        Matriz de Permissões
      </h2>
      <div
        className="overflow-hidden rounded-xl border"
        style={{
          borderColor: 'var(--morus-border)',
          background: 'var(--card)',
        }}
      >
        <table className="w-full text-[13px]">
          <thead>
            <tr style={{ background: 'var(--morus-surface)' }}>
              <th
                className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-wider"
                style={{ color: 'var(--foreground-tertiary)' }}
              >
                Permissão
              </th>
              <th
                className="px-4 py-3 text-center text-[11px] font-medium uppercase tracking-wider"
                style={{ color: 'var(--foreground-tertiary)' }}
              >
                Administrador
              </th>
              <th
                className="px-4 py-3 text-center text-[11px] font-medium uppercase tracking-wider"
                style={{ color: 'var(--foreground-tertiary)' }}
              >
                Operador
              </th>
              <th
                className="px-4 py-3 text-center text-[11px] font-medium uppercase tracking-wider"
                style={{ color: 'var(--foreground-tertiary)' }}
              >
                Visualizador
              </th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((p, i) => (
              <tr
                key={i}
                className="transition-colors duration-100"
                style={{
                  borderTop: `1px solid var(--morus-border)`,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background =
                    'var(--morus-surface-hover)')
                }
                onMouseLeave={(e) => (e.currentTarget.style.background = '')}
              >
                <td
                  className="px-4 py-3"
                  style={{ color: 'var(--foreground)' }}
                >
                  {p.perm}
                </td>
                <td className="px-4 py-3">
                  <CheckMark value={p.admin} />
                </td>
                <td className="px-4 py-3">
                  <CheckMark value={p.operador} />
                </td>
                <td className="px-4 py-3">
                  <CheckMark value={p.viewer} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   15. INTEGRATIONS PAGE
   ═══════════════════════════════════════════════════════════ */

const integrationsData = [
  {
    name: 'GO.ON',
    description: 'Plataforma de gestão de agentes e chamados',
    icon: <Globe size={22} />,
    color: 'var(--morus-emerald)',
    bg: 'rgba(16, 185, 129, 0.1)',
    status: 'Conectado',
    statusVariant: 'success' as const,
    lastSync: 'há 2 min',
  },
  {
    name: 'Tiflux',
    description: 'Sistema de automação de fluxos e processos',
    icon: <Zap size={22} />,
    color: 'var(--morus-amber)',
    bg: 'rgba(245, 158, 11, 0.1)',
    status: 'Conectado',
    statusVariant: 'success' as const,
    lastSync: 'há 5 min',
  },
  {
    name: 'ClickSign',
    description: 'Assinatura digital de contratos e documentos',
    icon: <FileText size={22} />,
    color: 'var(--morus-purple)',
    bg: 'rgba(139, 92, 246, 0.1)',
    status: 'Conectado',
    statusVariant: 'success' as const,
    lastSync: 'há 12 min',
  },
  {
    name: 'SharePoint / OneDrive',
    description: 'Armazenamento e compartilhamento de documentos',
    icon: <Layers size={22} />,
    color: 'var(--morus-info)',
    bg: 'rgba(59, 130, 246, 0.1)',
    status: 'Conectado',
    statusVariant: 'success' as const,
    lastSync: 'há 1 h',
  },
  {
    name: 'Supabase',
    description: 'Banco de dados PostgreSQL e autenticação',
    icon: <HardDrive size={22} />,
    color: 'var(--morus-emerald)',
    bg: 'rgba(16, 185, 129, 0.1)',
    status: 'Conectado',
    statusVariant: 'success' as const,
    lastSync: 'agora',
  },
  {
    name: 'Playwright',
    description: 'Automação de navegador para processos web',
    icon: <PenTool size={22} />,
    color: 'var(--morus-info)',
    bg: 'rgba(59, 130, 246, 0.1)',
    status: 'Ativo',
    statusVariant: 'info' as const,
    lastSync: 'há 3 h',
  },
];

export function IntegrationsPage() {
  const [selected, setSelected] = useState<typeof integrationsData[number] | null>(null);
  const [showSecret, setShowSecret] = useState(false);
  const [autoSync, setAutoSync] = useState(true);
  const [errorNotif, setErrorNotif] = useState(true);
  const [debugMode, setDebugMode] = useState(false);
  const [filter, setFilter] = useState('');
  const [testing, setTesting] = useState(false);

  const filteredIntegrations = filter.trim() === ''
    ? integrationsData
    : integrationsData.filter((int) =>
        int.name.toLowerCase().includes(filter.toLowerCase().trim())
      );

  const handleTest = () => {
    if (!selected) return;
    setTesting(true);
    morusToast.loading('Testando conexão…', { description: `Verificando ${selected.name}` });
    setTimeout(() => {
      setTesting(false);
      morusToast.success('Conexão estabelecida', {
        description: `${selected.name} respondeu em 142ms`,
      });
    }, 1500);
  };

  const handleSave = () => {
    morusToast.success('Configurações salvas', {
      description: `${selected?.name} atualizado com sucesso`,
    });
  };

  const handleDisconnect = () => {
    morusToast.warning('Integração desconectada', {
      description: `${selected?.name} foi desconectado do sistema`,
    });
    setSelected(null);
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>
            Integrações
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--foreground-secondary)' }}>
            Gerencie as conexões com serviços e plataformas externas
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg px-3 py-1.5" style={{ background: 'var(--morus-surface)' }}>
          <span className="status-dot status-dot-success status-dot-animated" />
          <span className="text-[12px] font-medium" style={{ color: 'var(--foreground-secondary)' }}>
            {integrationsData.filter((i) => i.statusVariant === 'success').length} ativas
          </span>
        </div>
      </div>

      {/* Search filter */}
      <div className="relative mb-6 max-w-sm">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2"
          style={{ color: 'var(--foreground-tertiary)' }}
        />
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filtrar integrações…"
          className="input-premium w-full rounded-lg py-2.5 pl-10 pr-4 text-[13px] outline-none"
          style={{ color: 'var(--foreground)' }}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filteredIntegrations.map((int) => (
          <div
            key={int.name}
            className="card-premium rounded-xl p-6"
            style={{ background: 'var(--card)' }}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3.5">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ background: int.bg, color: int.color }}
                >
                  {int.icon}
                </div>
                <div>
                  <h3
                    className="text-[14px] font-semibold"
                    style={{ color: 'var(--foreground)' }}
                  >
                    {int.name}
                  </h3>
                  <p
                    className="mt-0.5 text-[12px] leading-relaxed"
                    style={{ color: 'var(--foreground-tertiary)' }}
                  >
                    {int.description}
                  </p>
                </div>
              </div>
              <StatusPill status={int.status} variant={int.statusVariant} />
            </div>
            <div className="mt-5 flex items-center justify-between">
              <span className="text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>
                Última sincronização: {int.lastSync}
              </span>
              <button
                onClick={() => {
                  setSelected(int);
                  setShowSecret(false);
                }}
                className="rounded-lg border px-4 py-2 text-[13px] font-medium transition-colors hover:bg-morus-surface-hover"
                style={{
                  borderColor: 'var(--morus-border)',
                  color: 'var(--foreground-secondary)',
                }}
              >
                Configurar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Config Sheet */}
      <Sheet
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <SheetContent
          className="flex flex-col gap-0 overflow-y-auto"
          style={{
            width: '440px',
            maxWidth: '90vw',
            background: 'var(--card)',
            borderLeft: '1px solid var(--morus-border)',
          }}
        >
          {selected && (
            <>
              <SheetHeader className="border-b pb-5" style={{ borderColor: 'var(--morus-border)' }}>
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ background: selected.bg, color: selected.color }}
                  >
                    {selected.icon}
                  </div>
                  <div>
                    <SheetTitle className="text-[16px] font-semibold">
                      {selected.name}
                    </SheetTitle>
                    <div className="mt-1">
                      <StatusPill status={selected.status} variant={selected.statusVariant} />
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-[12px] leading-relaxed" style={{ color: 'var(--foreground-secondary)' }}>
                  {selected.description}
                </p>
              </SheetHeader>

              {/* Settings toggles */}
              <div className="px-6 py-5">
                <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--foreground-tertiary)' }}>
                  Configurações
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg px-3 py-2.5" style={{ background: 'var(--morus-surface)' }}>
                    <div>
                      <p className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>Sincronização automática</p>
                      <p className="text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>Sincroniza a cada 15 minutos</p>
                    </div>
                    <Switch checked={autoSync} onCheckedChange={setAutoSync} />
                  </div>
                  <div className="flex items-center justify-between rounded-lg px-3 py-2.5" style={{ background: 'var(--morus-surface)' }}>
                    <div>
                      <p className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>Notificações de erro</p>
                      <p className="text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>Alertar quando houver falhas</p>
                    </div>
                    <Switch checked={errorNotif} onCheckedChange={setErrorNotif} />
                  </div>
                  <div className="flex items-center justify-between rounded-lg px-3 py-2.5" style={{ background: 'var(--morus-surface)' }}>
                    <div>
                      <p className="text-[13px] font-medium" style={{ color: 'var(--foreground)' }}>Modo de debug</p>
                      <p className="text-[11px]" style={{ color: 'var(--foreground-tertiary)' }}>Registrar logs detalhados</p>
                    </div>
                    <Switch checked={debugMode} onCheckedChange={setDebugMode} />
                  </div>
                </div>
              </div>

              {/* Credentials */}
              <div className="px-6 pb-5">
                <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--foreground-tertiary)' }}>
                  Credenciais
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="mb-1.5 block text-[12px] font-medium" style={{ color: 'var(--foreground-secondary)' }}>
                      API Key
                    </label>
                    <div className="relative">
                      <input
                        type={showSecret ? 'text' : 'password'}
                        defaultValue={`${selected.name.toLowerCase().replace(/[^a-z]/g, '')}_••••••••a3f2`}
                        readOnly
                        className="input-premium w-full rounded-lg px-3.5 py-2.5 pr-10 text-[13px] outline-none font-mono"
                        style={{ color: 'var(--foreground)' }}
                      />
                      <button
                        onClick={() => setShowSecret(!showSecret)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        style={{ color: 'var(--foreground-tertiary)' }}
                      >
                        {showSecret ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[12px] font-medium" style={{ color: 'var(--foreground-secondary)' }}>
                      Webhook URL
                    </label>
                    <input
                      type="text"
                      defaultValue={`https://api.morus.io/webhooks/${selected.name.toLowerCase().replace(/[^a-z]/g, '')}`}
                      readOnly
                      className="input-premium w-full rounded-lg px-3.5 py-2.5 text-[13px] outline-none font-mono"
                      style={{ color: 'var(--foreground)' }}
                    />
                  </div>
                </div>
              </div>

              {/* Sync timeline */}
              <div className="px-6 pb-5">
                <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--foreground-tertiary)' }}>
                  Últimas Sincronizações
                </h4>
                <div className="space-y-2">
                  {[
                    { time: '14:32', status: 'Sucesso', records: '1.247', ok: true },
                    { time: '14:17', status: 'Sucesso', records: '23', ok: true },
                    { time: '14:02', status: 'Parcial', records: '18/20', ok: false },
                  ].map((sync, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-lg px-3 py-2" style={{ background: 'var(--morus-surface)' }}>
                      <span
                        className="status-dot"
                        style={{ background: sync.ok ? 'var(--morus-emerald)' : 'var(--morus-amber)' }}
                      />
                      <span className="text-[12px] tabular-nums" style={{ color: 'var(--foreground-tertiary)' }}>{sync.time}</span>
                      <span className="text-[12px] font-medium" style={{ color: sync.ok ? 'var(--morus-emerald)' : 'var(--morus-amber)' }}>
                        {sync.status}
                      </span>
                      <span className="ml-auto text-[12px] tabular-nums" style={{ color: 'var(--foreground-secondary)' }}>
                        {sync.records} registros
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer actions */}
              <SheetFooter className="mt-auto flex-row gap-2 border-t pt-4" style={{ borderColor: 'var(--morus-border)' }}>
                <button
                  onClick={handleSave}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
                  style={{ background: 'var(--morus-emerald)' }}
                >
                  <Save size={14} />
                  Salvar
                </button>
                <button
                  onClick={handleTest}
                  disabled={testing}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-morus-surface-hover disabled:opacity-50"
                  style={{ borderColor: 'var(--morus-border)', color: 'var(--foreground-secondary)' }}
                >
                  <Wifi size={14} className={testing ? 'animate-pulse' : ''} />
                  {testing ? 'Testando…' : 'Testar'}
                </button>
                <button
                  onClick={handleDisconnect}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border px-4 py-2.5 text-[13px] font-medium transition-colors hover:opacity-90"
                  style={{
                    borderColor: 'var(--morus-danger)',
                    color: 'var(--morus-danger)',
                    background: 'rgba(239, 68, 68, 0.06)',
                  }}
                >
                  Desconectar
                </button>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}