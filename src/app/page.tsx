'use client';

import { useAppStore } from '@/lib/store';
import { useAccentColor } from '@/hooks/use-accent-color';
import { MorusSidebar } from '@/components/morus/sidebar';
import { Topbar } from '@/components/morus/topbar';
import { CommandPalette } from '@/components/morus/command-palette';
import { KeyboardShortcutsDialog } from '@/components/morus/keyboard-shortcuts';
import { MorusFooter, BackToTopButton } from '@/components/morus/footer';
import { DashboardPage } from '@/components/morus/dashboard';
import {
  AgentSearchPage,
  ManualEntryPage,
  BaseTransferPage,
  DeactivationPage,
  CancelTicketPage,
  ContractsPage,
  TifluxPage,
  MetricsCenterPage,
  OperationalBasesPage,
  DocumentsPage,
  BatchImportPage,
  SettingsPage,
  LogsPage,
  AdministrationPage,
  IntegrationsPage,
} from '@/components/morus/modules';
import { motion, AnimatePresence } from 'framer-motion';

const MODULE_MAP: Record<string, React.ComponentType> = {
  dashboard: DashboardPage,
  'agent-search': AgentSearchPage,
  'manual-entry': ManualEntryPage,
  'base-transfer': BaseTransferPage,
  deactivation: DeactivationPage,
  'cancel-ticket': CancelTicketPage,
  contracts: ContractsPage,
  tiflux: TifluxPage,
  metrics: MetricsCenterPage,
  'operational-bases': OperationalBasesPage,
  documents: DocumentsPage,
  'batch-import': BatchImportPage,
  settings: SettingsPage,
  logs: LogsPage,
  administration: AdministrationPage,
  integrations: IntegrationsPage,
};

export default function Home() {
  const { activeModule, sidebarCollapsed, sidebarHovered } = useAppStore();
  // Apply user-selected accent color to CSS variables + persist to localStorage.
  useAccentColor();

  const sidebarWidth = !sidebarCollapsed || sidebarHovered ? 260 : 68;
  const ActivePage = MODULE_MAP[activeModule] || DashboardPage;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Sidebar */}
      <MorusSidebar />

      {/* Topbar */}
      <Topbar />

      {/* Main Content Area */}
      <main
        className="flex min-h-screen flex-col pt-[52px] transition-all duration-200"
        style={{
          marginLeft: sidebarWidth,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="mx-auto w-full max-w-[1440px] flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{
                duration: 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <ActivePage />
            </motion.div>
          </AnimatePresence>
        </div>
        <MorusFooter />
      </main>

      {/* Command Palette */}
      <CommandPalette />

      {/* Keyboard Shortcuts Help Dialog */}
      <KeyboardShortcutsDialog />

      {/* Back to top floating button */}
      <BackToTopButton />
    </div>
  );
}