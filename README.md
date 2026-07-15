# Medical Spanish for Healthcare Workers

An interactive Duolingo-style course for English speakers learning medical Spanish. Mobile-first, WCAG 2.1 AA accessible, powered by Juicy web-ui design tokens.

## Features

- **5 units**: Anatomy, Symptoms, Patient Intake, Medications, Emergencies
- **Exercise types**: Multiple choice, type-the-answer, match pairs, listening, interactive body diagram
- **Gamification**: XP, streaks, hearts, session summaries
- **Accessibility**: ARIA labels, keyboard navigation, high-contrast toggle, scalable text, TTS on every term
- **Content-driven**: All lessons live in `data/course.json` — edit without touching code
- **Progress**: Persisted in `localStorage`

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Editing content

Edit `data/course.json` to add units, lessons, or terms. Terms with a `bodyPart` field automatically generate body-diagram exercises.

```json
{
  "en": "head",
  "es": "la cabeza",
  "example_es": "Me duele la cabeza.",
  "bodyPart": "head"
}
```

Supported `bodyPart` values: `head`, `brain`, `neck`, `chest`, `heart`, `lung`, `stomach`, `liver`, `kidney`, `shoulder`, `arm`, `hand`, `back`, `leg`, `foot`.

## Build

```bash
npm run build
npm run preview
```
