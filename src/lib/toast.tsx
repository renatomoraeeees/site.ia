'use client';

import { toast } from 'sonner';
import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  Loader2,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';

/**
 * MORUS Toast Notification System
 * Centralized premium toast presets using sonner.
 * All toasts use the design-system CSS variables for consistent theming.
 */

type ToastVariant = 'success' | 'error' | 'warning' | 'info' | 'loading';

const VARIANT_CONFIG: Record<
  ToastVariant,
  { icon: LucideIcon; color: string; bg: string }
> = {
  success: {
    icon: CheckCircle2,
    color: 'var(--morus-emerald)',
    bg: 'rgba(16, 185, 129, 0.1)',
  },
  error: {
    icon: AlertCircle,
    color: 'var(--morus-danger)',
    bg: 'rgba(239, 68, 68, 0.1)',
  },
  warning: {
    icon: AlertTriangle,
    color: 'var(--morus-amber)',
    bg: 'rgba(245, 158, 11, 0.1)',
  },
  info: {
    icon: Info,
    color: 'var(--morus-info)',
    bg: 'rgba(59, 130, 246, 0.1)',
  },
  loading: {
    icon: Loader2,
    color: 'var(--morus-emerald)',
    bg: 'rgba(16, 185, 129, 0.1)',
  },
};

function renderIcon(variant: ToastVariant) {
  const config = VARIANT_CONFIG[variant];
  const Icon = config.icon;
  return (
    <Icon
      size={16}
      strokeWidth={2}
      className={variant === 'loading' ? 'animate-spin' : undefined}
      style={{ color: config.color }}
    />
  );
}

interface ToastOptions {
  description?: string;
  duration?: number;
  action?: { label: string; onClick: () => void };
}

function showToast(
  variant: ToastVariant,
  title: string,
  options?: ToastOptions,
) {
  const duration = options?.duration ?? 4000;
  return toast(title, {
    description: options?.description,
    duration,
    icon: renderIcon(variant),
    action: options?.action
      ? {
          label: options.action.label,
          onClick: options.action.onClick,
        }
      : undefined,
    style: {
      // Premium dark card styling
      background: 'var(--card)',
      border: '1px solid var(--morus-border)',
      color: 'var(--foreground)',
      borderRadius: '12px',
      boxShadow:
        '0 25px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)',
    },
    descriptionClassName: 'text-[var(--foreground-secondary)]',
    classNames: {
      actionButton:
        'bg-[var(--morus-surface)] hover:bg-[var(--morus-surface-hover)] text-[var(--foreground)] border border-[var(--morus-border)]',
    },
  });
}

export const morusToast = {
  success: (title: string, options?: ToastOptions) =>
    showToast('success', title, options),
  error: (title: string, options?: ToastOptions) =>
    showToast('error', title, options),
  warning: (title: string, options?: ToastOptions) =>
    showToast('warning', title, options),
  info: (title: string, options?: ToastOptions) =>
    showToast('info', title, options),
  loading: (title: string, options?: ToastOptions) =>
    showToast('loading', title, { ...options, duration: Infinity }),
  promise: async function<T>(
    promise: Promise<T>,
    config: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((err: unknown) => string);
    },
  ): Promise<T> {
    const id = showToast('loading', config.loading, { duration: Infinity });
    try {
      const data = await promise;
      const successMsg =
        typeof config.success === 'function'
          ? config.success(data)
          : config.success;
      toast.dismiss(id);
      showToast('success', successMsg);
      return data;
    } catch (err) {
      const errorMsg =
        typeof config.error === 'function' ? config.error(err) : config.error;
      toast.dismiss(id);
      showToast('error', errorMsg);
      throw err;
    }
  },
  dismiss: (id?: string | number) => toast.dismiss(id),
  dismissAll: () => toast.dismiss(),
};

export type { ToastVariant };
export type { ReactNode };
