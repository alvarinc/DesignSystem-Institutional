# Institutional Digital Design System Portal

A local React 19 + TypeScript + Vite reference website for the Institutional Digital design system.

Open [Demo webapp](https://alvarinc.github.io/DesignSystem-Institutional/)

Developer portal experience

![Developer portal experience](docs/experience-01.png)

Finance experience

![Finance experience](docs/experience-02.png)

Gaming experience

![Gaming experience](docs/experience-03.png)

Instaram experience

![Instaram experience](docs/experience-04.png)

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## What's included

- Overview and design-system architecture
- Foundations: brand palette, semantic colors, typography, spacing and geometry
- Interactive Core UI playground: buttons, inputs, select, checkbox, switch, badges, tabs, data table and cards
- Interface patterns: application shell, page header, filter bar and empty state
- Developer portal reference experience: API overview, quickstarts, service health, request builder, response and activity
- Finance reference experience: portfolio metrics, performance chart, asset allocation and watchlist
- Gaming reference experience: player profile, leaderboard, progression, achievements and match history
- Usage and accessibility guidelines
- Light and dark themes
- Responsive sidebar and layouts

## Project structure

```text
src/
  main.tsx
  App.tsx
  styles.css
```

The initial release keeps the reference site intentionally self-contained so it can be launched immediately. Components are demonstrated in the playground and can be extracted into a package structure as the system matures.

## Notes

- All API, financial and gaming content is illustrative local demo data.
- No backend, account, API key or external service is required.
- Google Fonts are loaded remotely in `src/styles.css`. For an offline or production deployment, self-host Inter and IBM Plex Mono and replace the import.
- Replace illustrative market charts and activity data before using these screens as real product interfaces.
