# Reference-matched visual implementation

This update is based on the user-supplied still images and three motion references received on 2026-12-03. The video frames were reviewed to capture motion and material behavior rather than treating the still images as static decoration.

## Reference-to-code mapping

| Supplied reference | Visual/interaction cues | EduMate implementation |
|---|---|---|
| `1000389443.mp4` | Glossy dark capsule, bright transparent edge, prismatic color fragment and moving specular reflection | `src/index.css`: `.ui-button--primary`, its `::before`/`::after` reflections, conic border and hover/pressed states |
| `1000389446.jpg`, `1000389445.mp4` | Nearly black dotted canvas; slim composer; rainbow perimeter becomes vivid on focus and moves along the edge | `src/pages/ai-assistant/AIAssistantPage.tsx`; `.ai-shell`, `.ai-messages`, `.ai-composer__inner` and focus-within animation in `src/index.css` |
| `1000389444.jpg` | Floating frosted mobile tab bar; simple line icons; one vivid active destination; five evenly spaced tabs | New `src/components/navigation/MobileBottomNav.tsx`, mounted by `src/components/layout/AppLayout.tsx`; `.mobile-dock*` styles in `src/index.css` |
| `1000389447.png` | Dark glass authentication card; vivid magenta/purple/coral lighting; restrained fields and high-contrast CTA | Existing Login/Register components retained; `.auth-shell`, `.auth-glass-card`, `.auth-field` and related overrides in `src/index.css` |
| `1000389449.jpg`, `1000389450.jpg`, `1000389451.jpg`, `original-837...mp4` | Convex translucent orb travels between light and dark capsules; soft inner/outer reflections and matching sun/moon glyph | `src/components/ui/Switch.tsx`; `.ui-theme-switch__*` styles in `src/index.css`; Settings keeps the system-theme option |

## Mobile navigation behavior

- Four direct destinations: Dashboard, Study planner, AI assistant and Tasks.
- The fifth item opens the existing full navigation drawer, preserving access to Subjects, Notes, Analytics, Quizzes and Settings.
- Active route is reflected through icon, label and soft glass tile.
- The drawer remains available for keyboard users, Escape-to-close and focus handling; the desktop sidebar is unchanged.
- Safe-area spacing is applied for phones with a bottom gesture area.

## Motion, accessibility and fallback

- The active chat border animation is triggered by `:focus-within`, not continuously while idle.
- The primary button's prism edge is subtle at rest and brightens on pointer hover.
- `prefers-reduced-motion: reduce` disables the new continuous animations and thumb transition.
- Switch semantics remain `role="switch"`, `aria-checked`, and a localized accessible label.
- Navigation is implemented with real `NavLink` elements and a real button for the More drawer, not decorative mock controls.
- The existing local bundled font files remain in the project; no remote font request was added.

## Validation performed

- `tsc --noEmit -p tsconfig.app.json` using the environment's TypeScript 5.8.3: passed with strict/no-unused checks enabled by the project config.
- PostCSS parser over the complete `src/index.css`: passed.
- Lucide icon exports used by the new mobile nav (`Grid2X2`, `CalendarDays`, `MessageCircle`, `ClipboardList`, `House`): confirmed present in the bundled library.
- Native Vite build and Oxlint were not run in this Linux environment because this Windows x64 dependency bundle contains platform-specific packages. Run the provided scripts on Windows to complete platform-native validation.

## Scope and existing limitations

This is a visual and navigation implementation update. It does not convert the existing local demo authentication or sample AI responses into server-backed services. The AI disclaimer in the page remains intact.
