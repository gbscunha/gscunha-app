# Portfolio Template

A modern, production-ready portfolio template built with Next.js 14, Tailwind CSS 4, and Shadcn/ui. Features bilingual support (English/Portuguese), beautiful animations, and a fully customizable configuration system.

## Features

- **Next.js 14** with App Router and React Server Components
- **Tailwind CSS 4** with OKLCH color space
- **Shadcn/ui** - 52 pre-built accessible components
- **Bilingual Support** - English (EN) and Brazilian Portuguese (PT-BR)
- **Fully Configurable** - All content controlled via config files
- **SEO Optimized** - Meta tags, Open Graph, Twitter Cards, JSON-LD
- **Responsive Design** - Mobile-first approach
- **Beautiful Animations** - Scroll animations, hover effects
- **Type-Safe** - Full TypeScript support

## Quick Start

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd portfolio-app

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio.

## Configuration

All content is managed through configuration files in the `/config` directory. **No need to modify component code** to customize your portfolio.

### Configuration Files

| File | Description |
|------|-------------|
| `config/site.ts` | Site metadata, SEO, author info |
| `config/social.ts` | Social media links, contact info |
| `config/navigation.ts` | Navigation menu items |
| `config/portfolio.ts` | Portfolio categories and projects |
| `config/talks.ts` | Talks and speaking engagements |
| `config/clients.ts` | Client/company logos |
| `config/companies.ts` | Featured companies/projects |
| `config/hero.ts` | Hero section configuration |
| `config/about.ts` | About section, certifications |
| `config/translations.ts` | All text content (EN/PT-BR) |

### Step-by-Step Customization

1. **Update Site Info** (`config/site.ts`)
   ```typescript
   export const siteConfig = {
     name: "Your Portfolio",
     description: "Your description",
     url: "https://your-domain.com",
     author: {
       name: "Your Name",
       email: "your@email.com",
       // ...
     },
   }
   ```

2. **Add Your Social Links** (`config/social.ts`)
   ```typescript
   export const socialLinks = [
     {
       platform: "linkedin",
       label: "LinkedIn",
       url: "https://linkedin.com/in/your-profile",
       icon: "/icons/linkedin.svg",
       // ...
     },
   ]
   ```

3. **Add Your Projects** (`config/portfolio.ts`)
   ```typescript
   export const portfolioItems = [
     {
       id: "project-1",
       title: "Project Name",
       image: "/images/portfolio/project.png",
       link: "https://your-case-study.com",
       category: "product",
     },
   ]
   ```

4. **Update Translations** (`config/translations.ts`)
   - Modify all text content for both EN and PT-BR
   - Supports markdown formatting: `**bold**` and `*italic*`

5. **Replace Images**
   - Profile: `/public/images/profile.jpg`
   - Background: `/public/images/background.jpg`
   - Portfolio: `/public/images/portfolio/`
   - Client logos: `/public/images/clients/`

See [CUSTOMIZATION.md](./CUSTOMIZATION.md) for detailed instructions.

## Project Structure

```
portfolio-app/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── sitemap.ts          # Dynamic sitemap
│   └── robots.ts           # Robots.txt config
├── components/             # React components
│   ├── hero-section.tsx    # Hero section
│   ├── about-section.tsx   # About section
│   ├── portfolio-section.tsx
│   ├── talks-section.tsx
│   ├── blog-section.tsx
│   ├── footer.tsx
│   ├── navbar.tsx
│   └── ui/                 # Shadcn/ui components
├── config/                 # Configuration files
│   ├── types.ts            # TypeScript interfaces
│   ├── site.ts             # Site metadata
│   ├── social.ts           # Social links
│   ├── portfolio.ts        # Portfolio items
│   ├── translations.ts     # i18n content
│   └── index.ts            # Main export
├── contexts/               # React contexts
│   └── language-context.tsx
├── hooks/                  # Custom hooks
├── lib/                    # Utilities
└── public/                 # Static assets
```

## Commands

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

## Deployment

This template is optimized for deployment on:

- **Vercel** (recommended) - Zero configuration
- **Netlify** - Use Next.js plugin
- **Docker** - Dockerfile included
- **Any Node.js host**

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## Documentation

- [CUSTOMIZATION.md](./CUSTOMIZATION.md) - Detailed customization guide
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Technical architecture overview
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Production deployment guide

## Tech Stack

- **Framework:** Next.js 14.2.16
- **Styling:** Tailwind CSS 4, OKLCH colors
- **UI Components:** Shadcn/ui (Radix UI primitives)
- **Font:** Space Grotesk
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React
- **Language:** TypeScript

## License

MIT License - feel free to use this template for your personal or commercial projects.

## Support

If you find this template helpful, please consider:
- Giving it a star ⭐
- Sharing it with others
- Contributing improvements

---

Built with ❤️ using Next.js and Tailwind CSS
