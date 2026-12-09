# Typography Integration

- A local Persian-capable typeface is bundled with the application.
- The application uses a neutral internal family alias and does not display a font brand or font selector.
- Regular, light, medium, and bold weights are self-hosted in WOFF2 with WOFF fallbacks.
- The primary interface, form controls, navigation, buttons, dialogs, AI chat, Markdown text, chart labels, static design previews, and button component gallery share the same family.
- Remote font requests have been removed; the interface can load its typography without a third-party font CDN.
- The accompanying third-party license is preserved in `public/fonts/THIRD-PARTY-LICENSE.txt`.
