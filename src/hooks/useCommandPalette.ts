import { useEffect, useState } from 'react';

export type PaletteMode = 'cmd' | 'search';

interface PaletteState {
  open: boolean;
  mode: PaletteMode;
}

interface UseCommandPalette extends PaletteState {
  openPalette: (mode?: PaletteMode) => void;
  closePalette: () => void;
  togglePalette: () => void;
}

/**
 * Keyboard wiring for the command palette:
 *   - Cmd/Ctrl+K       → toggle palette in "cmd" mode
 *   - "/" (outside input) → open in "search" mode
 *   - Esc              → close
 */
export function useCommandPalette(): UseCommandPalette {
  const [state, setState] = useState<PaletteState>({ open: false, mode: 'cmd' });

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const typing =
        !!target &&
        (tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setState((s) => ({ open: !s.open, mode: 'cmd' }));
        return;
      }
      if (e.key === '/' && !typing) {
        e.preventDefault();
        setState({ open: true, mode: 'search' });
        return;
      }
      if (e.key === 'Escape') {
        setState((s) => (s.open ? { ...s, open: false } : s));
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return {
    ...state,
    openPalette: (mode: PaletteMode = 'cmd') => setState({ open: true, mode }),
    closePalette: () => setState((s) => ({ ...s, open: false })),
    togglePalette: () =>
      setState((s) => ({ open: !s.open, mode: s.mode })),
  };
}
