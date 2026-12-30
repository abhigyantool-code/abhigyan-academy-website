# Abhigyan Academy — Tool Stack & Tech Specifications

**Project:** Abhigyan Academy — Defence Career Coaching Platform  
**Reference:** defence-career-navigator.vercel.app  
**Prepared for:** Antigravity (Development Team)  
**Date:** 30 December 2026

---

## 1. Frontend Stack

| Layer | Tool / Version | Purpose |
|-------|---------------|---------|
| Framework | Next.js 14+ (App Router) | React Server Components, SSR, file-based routing |
| Language | TypeScript 5.x | Type safety for course data & eligibility logic |
| Styling | Tailwind CSS 3.x | Utility-first CSS, dark theme |
| UI Icons | Tabler Icons (`@tabler/icons-react`) | Match reference site icon set |
| Fonts | Oswald (headings), Inter / system-ui (body), JetBrains Mono (mono accents) | Premium defence-academy typography |
| State / Data Fetching | TanStack Query (React Query) v5 | Server state caching, mutations |
| Forms | React Hook Form + Zod | Form validation for eligibility checker |
| Animations | Framer Motion | Hover effects, page transitions, chat widget pulse |
| Deployment | Vercel | Zero-config Next.js hosting, preview deployments |

---

## 2. Backend & API Stack

| Layer | Tool / Version | Purpose |
|-------|---------------|---------|
| API Routes | Next.js Route Handlers | REST endpoints (`/api/chat`, `/api/eligibility/check`, etc.) |
| Database | PostgreSQL (Supabase / Neon / Railway) | Courses, users, saved items, progress, chat sessions |
| ORM | Prisma or Drizzle | Type-safe database access |
| Auth | Clerk or NextAuth.js | Authentication, session management, login-gated routes |
| AI / LLM | OpenAI GPT-4o-mini or Anthropic Claude 3 Haiku | Streaming AI consultant responses |
| Streaming | Node.js `ReadableStream` + `TextDecoder` | Real-time token streaming in chat widget |
| Analytics | PostHog (self-hosted or cloud) | Session tracking, page views, custom events |
| Error Tracking | Sentry (optional) | Production error monitoring |

---

## 3. Environment Variables

```env
# Application
NEXT_PUBLIC_APP_URL=https://abhigyan-academy.vercel.app

# Auth (Clerk example)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
CLERK_SECRET_KEY=sk_live_...

# Database
DATABASE_URL="postgresql://user:pass@host:5432/db"

# AI
OPENAI_API_KEY=sk-...
# or
ANTHROPIC_API_KEY=sk-ant-...

# Analytics (PostHog)
NEXT_PUBLIC_POSTHOG_KEY=phc_...
POSTHOG_HOST=https://us.i.posthog.com

# Feature flags
NEXT_PUBLIC_FREE_CHAT_LIMIT=5
```

---

## 4. Database Schema (PostgreSQL + Prisma/Drizzle)

```sql
-- Courses
CREATE TABLE courses (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  full_name TEXT,
  force TEXT,
  source TEXT CHECK (source IN ('popular','women','merchant')),
  exam_type TEXT CHECK (exam_type IN ('written','ssb-direct','both')),
  age_min INTEGER,
  age_max INTEGER,
  min_qualification TEXT,
  gender TEXT CHECK (gender IN ('all','men','women')),
  salary TEXT,
  exam_body TEXT,
  service_duration TEXT,
  description TEXT,
  badge_color TEXT,
  features JSONB DEFAULT '[]',
  cta_text TEXT,
  cta_link TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- User Profiles
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  full_name TEXT,
  email TEXT,
  date_of_birth DATE,
  qualification TEXT,
  gender TEXT,
  preferred_force TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Saved Courses
CREATE TABLE saved_courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  course_slug TEXT REFERENCES courses(slug),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, course_slug)
);

-- Progress
CREATE TABLE user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  course_slug TEXT REFERENCES courses(slug),
  step TEXT CHECK (step IN ('aspirant','applicant','written_cleared','ssb_cleared','commissioned')),
  completed_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, course_slug, step)
);

-- Chat Sessions
CREATE TABLE chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) NULL,
  message_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Analytics Sessions
CREATE TABLE analytics_sessions (
  session_id TEXT PRIMARY KEY,
  entry_page TEXT,
  device TEXT CHECK (device IN ('mobile','tablet','desktop')),
  start_time TIMESTAMP DEFAULT NOW(),
  last_active TIMESTAMP DEFAULT NOW()
);
```

