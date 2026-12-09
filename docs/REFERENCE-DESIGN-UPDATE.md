# Reference update — luminous liquid-glass buttons and custom navigation

## Visual direction
The two latest user-supplied reference images set the button direction: a softly translucent, luminous capsule with a violet-to-pink gradient visible through the glass, a clear glossy rim, a bright top reflection and a broad pink/purple ambient halo. The same physical button treatment is used against both light and dark environments. It replaces the prior black/prismatic capsule treatment for primary actions.

## Actual application components updated
- `src/components/ui/Button.tsx` continues to provide the shared semantic button API. Its primary, glass, secondary and outline variants now use the new glass material, while danger/link/ghost retain their semantic roles. All sizes, loading, disabled, active and keyboard-focus states remain supported.
- `src/components/navigation/NavGlyph.tsx` introduces a bespoke SVG icon family on a consistent 24×24 grid, with round caps, round joins and a unified optical stroke. The set covers home, tasks, planner, assistant, subjects, notes, analytics, quizzes, settings and more.
- `src/components/navigation/MobileBottomNav.tsx` and `Sidebar.tsx` now use that same icon family. Mobile keeps five clear destinations: home, tasks, planner, assistant and more. The compact planner label is shortened to avoid clipping on narrow phones. Desktop navigation retains all nine destinations.
- `src/index.css` defines light and dark materials, pink/violet ambient glow, glossy highlights, hover sheen, pressed feedback, keyboard focus, reduced-motion handling and responsive dock sizing.

## Design decisions
- The primary button uses a rich violet/magenta/pink glass fill so the white label remains readable over both light and dark backgrounds.
- Secondary and outline actions use frosted, translucent glass with a quieter lilac/rose rim to preserve hierarchy.
- The danger variant remains recognizably destructive rather than being recolored as a primary action.
- Navigation icons are inline SVGs authored for this product instead of unrelated downloaded icons, ensuring consistent stroke, size and meaning.

## Validation
- TypeScript check using the available system TypeScript compiler: passed.
- PostCSS parser check for the complete stylesheet: passed.
- The previous Windows dependency tree was retained byte-for-byte; no `node_modules` files were intentionally removed or rewritten.
- Native Windows Vite build and Oxlint were not executed in this Linux environment because this bundle carries Windows-specific native packages. Run `npm run typecheck`, `npm run lint` and `npm run build` on Windows for final platform-native verification.
