# Design — WOYM

> Written in two stages: structural decisions during planning (Pass 1), component patterns during building (Pass 2).

## Pass 1 — Structure and Direction

### Layout Pattern

Single-column centered layout with a max-width container (~720-800px). Top bar with app name ("WOYM") and minimal navigation (Dashboard, About). No sidebar — the app has few views and a linear flow.

The live conversation screen breaks from this pattern: full-screen dark, minimal chrome, centered elements. This is the most immersive view.

### Density and Tone

**Density:** Low. Each scheduled conversation has ~5 data points (topic, time, style, status, delivery mode). Generous whitespace, large type for topics and times. Cards as primary containers.

**Tone:** Dark editorial — serious, calm, warm. Not aggressive dark (no neon accents, no gaming vibes). The app should feel like "I scheduled an interesting future conversation for myself," not like filling out a workflow form. Favor warmth, simplicity, and good interaction design.

Consistent with Tony's portfolio baseline (Playfair Display + Inter, dark surfaces, intentional hierarchy).

### Primary Views (4 + 1)

1. **Dashboard** — Upcoming conversations list, empty state, "New Conversation" button
2. **Schedule Form** — Topic, time, style selector with preview text, delivery badge
3. **Conversation Detail** — Status display, scheduled info, edit/cancel actions
4. **Live Conversation** — Full-screen, breathing animation, connection status, end call
5. **About This Project** — Static/informational, reviewer-facing

### Design References

No external references provided. Design is derived from Tony's portfolio baseline:
- Dark editorial aesthetic
- Playfair Display for headings, Inter for body
- CSS custom property token system
- Clean negative space, intentional hierarchy

### Reference Interpretation

Portfolio baseline adapted for a personal scheduling tool:
- **Adopt:** Dark surfaces, Playfair + Inter typography, generous spacing, warm accent color, restrained palette
- **Adapt:** The live call screen should feel more ambient/immersive than a typical editorial layout — less structure, more atmosphere
- **Ignore:** Dense information patterns from dashboard-style projects — WOYM is low-density by nature

### Token System

```css
:root {
  /* Colors — Dark editorial */
  --color-bg-primary: #141414;
  --color-bg-surface: #1e1e1e;
  --color-bg-elevated: #282828;
  --color-bg-hover: #333333;

  --color-text-primary: #f0ede8;
  --color-text-secondary: #9a9590;
  --color-text-muted: #6b6560;

  --color-accent: /* warm amber/gold or teal — TBD during build */;
  --color-accent-hover: /* slightly lighter accent */;
  --color-accent-muted: /* low-opacity accent for backgrounds */;

  --color-border: #2a2a2a;
  --color-border-subtle: #222222;

  /* Status colors */
  --color-status-scheduled: #9a9590;
  --color-status-preparing: /* warm amber */;
  --color-status-ready: /* green-tinted */;
  --color-status-in-progress: /* accent */;
  --color-status-completed: #6b6560;
  --color-status-missed: /* muted red */;

  /* Typography */
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', system-ui, sans-serif;

  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 1.875rem;  /* 30px */
  --text-4xl: 2.25rem;   /* 36px */

  /* Spacing (4px base) */
  --space-1: 0.25rem;    /* 4px */
  --space-2: 0.5rem;     /* 8px */
  --space-3: 0.75rem;    /* 12px */
  --space-4: 1rem;       /* 16px */
  --space-6: 1.5rem;     /* 24px */
  --space-8: 2rem;       /* 32px */
  --space-12: 3rem;      /* 48px */
  --space-16: 4rem;      /* 64px */

  /* Radii */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;

  /* Shadows (dark-aware) */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.5);

  /* Motion */
  --duration-fast: 150ms;
  --duration-normal: 200ms;
  --duration-slow: 300ms;
  --easing-default: cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Responsive Approach

Mobile-friendly from the start. The single-column layout scales naturally. Key considerations:
- Dashboard cards stack vertically on mobile (already the default)
- Schedule form is naturally single-column
- **Live call screen is critical on mobile** — must feel good as a phone-like experience with large touch targets
- About page is content, scales naturally

---

## Pass 2 — Component Patterns

<!-- Populate as components are built and solidify during BUILD phase. -->

### Component Vocabulary

### Spacing and Rhythm

### Responsive Behavior

### State Patterns

<!-- Loading, empty, error states. -->

### Deviations from Pass 1

<!-- Any changes from the original direction, and why. -->
