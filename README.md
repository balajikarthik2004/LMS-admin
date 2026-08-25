# TeqCertify — LMS Admin Console

An admin console for a learning-management platform: course catalogue and
publishing workflow, learner directory, instructor roster, analytics and
workspace settings.

Built with React 19, TypeScript, React Router and Tailwind CSS v4 on Vite.
All data is currently mock data under `src/data/` — there is no backend yet.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production bundle
npm run lint       # oxlint
```

## What is in here

| Route          | Page                                                                        |
| -------------- | --------------------------------------------------------------------------- |
| `/`            | Dashboard — KPIs, enrolment trends, alerts, top courses, activity, deadlines |
| `/courses`     | Catalogue with grid/table views, filters, detail drawer, creation flow       |
| `/students`    | Learner directory: sortable table, bulk selection, progress and risk signals |
| `/instructors` | Roster cards, content workload and coverage gaps                             |
| `/reports`     | Engagement, learning-outcome and revenue analytics plus scheduled exports    |
| `/settings`    | Organisation, branding, notifications, roles, integrations, billing          |
| `/help`        | Guides, keyboard shortcuts and support routes                                |

Press <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> anywhere to search courses,
learners, instructors and pages.

## Structure

```
src/
  components/
    charts/     Dependency-free SVG charts (area, bars, donut, gauge, heatmap)
    courses/    Course card and detail drawer
    dashboard/  Activity feed and alerts panel
    layout/     Sidebar, header, command palette, navigation config
    people/     Learner detail drawer
    ui/         Design-system primitives (button, card, table, badge, …)
  data/         Mock datasets and their types
  lib/          Formatting helpers and shared hooks
  pages/        One component per route
```

## Theming notes

The palette, type scale and spacing scale live in `tailwind.config.js` and are
bridged into Tailwind v4 through the `@config` directive in `src/index.css`.
Two consequences are worth knowing before adding classes:

- The type scale is named (`text-body-sm`, `font-headline-lg`, …). Those names
  are registered with `tailwind-merge` in `src/lib/utils.ts`; add any new step
  there too, or `cn()` will mistake it for a colour and drop it.
- The spacing scale is also named (`sm`, `md`, `lg`, `xl`, …), which means
  Tailwind resolves `max-w-xl` from *spacing* (24px), not from the container
  scale. Use an explicit length such as `max-w-[36rem]` for container widths.

`design/mockups/` holds the original static HTML mockups for reference. They
live outside the project root on purpose — Vite would otherwise serve
`courses.html` at `/courses` and shadow the React route.
