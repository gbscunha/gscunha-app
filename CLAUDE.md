# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
pnpm dev          # Start development server (localhost:3000)
pnpm build        # Production build (ignores TS/ESLint errors)
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

## Architecture Overview

This is a **Next.js 14 Portfolio Template** using the App Router with React Server Components. All content is configurable through the `/config` directory.

### Tech Stack
- **Framework:** Next.js 14.2.16 with App Router
- **UI:** Tailwind CSS 4 + Shadcn/ui components (52 pre-built in `/components/ui`)
- **Styling:** OKLCH color space for CSS variables, Space Grotesk font
- **i18n:** English (EN) and Brazilian Portuguese (PT-BR)
- **State:** React Context API (language management in `/contexts`)

### Key Directories
- `app/` - Next.js App Router pages (home only, template-ready)
- `components/` - Page sections (hero, about, portfolio, etc.) and `/ui` for Shadcn
- `config/` - **All configurable content** (types, site, social, portfolio, translations)
- `contexts/language-context.tsx` - Internationalization (EN/PT-BR)
- `hooks/` - Custom hooks (mobile detection, toast, scroll animation)
- `lib/utils.ts` - Tailwind `cn()` class merge utility

### Configuration System
All content is managed through config files - no need to edit components:
- `config/types.ts` - TypeScript interfaces for all configs
- `config/site.ts` - Site metadata, SEO, author info
- `config/social.ts` - Social links, contact info
- `config/portfolio.ts` - Portfolio categories and items
- `config/translations.ts` - All text in EN and PT-BR
- `config/index.ts` - Main export with helper functions

### Component Patterns
- Server components by default; use `"use client"` directive for interactive components
- Page sections wrapped in `ScrollFadeWrapper` for scroll animations
- Components import config and use `useLanguage()` hook for translations
- Sections return `null` if their config arrays are empty

### Path Alias
`@/*` maps to project root (e.g., `@/config`, `@/components`)

### Documentation
- `README.md` - Quick start and overview
- `CUSTOMIZATION.md` - Detailed customization guide
- `ARCHITECTURE.md` - Technical architecture
- `DEPLOYMENT.md` - Production deployment guide
