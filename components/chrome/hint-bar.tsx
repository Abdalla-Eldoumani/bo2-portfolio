'use client';

import { useRouter } from 'next/navigation';
import { navigation } from '@/lib/data/navigation';
import { sfxBack, sfxMove, sfxOpen, sfxSelect } from '@/lib/sfx';
import { siteConfig } from '@/lib/site-config';
import { useScreen } from '@/lib/use-screen';

/*
  The strip along the bottom: the keys that work on this screen, each one also
  a button, and who made the site. COPY, RESYNC and FIELD SIM belong to their
  own screens, so those go out as `bo2-action` events.
*/

type Hint = {
  key: string;
  label: string;
  action?:
    | 'back'
    | 'resume'
    | 'cycle'
    | 'copy'
    | 'resync'
    | 'print'
    | 'select'
    | 'fieldsim';
};

const BACK: Hint = { key: 'ESC', label: 'BACK', action: 'back' };
const CYCLE: Hint = { key: '◄ ►', label: 'SCREENS', action: 'cycle' };
const RESUME: Hint = { key: 'CTRL P', label: 'RESUME', action: 'resume' };

const HINTS: Record<string, Hint[]> = {
  '/': [
    { key: '↵', label: 'SELECT', action: 'select' },
    { key: '↑↓', label: 'NAVIGATE' },
    RESUME,
  ],
  '/missions': [
    { key: '↑↓', label: 'SELECT OP' },
    { key: '↵', label: 'FIELD SIM', action: 'fieldsim' },
    BACK,
    CYCLE,
  ],
  '/comms': [
    { key: '↑↓', label: 'CHANNEL' },
    { key: '↵', label: 'TRANSMIT' },
    BACK,
    { key: 'C', label: 'COPY ADDRESS', action: 'copy' },
  ],
  '/scoreboard': [BACK, CYCLE, { key: 'R', label: 'RESYNC', action: 'resync' }],
  '/resume': [BACK, { key: 'CTRL P', label: 'PRINT', action: 'print' }],
};

const DEFAULT_HINTS: Hint[] = [
  { key: '↵', label: 'SELECT' },
  BACK,
  CYCLE,
  RESUME,
];

export function HintBar({ onMenu }: { onMenu: () => void }) {
  const pathname = useScreen();
  const router = useRouter();
  const hints = HINTS[pathname] ?? DEFAULT_HINTS;

  // The field dossier runs to the frame bottom like a real document under
  // review — no hint bar (the export rail carries the actions).
  if (pathname === '/resume') return null;

  const act = (action?: Hint['action']) => {
    switch (action) {
      case 'back':
        if (pathname !== '/') {
          sfxBack();
          router.push('/');
        }
        return;
      case 'resume':
        sfxSelect();
        router.push('/resume');
        return;
      case 'cycle': {
        const i = navigation.findIndex((n) => n.href === pathname);
        const next = navigation[(i + 1) % navigation.length];
        sfxMove();
        router.push(next.href);
        return;
      }
      case 'select': {
        // Lobby: hand focus to the menu so ↑↓/↵ take over.
        sfxMove();
        document
          .querySelector<HTMLAnchorElement>('a[data-row]')
          ?.focus();
        return;
      }
      case 'copy':
      case 'resync':
      case 'fieldsim':
        window.dispatchEvent(
          new CustomEvent('bo2-action', { detail: action }),
        );
        return;
      case 'print':
        sfxSelect();
        window.print();
        return;
    }
  };

  const renderChip = (hint: Hint, compact = false) => {
    const inner = (
      <>
        <kbd className="keycap text-ink">{hint.key}</kbd>
        <span
          className={`font-label font-semibold tracking-[0.05em] text-ink-2 ${
            compact ? 'text-[12px]' : 'text-[13px]'
          }`}
        >
          {hint.label}
        </span>
      </>
    );
    if (!hint.action) {
      return (
        <span key={hint.key + hint.label} className="flex items-center gap-2">
          {inner}
        </span>
      );
    }
    return (
      <button
        key={hint.key + hint.label}
        type="button"
        onClick={() => act(hint.action)}
        className="tap-target confirm-punch group flex items-center gap-2 hover:[&_.keycap]:border-orange-frame hover:[&_.keycap]:text-orange-core hover:[&_span]:text-orange-core"
      >
        {inner}
      </button>
    );
  };

  return (
    <footer
      data-print-hide
      className="chrome-bar fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-9 lg:py-2"
    >
      {/* Desktop hints */}
      <div className="hidden items-center gap-7 lg:flex">
        {hints.map((h) => renderChip(h))}
      </div>

      {/* Mobile hints: BACK (off-lobby) + MENU */}
      <div className="flex items-center gap-4 lg:hidden">
        {pathname !== '/' && renderChip(BACK, true)}
        <button
          type="button"
          onClick={() => {
            sfxOpen();
            onMenu();
          }}
          className="tap-target confirm-punch flex items-center gap-2"
          aria-label="Open menu"
          aria-haspopup="dialog"
        >
          <span className="keycap text-ink">☰</span>
          <span className="font-label text-[12px] font-semibold tracking-[0.05em] text-ink-2">
            MENU
          </span>
        </button>
      </div>

      <div className="flex items-center gap-3 whitespace-nowrap font-label text-[12px] font-semibold text-ink-2 sm:gap-5 sm:text-[13px] lg:text-[13.5px]">
        <a href={siteConfig.portfolio} className="tap-target hover:text-orange-core">
          Made by {siteConfig.name}
        </a>
        <a
          href={siteConfig.source}
          target="_blank"
          rel="noreferrer"
          className="tap-target hover:text-orange-core"
        >
          Source
        </a>
      </div>
    </footer>
  );
}
