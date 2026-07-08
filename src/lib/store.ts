import { create } from "zustand";

export type ModuleId =
  | "dashboard"
  | "agent-search"
  | "manual-entry"
  | "base-transfer"
  | "deactivation"
  | "cancel-ticket"
  | "contracts"
  | "tiflux"
  | "metrics"
  | "operational-bases"
  | "documents"
  | "batch-import"
  | "settings"
  | "logs"
  | "administration"
  | "integrations";

export type AccentColor = 'emerald' | 'purple' | 'amber' | 'blue' | 'rose';

export const ACCENT_COLORS: Record<
  AccentColor,
  { name: string; hex: string; preview: string }
> = {
  emerald: { name: 'Esmeralda', hex: '#10B981', preview: '#10B981' },
  purple: { name: 'Roxo', hex: '#8B5CF6', preview: '#8B5CF6' },
  amber: { name: 'Âmbar', hex: '#F59E0B', preview: '#F59E0B' },
  blue: { name: 'Azul', hex: '#3B82F6', preview: '#3B82F6' },
  rose: { name: 'Rosa', hex: '#EC4899', preview: '#EC4899' },
};

interface NavItem {
  id: ModuleId;
  label: string;
  icon: string;
  category: "operations" | "management" | "system";
  badge?: number;
  shortcut?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Command Center", icon: "LayoutDashboard", category: "operations", shortcut: "⌘1" },
  { id: "agent-search", label: "Busca de Agente", icon: "Search", category: "operations", shortcut: "⌘2" },
  { id: "manual-entry", label: "Entrada Manual", icon: "UserPlus", category: "operations", shortcut: "⌘3" },
  { id: "base-transfer", label: "Troca de Base", icon: "ArrowLeftRight", category: "operations" },
  { id: "deactivation", label: "Desativação", icon: "UserMinus", category: "operations" },
  { id: "cancel-ticket", label: "Cancelar Chamado", icon: "XCircle", category: "operations" },
  { id: "contracts", label: "Contratos", icon: "FileText", category: "operations", badge: 3 },
  { id: "tiflux", label: "Tiflux", icon: "Zap", category: "operations" },
  { id: "batch-import", label: "Importação em Lote", icon: "Upload", category: "operations" },
  { id: "documents", label: "Documentos & Antecedentes", icon: "FileSearch", category: "operations" },
  { id: "metrics", label: "Central de Métricas", icon: "BarChart3", category: "management" },
  { id: "operational-bases", label: "Bases Operacionais", icon: "Database", category: "management" },
  { id: "administration", label: "Administração", icon: "Shield", category: "management" },
  { id: "integrations", label: "Integrações", icon: "Puzzle", category: "management" },
  { id: "logs", label: "Logs", icon: "ScrollText", category: "system" },
  { id: "settings", label: "Configurações", icon: "Settings", category: "system" },
];

interface AppState {
  activeModule: ModuleId;
  sidebarCollapsed: boolean;
  sidebarHovered: boolean;
  commandPaletteOpen: boolean;
  accentColor: AccentColor;
  recentModules: ModuleId[];
  setActiveModule: (id: ModuleId) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSidebarHovered: (hovered: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setAccentColor: (color: AccentColor) => void;
  setRecentModules: (modules: ModuleId[]) => void;
  addToRecent: (id: ModuleId) => void;
  navigateTo: (id: ModuleId) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  activeModule: "dashboard",
  sidebarCollapsed: false,
  sidebarHovered: false,
  commandPaletteOpen: false,
  accentColor: "emerald",
  recentModules: [],
  setActiveModule: (id) => {
    set({ activeModule: id });
    get().addToRecent(id);
  },
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setSidebarHovered: (hovered) => set({ sidebarHovered: hovered }),
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  setAccentColor: (color) => set({ accentColor: color }),
  setRecentModules: (modules) =>
    set({
      recentModules: Array.from(new Set(modules)).slice(0, 5),
    }),
  addToRecent: (id) =>
    set((state) => {
      const filtered = state.recentModules.filter((m) => m !== id);
      return { recentModules: [id, ...filtered].slice(0, 5) };
    }),
  navigateTo: (id) => {
    set({ activeModule: id, commandPaletteOpen: false });
    get().addToRecent(id);
  },
}));
