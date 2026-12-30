# Abhigyan Academy — Product Requirements Document (PRD)

**Project:** Abhigyan Academy — Defence Career Coaching Platform  
**Model Reference:** defence-career-navigator.vercel.app  
**Prepared for:** Antigravity (Development Team)  
**Status:** Ready for Build  
**Date:** 30 December 2026

---

## 1. Overview

Abhigyan Academy is a defence career coaching web platform that helps aspirants discover which defence courses they qualify for, compare options, track progress, and chat with an AI consultant.

The platform must visually and functionally match the reference site **defence-career-navigator.vercel.app** (dark theme, Next.js App Router, Tailwind CSS, Tabler Icons, Oswald headings, force-specific accent colors).

**Key change from reference:** Replace the top-right "free booking" button with a **"Check Eligibility"** button that opens the eligibility checker flow.

---

## 2. Target Courses

| Slug | Name | Force | Age | Min Qualification | Gender | Exam Type |
|------|------|-------|-----|-------------------|--------|-----------|
| `nda` | NDA | Army / Navy / Air Force | 16.5–19.5 | 12th Pass | All | Written + SSB |
| `cds` | CDS | Army / Navy / Air Force | 19–25 | Graduate | All | Written + SSB |
| `afcat` | AFCAT | Indian Air Force | 20–26 | Graduate / B.Tech | All | Written + AFSB |
| `ssb-gd` | SSB GD | Indian Army | 17.5–23 | 10th Pass | All | Agniveer GD |
| `ssb-bd` | SSB BD | Indian Army | 17.5–23 | 10th Pass | All | Agniveer BD |
| `agniveer` | Agniveer | Army / Navy / Air Force | 17.5–23 | 10th / 12th | All | Written + PFT |
| `merchant-navy` | Merchant Navy | Merchant Navy | 17–25 | 12th PCM / Diploma | All | IMU-CET / Sponsorship |

---

## 3. Route Map

| Route | Purpose | Auth |
|-------|---------|------|
| `/` | Home landing (hero, stats, trust, CTA) | No |
| `/courses` | Browse all courses with filters | No |
| `/courses?filter=<slug>` | Filtered course listing | No |
| `/courses/[slug]` | Course detail page | No |
| `/check` | **Eligibility Checker** (replaces free booking button) | Yes |
| `/login?next=/check` | Login page | No |
| `/notifications` | Batch & exam notification alerts | No |
| `/compare` | Compare 2–3 courses side by side | No |
| `/progress` | User progress tracker | Yes |
| `/saved` | Saved/bookmarked courses | Yes |
| `/resources` | Books, PYQs, study material, coaching | No |
| `/dashboard` | Student dashboard | Yes |
| `/api/chat` | AI consultant streaming endpoint | No (rate-limited) |
| `/api/pro/show-interest` | Upsell to Abhigyan Pro | No |

---

## 4. Core Features

### 4.1 Home Page (`/`)
- Hero section with gradient background (3-force gradient: Army Green → Navy Blue → Air Force Orange)
- Stats cards (e.g., "2x Notification cycles per year", "₹0 Cost to check eligibility")
- Journey steps: Aspirant → Applicant → Cadet → Officer
- Course cards grid (popular entries + women entries)
- CTA buttons: "Check your eligibility - it's free" and "Browse all entries"
- Footer with disclaimer (private platform, not affiliated with MoD)

### 4.2 Courses Page (`/courses`)
- Filter chips: All, NDA, CDS, AFCAT, SSB GD, SSB BD, Agniveer, Merchant Navy, Women's entries
- Course cards with:
  - Force-specific left-border accent (3px)
  - Age range badge
  - Min qualification badge
  - "View all entries" link at bottom
- Women's entries section with Venus icon and pink/purple accent

### 4.3 Eligibility Checker (`/check`) — **Primary CTA**
- Replaces the top-right free booking button in the navbar
- Button label: **"Check Eligibility"**
- Login-gated: if not logged in, redirects to `/login?next=/check`
- Input fields:
  - Date of Birth
  - Qualification (10th / 12th / Graduate / B.Tech / B.Sc Nursing / Diploma)
  - Gender (All / Men / Women)
  - Preferred Force (Army / Navy / Air Force / Coast Guard / Merchant Navy / All)
- Output:
  - ✅ Eligible courses list
  - ❌ Not eligible courses with reasons (age, qualification, gender mismatch)
- Saves result to user profile

### 4.4 AI Consultant Chatbot (`/api/chat` + widget)
- Floating widget, bottom-right corner
- Welcome: *"Hey, I'm your Abhigyan Academy Consultant 👋"*
- Subtitle: *"Ask me anything about NDA, CDS, AFCAT, SSB, Agniveer, Merchant Navy — eligibility, exams, batches."*
- Suggested chips: "Am I eligible for NDA?", "What is SSB GD?", "Which course after B.Tech?", "Merchant Navy salary?", "SSB BD vs SSB GD?"
- Streaming responses via `ReadableStream`
- Free limit: 5 messages per session
- After limit: upsell to Abhigyan Pro (unlimited chat, batch alerts, priority counselling)
- Non-logged-in users prompted to sign in before unlimited chat
- System prompt must state: Abhigyan Academy is a private coaching institute, not affiliated with Indian MoD

