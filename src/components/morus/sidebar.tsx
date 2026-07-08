'use client';

import { Fragment } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore, NAV_ITEMS, type ModuleId } from '@/lib/store';
import { TreePine, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import * as Icons from 'lucide-react';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';

const SPRING = {
  duration: 0.2,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

const FADE_SPRING = { duration: 0.15, ease: [0.16, 1, 0.3, 1] as const };

const CATEGORY_LABELS: Record<string, string> = {
  operations: 'Operações',
  management: 'Gestão',
  system: 'Sistema',
};

const ICON_PROPS = { size: 18, strokeWidth: 1.8 };

const getIcon = (name: string, props?: React.ComponentProps<'svg'>) => {
  const IconComponent = (Icons as Record<string, React.ComponentType<any>>)[name];
  return IconComponent ? <IconComponent {...props} /> : null;
};

export function MorusSidebar() {
  const {
    activeModule,
    sidebarCollapsed,
    sidebarHovered,
    setActiveModule,
    setSidebarCollapsed,
    setSidebarHovered,
  } = useAppStore();

  const isExpanded = !sidebarCollapsed || sidebarHovered;

  const groupedItems = NAV_ITEMS.reduce<Record<string, typeof NAV_ITEMS>>(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {},
  );

  return (
    <motion.aside
      className="fixed left-0 top-0 z-40 flex h-screen select-none flex-col overflow-hidden border-r"
      style={{
        backgroundColor: 'var(--sidebar)',
        borderRightColor: 'var(--morus-border)',
      }}
      animate={{ width: isExpanded ? 260 : 68 }}
      transition={SPRING}
      onMouseEnter={() => {
        if (sidebarCollapsed) setSidebarHovered(true);
      }}
      onMouseLeave={() => setSidebarHovered(false)}
    >
      {/* Logo */}
      <div className="flex h-14 shrink-0 items-center px-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-morus-emerald/10 transition-colors duration-200 hover:bg-morus-emerald/15">
          <TreePine {...ICON_PROPS} className="text-morus-emerald" />
        </div>
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={SPRING}
              className="ml-3 whitespace-nowrap text-[15px] font-semibold tracking-tight text-foreground"
            >
              MORUS
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-hide px-2">
        <div className="flex flex-col gap-[2px]">
          {(['operations', 'management', 'system'] as const).map(
            (category, catIdx) => {
              const items = groupedItems[category];
              if (!items) return null;

              return (
                <div key={category} className={catIdx > 0 ? 'mt-3' : 'mt-1'}>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={FADE_SPRING}
                        className="mb-1.5 px-2"
                      >
                        <span className="text-[11px] font-medium uppercase tracking-wider text-foreground-tertiary">
                          {CATEGORY_LABELS[category]}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-col gap-[2px]">
                    {items.map((item) => {
                      const isActive = activeModule === item.id;

                      const navButton = (
                        <button
                          onClick={() => setActiveModule(item.id)}
                          className={[
                            'group relative flex w-full items-center rounded-md outline-none transition-colors duration-150',
                            isExpanded
                              ? 'h-[34px] gap-3 px-2'
                              : 'h-9 justify-center',
                            isActive
                              ? 'bg-morus-emerald/[0.08] text-foreground'
                              : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                          ].join(' ')}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="morus-sidebar-active"
                              className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-r-full bg-morus-emerald"
                              transition={{
                                type: 'spring',
                                stiffness: 500,
                                damping: 35,
                                mass: 0.6,
                              }}
                            />
                          )}

                          <div className="flex shrink-0 items-center justify-center">
                            {getIcon(item.icon, {
                              ...ICON_PROPS,
                              className: isActive ? 'text-morus-emerald' : undefined,
                            })}
                          </div>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                className="flex min-w-0 flex-1 items-center justify-between"
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -8 }}
                                transition={SPRING}
                              >
                                <span
                                  className="truncate text-[13px] font-medium"
                                  title={item.label}
                                >
                                  {item.label}
                                </span>

                                <div className="ml-auto flex shrink-0 items-center gap-2 pl-2">
                                  {item.shortcut && (
                                    <span className="tabular-nums text-[11px] text-foreground-tertiary">
                                      {item.shortcut}
                                    </span>
                                  )}
                                  {item.badge != null && item.badge > 0 && (
                                    <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-morus-emerald/15 px-1.5 text-[10px] font-semibold leading-none text-morus-emerald">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </button>
                      );

                      if (!isExpanded) {
                        return (
                          <Tooltip key={item.id}>
                            <TooltipTrigger asChild>
                              {navButton}
                            </TooltipTrigger>
                            <TooltipContent
                              side="right"
                              sideOffset={12}
                              className="rounded-lg border border-border bg-popover px-3 py-2 text-[13px] font-medium text-popover-foreground shadow-xl"
                            >
                              {item.label}
                              {item.shortcut && (
                                <span className="ml-2 text-[11px] text-muted-foreground">
                                  {item.shortcut}
                                </span>
                              )}
                            </TooltipContent>
                          </Tooltip>
                        );
                      }

                      return <Fragment key={item.id}>{navButton}</Fragment>;
                    })}
                  </div>
                </div>
              );
            },
          )}
        </div>
      </nav>

      {/* Bottom Section */}
      <div
        className="shrink-0 border-t px-2 pb-3 pt-2"
        style={{ borderColor: 'var(--morus-border)' }}
      >
        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          aria-label={sidebarCollapsed ? 'Expandir sidebar' : 'Recolher sidebar'}
          className={[
            'flex w-full items-center rounded-md text-sidebar-foreground outline-none transition-colors duration-150',
            'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
            isExpanded ? 'h-8 gap-3 px-2' : 'h-9 justify-center',
          ].join(' ')}
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen {...ICON_PROPS} />
          ) : (
            <PanelLeftClose {...ICON_PROPS} />
          )}
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={SPRING}
                className="text-[13px] font-medium"
              >
                {sidebarCollapsed ? 'Expandir' : 'Recolher'}
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* User profile */}
        <div
          className={[
            'mt-1 flex items-center rounded-md p-2 transition-colors duration-150',
            'hover:bg-sidebar-accent',
            !isExpanded ? 'justify-center' : 'gap-3',
          ].join(' ')}
        >
          <div className="relative shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-morus-emerald/15 text-[12px] font-semibold text-morus-emerald">
              RS
            </div>
            <div
              className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 bg-morus-emerald"
              style={{ borderColor: 'var(--sidebar)' }}
            />
          </div>
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                className="flex min-w-0 flex-col"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={SPRING}
              >
                <span className="truncate text-[13px] font-medium text-foreground">
                  Renato Silva
                </span>
                <span className="truncate text-[11px] text-foreground-tertiary">
                  Administrador
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}