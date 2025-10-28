# Appointment Scheduler - AI Development Guide

## Project Overview

React + TypeScript + Vite appointment scheduling application using **localStorage** for persistence. Built with Radix UI components, TailwindCSS, and FullCalendar for the calendar interface.

## Architecture

### State Management Pattern

- **Context API** via `AgendasProvider` in `src/contexts/agendas/`
- All state mutations go through context methods: `createAgenda`, `deleteAgenda`, `createAppointment`, `deleteAppointment`
- Access via `useAgendas()` hook from any component
- **Persistence**: Automatic sync to localStorage on every state change (see `src/lib/storage.ts`)

### Data Models (`src/types/index.ts`)

```typescript
Agenda: id, name, activeDays[], startTime, appointmentsPerDay, duration
Appointment: id, agendaId, clientName, date, startTime, endTime
TimeSlot: Generated dynamically from agenda + appointments
```

### Key Utilities (`src/lib/appointment-utils.ts`)

- `generateTimeSlots(agenda, startDate, endDate, bookedAppointments)` - Core scheduling logic
- Generates available time slots based on agenda config and existing appointments
- Returns `TimeSlot[]` with `isAvailable` flag

## Component Patterns

### Form Handling

- Use **react-hook-form** with **Zod schemas** (see `src/schemas/agenda.ts`)
- Forms use controlled components with local state for immediate validation
- Submit handlers call context methods to persist changes

### UI Components (`src/components/ui/`)

- **Radix UI primitives** wrapped with Tailwind styling
- Dialog pattern: `<Dialog open={state} onOpenChange={setState}>`
- Use `shadcn/ui` conventions (check existing components before creating new ones)

### Calendar Component (`appointment-calendar.tsx`)

- **FullCalendar** with plugins: `dayGridPlugin`, `interactionPlugin`, `timeGridPlugin`
- Flow: Date click → Show available time slots → Time slot click → Open appointment form modal
- CSS imports in `src/main.tsx` for FullCalendar styles

## Spanish Localization

All user-facing text is in **Spanish**:

- Day names: Use `daysOfWeek` constant from `src/consts/index.ts`
- Date formatting: `toLocaleDateString("es-ES", {...})`
- FullCalendar locale: `locale="es"` and `buttonText` overrides

## Development Commands

```bash
npm run dev      # Vite dev server
npm run build    # TypeScript check + production build
npm run lint     # ESLint
```

## Common Tasks

### Adding a New Agenda Feature

1. Update `Agenda` type in `src/types/index.ts`
2. Modify `agendaSchema` in `src/schemas/agenda.ts` for validation
3. Update `AgendaForm` component to capture new field
4. Update context if new operations needed

### Working with Appointments

- Always use `generateTimeSlots()` to check availability
- Date serialization: localStorage requires `new Date()` conversion on load
- Time format: Always use `HH:mm` 24-hour format

### Styling Conventions

- Use Tailwind utility classes
- Spacing: `space-y-4` for vertical stacks
- Grid layouts: `grid grid-cols-1 md:grid-cols-2 gap-4`
- Responsive: Mobile-first, use `sm:`, `md:` prefixes

## File Organization

- **Components**: Grouped by feature (agenda/, appointments/, ui/)
- **Pages**: Route-level components in `src/pages/`
- **Contexts**: State management grouped by domain
- **Lib**: Pure utility functions (no React dependencies)
- **Schemas**: Zod validation schemas separate from types

## Critical Integration Points

1. **Router**: Uses `react-router` v7 with `useParams()` for dynamic routes
2. **Forms**: `@hookform/resolvers` bridges react-hook-form ↔ Zod
3. **Storage**: All context mutations trigger localStorage sync automatically
4. **Calendar Events**: Map `appointments` to FullCalendar events format with `start`/`end` Date objects
