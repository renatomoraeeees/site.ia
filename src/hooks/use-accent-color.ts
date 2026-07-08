'use client';

import { useEffect } from 'react';
import { useAppStore, ACCENT_COLORS, type AccentColor } from '@/lib/store';

const STORAGE_KEY = 'morus:accent-color';

/**
 * Parses a hex color (#RRGGBB) into its RGB components.
 * Returns null if the input is malformed.
 */
function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const match = /^#([0-9a-fA-F]{6})$/.exec(hex);
  if (!match) return null;
  const value = match[1];
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}

/**
 * Applies the chosen accent color to the global CSS custom properties
 * on <html>. This makes every component referencing --morus-emerald,
 * --primary, --accent, --ring, --chart-1, etc. adopt the new accent
 * instantly without re-rendering the tree.
 */
function applyAccentVars(color: AccentColor) {
  if (typeof document === 'undefined') return;
  const config = ACCENT_COLORS[color];
  if (!config) return;

  const { hex } = config;
  const rgb = hexToRgb(hex) ?? { r: 16, g: 185, b: 129 };
  const { r, g, b } = rgb;

  const root = document.documentElement;
  root.style.setProperty('--morus-emerald', hex);
  root.style.setProperty('--morus-emerald-muted', `rgba(${r}, ${g}, ${b}, 0.08)`);
  root.style.setProperty('--primary', hex);
  root.style.setProperty('--sidebar-primary', hex);
  root.style.setProperty('--sidebar-ring', hex);
  root.style.setProperty('--accent', hex);
  root.style.setProperty('--ring', `rgba(${r}, ${g}, ${b}, 0.4)`);
  root.style.setProperty('--chart-1', hex);
}

/**
 * useAccentColor
 *
 * Synchronizes the active accent color from the Zustand store with:
 *  - the document's CSS custom properties (so all UI re-themes instantly)
 *  - localStorage (so the preference survives reloads)
 *
 * On mount, any previously-saved accent color is restored into the store.
 */
export function useAccentColor() {
  const accentColor = useAppStore((s) => s.accentColor);
  const setAccentColor = useAppStore((s) => s.setAccentColor);

  // Restore saved accent color on first mount (client-only).
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as AccentColor | null;
      if (saved && saved in ACCENT_COLORS && saved !== accentColor) {
        setAccentColor(saved);
      }
    } catch {
      // localStorage may be unavailable (private mode, etc.) — ignore.
    }
  }, []);

  // Apply CSS variables + persist whenever accentColor changes.
  useEffect(() => {
    applyAccentVars(accentColor);
    try {
      window.localStorage.setItem(STORAGE_KEY, accentColor);
    } catch {
      // ignore persistence failures
    }
  }, [accentColor]);
}