---

## 5. Key API Endpoints

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `POST /api/chat` | Optional | Stream AI consultant responses (5 free msg limit) |
| `POST /api/pro/show-interest` | No | Abhigyan Pro interest capture |
| `POST /api/analytics/session` | No | Create analytics session |
| `PATCH /api/analytics/session` | No | Update session duration (every 30s) |
| `POST /api/analytics/event` | No | Track page view / custom events |
| `POST /api/eligibility/check` | Yes | Return eligible/ineligible courses |
| `GET /api/courses` | No | List courses (supports `?filter=`) |
| `GET /api/courses/[slug]` | No | Single course detail |
| `GET/POST/DELETE /api/user/saved` | Yes | Saved courses |
| `GET/PATCH /api/user/progress` | Yes | Progress tracker |

---

## 6. Design Tokens (Match Reference Site)

### Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--bg-primary` | `#0d1117` | App background |
| `--bg-surface` | `#161b22` | Cards, panels |
| `--border` | `rgba(255,255,255,0.07)` | Dividers, card borders |
| `--text-fg` | `#e6edf3` | Primary text |
| `--text-muted` | `#8b949e` | Secondary text |
| `--text-dim` | `#6e7681` | Tertiary text |
| `--accent-army` | `#6abf67` | Indian Army |
| `--accent-navy` | `#5b9bd5` | Indian Navy |
| `--accent-airforce` | `#e6a430` | Indian Air Force |
| `--accent-coastguard` | `#22d3ee` | Coast Guard |
| `--accent-pro` | `#e6a430` | Abhigyan Pro upsell |

### Typography
- `font-heading`: Oswald
- `font-body`: Inter / system-ui
- `font-mono`: JetBrains Mono / monospace

### Component Specs
- **Course card:** `rounded-xl border p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg`, 3px left-border accent per force
- **Chat widget:** Fixed bottom-right, pulse animation on idle, gradient background `#161b22`
- **Buttons:** Gradient backgrounds, `rounded-xl`, `hover:opacity-90`, `transition-all duration-200`

---

## 7. Critical UI Change (Navbar)

**Replace** the existing top-right "Free Booking" button with:

```tsx
<Link href="/check">
  <Button variant="gradient" className="px-6 py-3 font-oswald text-[14px] font-semibold tracking-wide">
    Check Eligibility
  </Button>
</Link>
```

- Clicking opens `/check`
- Login-gated: if not authenticated, redirect to `/login?next=/check`
- Keep all other navbar links unchanged

---

## 8. Suggested Build Order

| Week | Stack Setup | Features |
|------|-------------|----------|
| 1 | Next.js + Tailwind + TypeScript + Vercel deploy | `/`, `/courses`, `/courses/[slug]`, navbar with "Check Eligibility" |
| 2 | Auth (Clerk/NextAuth) + PostgreSQL | `/login`, `/check` eligibility checker |
| 3 | AI provider + streaming | `/api/chat`, chat widget, 5-message limit, Pro upsell |
| 4 | TanStack Query + remaining pages | `/notifications`, `/compare`, `/progress`, `/saved` |
| 5 | PostHog + error boundary + SEO | Analytics, sitemap, meta tags, production testing |

---

## 9. Deliverables for Antigravity

1. Next.js repository on GitHub (App Router, TypeScript)
2. Deployed Vercel project (preview + production)
3. PostgreSQL database with seeded course data (7 courses)
4. Auth integrated with login-gated `/check`
5. AI chat widget with streaming + free limit
6. All routes from PRD implemented
7. PostHog analytics configured
8. Documentation of environment variables and local setup commands
