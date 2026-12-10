# Al Posto Giusto — Next.js 15 Website Starter

Saubere Next.js 15 / React 19 App-Router Basisvorlage für **Al Posto Giusto** (Parque das Nações, Lisboa).

## Enthaltene Architektur
- **Framework:** Next.js 15 App Router, React 19, TypeScript
- **Styling & Animation:** Tailwind CSS v4 (`app/globals.css`), `motion/react` Scroll- und Tab-Primitives (`components/MotionPrimitives.tsx`)
- **Features:** Mehrsprachiges i18n-Setup (`PT`, `EN`, `ES`, `FR`, `DE`), interaktive Speisekarte mit Kategorietabs, Reservierungs-Modal inkl. Formularvalidierung, Event-/Gruppen-Bereich, Legal-Modals
- **Hinweis zum Starter-Status:** Alle Bild-Slots verwenden neutrale Platzhalter in `src/assets/placeholders/` und Starter-Daten aus der Architektur-Vorlage (`lib/essence-content.ts`), bis der neue Projekt-Chat die echten Daten und Fotos von **Al Posto Giusto** integriert (siehe `START_PROMPT.md`).

## Lokal starten
```bash
npm install
npm run dev
```

## Qualitäts-Checks
```bash
npx tsc --noEmit && npm run lint && npx tsx --test lib/essence-logic.test.ts && npm run build
```