### 4.5 Notifications (`/notifications`)
- Cards for NDA, CDS, AFCAT, Agniveer rally, Merchant Navy IMU-CET
- "Set up alerts" CTA → collects email/WhatsApp

### 4.6 Compare (`/compare`)
- Side-by-side comparison of 2–3 courses (age, qualification, exam type, salary, duration)

### 4.7 Progress Tracker (`/progress`)
- Steps: Aspirant → Applicant → Cleared Written → Cleared SSB → Commissioned
- User checks off milestones per course

### 4.8 Saved (`/saved`)
- Bookmark courses for later

---

## 5. Design Requirements (Match Reference Site)

| Element | Specification |
|---------|---------------|
| **Framework** | Next.js 14+ App Router, React Server Components |
| **Styling** | Tailwind CSS |
| **Theme** | Dark mode (`#0d1117` background, `#161b22` surface) |
| **Typography** | Headings: Oswald; Body: Inter / system-ui; Mono accents: JetBrains Mono |
| **Icons** | Tabler Icons (`tabler-icon-*`) |
| **Border color** | `rgba(255,255,255,0.07)` |
| **Force accent colors** | Army `#6abf67`, Navy `#5b9bd5`, Air Force `#e6a430`, Coast Guard `#22d3ee` |
| **Course card** | `rounded-xl border p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg`, 3px left-border accent |
| **Chat widget** | Fixed bottom-right, pulse animation when idle |
| **Buttons** | Gradient backgrounds, rounded-xl, hover opacity |
| **Footer** | 4-column grid: Explore, Resources, Platform, Disclaimer |

### Navbar Requirement (Critical)
- **Replace** the existing top-right "Free Booking" button with **"Check Eligibility"**
- Clicking it opens `/check` (login-gated)
- Keep all other navbar links intact (Home, Courses, Resources, Platform, etc.)

---

## 6. API Endpoints

| Endpoint | Method | Body | Auth | Purpose |
|----------|--------|------|------|---------|
| `/api/chat` | POST | `{ messages }` | Optional | Stream AI consultant responses |
| `/api/pro/show-interest` | POST | `{}` | No | Abhigyan Pro interest |
| `/api/analytics/session` | POST/PATCH | `{}` | No | Session tracking |
| `/api/analytics/event` | POST | `{}` | No | Page view / custom events |
| `/api/eligibility/check` | POST | `{ dob, qualification, gender, force }` | Yes | Return eligible/ineligible courses |
| `/api/courses` | GET | `?filter=` | No | List courses |
| `/api/courses/[slug]` | GET | — | No | Single course detail |
| `/api/user/saved` | GET/POST/DELETE | `{ courseSlug }` | Yes | Saved courses |
| `/api/user/progress` | GET/PATCH | `{ courseSlug, step }` | Yes | Progress tracker |

---

## 7. Database Schema (PostgreSQL)

- `courses(slug, name, full_name, force, source, exam_type, age_min, age_max, min_qualification, gender, salary, exam_body, service_duration, description, badge_color, features, cta_text, cta_link, is_active)`
- `profiles(id, full_name, email, date_of_birth, qualification, gender, preferred_force)`
- `saved_courses(user_id, course_slug)`
- `user_progress(user_id, course_slug, step, completed_at)`
- `chat_sessions(id, user_id, message_count, created_at)`
- `analytics_sessions(session_id, entry_page, device, start_time, last_active)`

---

## 8. Analytics & Tracking

- PostHog (token: `phc_zmimVdk4DWsagBkUx2MLZWLtdGmWmgJfumArNmiMqAHu`, host: `https://us.i.posthog.com`)
- Custom session ID in `sessionStorage` (`dcn_session_id`)
- Session duration patched every 30s via `PATCH /api/analytics/session`
- Page view events via `POST /api/analytics/event`
- `navigator.sendBeacon` on `beforeunload` to flush duration
- Device detection: mobile (<768px), tablet (<1024px), desktop

---

## 9. Legal Disclaimer (Footer)

> "This website is a private educational/coaching platform and is **NOT associated, affiliated, or endorsed** by the Indian Army, Indian Air Force, Indian Navy, Coast Guard, or the Ministry of Defence, Government of India. All course and entry information is sourced from official government portals for informational purposes only. Always verify details from the respective official recruitment websites before applying."

---

## 10. Success Criteria

- [ ] Visual design matches defence-career-navigator.vercel.app (dark theme, fonts, icons, colors)
- [ ] Top-right button renamed to "Check Eligibility" and links to `/check`
- [ ] Eligibility checker returns correct matches based on DOB, qualification, gender, force
- [ ] AI consultant streams responses, enforces 5-message free limit
- [ ] All 7 courses pre-populated with correct data
- [ ] `/notifications`, `/compare`, `/progress`, `/saved` functional
- [ ] Deployed on Vercel with PostgreSQL
- [ ] Mobile-responsive (mobile/tablet/desktop breakpoints)

---

## 11. Suggested Build Phases

| Phase | Deliverable |
|-------|-------------|
| 1 | Next.js scaffold, Tailwind, dark theme, course data, `/courses` + `/courses/[slug]` |
| 2 | Auth, `/check` eligibility, `/login` |
| 3 | AI chat widget + `/api/chat`, 5-message limit, Pro upsell |
| 4 | `/notifications`, `/compare`, `/progress`, `/saved` |
| 5 | Analytics, error boundary, SEO, Vercel deploy |
| 6 | Beta testing & polish |
