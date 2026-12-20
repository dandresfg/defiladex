# Defiladex

A fan-made guide to Defilade.

## Frontend structure

- `src/styles/global.css`: dark-only theme (in-game palette), Tailwind v4 and shadcn/ui tokens, fonts.
- `src/i18n/`: English (`/`) and Spanish (`/es/`) UI strings, `useTranslations()` and `localizePath()`.
- `src/layouts/`: `BaseLayout` (shell), `EntryLayout` (landing and section pages), `DetailLayout` (one squad or unit).
- `src/components/`: shared pieces; `src/components/ui/` holds shadcn/ui components.
- `src/views/`: page bodies shared by the English and Spanish routes in `src/pages/`.
