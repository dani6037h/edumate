import type { SVGProps } from 'react';

export type NavGlyphName =
  | 'home'
  | 'tasks'
  | 'planner'
  | 'assistant'
  | 'subjects'
  | 'notes'
  | 'analytics'
  | 'quizzes'
  | 'settings'
  | 'more';

interface NavGlyphProps extends SVGProps<SVGSVGElement> {
  name: NavGlyphName;
  size?: number;
  strokeWidth?: number;
}

/**
 * A cohesive, hand-drawn navigation icon family for EduMate.
 * Every glyph uses the same 24px grid, rounded terminals and optical weight.
 */
export function NavGlyph({ name, size = 22, strokeWidth = 1.8, ...props }: NavGlyphProps) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  const shapes: Record<NavGlyphName, React.ReactNode> = {
    home: (
      <>
        <path d="m3.7 10.3 8.3-6.8 8.3 6.8" />
        <path d="M5.7 9.2v9.1a1.8 1.8 0 0 0 1.8 1.8h9a1.8 1.8 0 0 0 1.8-1.8V9.2" />
        <path d="M9.1 20.1v-5.4h5.8v5.4" />
      </>
    ),
    tasks: (
      <>
        <rect x="4.1" y="3.8" width="15.8" height="16.4" rx="2.7" />
        <path d="m7.3 9.2 1.35 1.35 2.35-2.7M13.8 9.6h3.1" />
        <path d="m7.3 15.1 1.35 1.35 2.35-2.7M13.8 15.5h3.1" />
      </>
    ),
    planner: (
      <>
        <rect x="3.5" y="5.3" width="17" height="15.2" rx="2.8" />
        <path d="M7.6 3.6v3.5M16.4 3.6v3.5M3.8 9.5h16.4" />
        <path d="M8 13h.01M12 13h.01M16 13h.01M8 16.8h.01M12 16.8h.01" strokeWidth="2.6" />
      </>
    ),
    assistant: (
      <>
        <path d="M5 5.2h14a2 2 0 0 1 2 2v8.1a2 2 0 0 1-2 2h-7.1l-4.2 3v-3H5a2 2 0 0 1-2-2V7.2a2 2 0 0 1 2-2Z" />
        <path d="M8 10.7h.01M12 10.7h.01M16 10.7h.01" strokeWidth="2.8" />
        <path d="M17.3 2.7v2.1M16.25 3.75h2.1" strokeWidth="1.5" />
      </>
    ),
    subjects: (
      <>
        <path d="M12 6.1c-2.4-1.8-5.1-2.4-8.3-1.8v14.1c3.2-.6 5.9 0 8.3 1.8 2.4-1.8 5.1-2.4 8.3-1.8V4.3c-3.2-.6-5.9 0-8.3 1.8Z" />
        <path d="M12 6.2v13.8M6.5 8.2c1.2-.1 2.4.1 3.5.6M17.5 8.2c-1.2-.1-2.4.1-3.5.6" />
      </>
    ),
    notes: (
      <>
        <path d="M6 3.8h8.5l3.5 3.6v8.2" />
        <path d="M14.2 3.9v4h3.7M6 3.8a1.8 1.8 0 0 0-1.8 1.8v12.7A1.8 1.8 0 0 0 6 20.1h7.1" />
        <path d="M7.7 11h6.4M7.7 14.2h4.8" />
        <path d="m14.1 18.9 4.7-4.7 1.7 1.7-4.7 4.7-2.4.7.7-2.4Z" />
      </>
    ),
    analytics: (
      <>
        <path d="M4 19.8V4.2M4 19.8h16" />
        <path d="M7.2 16.1v-3.3h2.6v3.3M12 16.1V8.8h2.6v7.3M16.8 16.1v-5h2.6v5" />
        <path d="m7.3 9.2 3.1-2.5 2.6 1.1 4.6-4" />
      </>
    ),
    quizzes: (
      <>
        <rect x="5" y="4.6" width="14" height="16" rx="2.4" />
        <path d="M9 4.5V3.8A1.8 1.8 0 0 1 10.8 2h2.4A1.8 1.8 0 0 1 15 3.8v.7" />
        <path d="m8.1 12.2 1.7 1.7 3.3-3.5M14.8 12.8h1.2M8.2 17h7.8" />
      </>
    ),
    settings: (
      <>
        <path d="M12 3.1v2.1M12 18.8v2.1M3.1 12h2.1M18.8 12h2.1M5.7 5.7l1.5 1.5m9.6 9.6 1.5 1.5m0-12.6-1.5 1.5m-9.6 9.6-1.5 1.5" />
        <circle cx="12" cy="12" r="6.1" />
        <circle cx="12" cy="12" r="2.2" />
      </>
    ),
    more: (
      <>
        {[6, 12, 18].flatMap((y) => [6, 12, 18].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.15" fill="currentColor" stroke="none" />))}
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      data-nav-glyph={name}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...common}
      {...props}
    >
      {shapes[name]}
    </svg>
  );
}
