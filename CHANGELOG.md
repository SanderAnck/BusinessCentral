# Changelog

## [0.1.0] Fase 1: 2026-11-28

### Toegevoegd
- Astro 7-project met MDX-content collections en een frontmatter-schema dat de build laat falen bij ontbrekende velden.
- Look-and-feel in Business Central-stijl: donkere app-balk, Role Center met cues, List pages, Card page met FastTabs en action bar, licht en donker thema (volgt het systeem, met schakelaar).
- Mobile-first layout met vaste onderste navigatie (Home, Modules, Zoeken, Spiekbrief, Profiel), leesvoortgangsbalk, swipe tussen hoofdstukken en lettergrootte S/M/L.
- Eigen TextMate-grammar voor AL; highlighting voor AL, JSON, HTTP en PowerShell. Codeblokken met kopieerknop, regelnummers en tikbare annotatiemarkers.
- Componenten: FastTab, AnnotatedCode, ReadCode, Quiz, TryIt, Callout, Figure (volledig scherm en zoom), Termen.
- Visuals: architectuurdiagram, C/AL vs. AL, dependency-lagen, objectfamilie, environments, publiceerflow, symbols, nagebouwde VS Code-interface met hotspots, nagebouwde Customer Card naast de AL-code.
- PWA: manifest, iconen, service worker die bij de build alle bestanden in de precache zet (volledig offline).
- Voortgang in localStorage: voltooide hoofdstukken, streak, laatst gelezen, quizscores, bladwijzers, notities, "Voor achter de pc"; export/import als JSON, notities als Markdown.
- Lokale zoekfunctie over hoofdstukken en woordenlijst, Daily byte, eerste versie van de spiekbrief (printbaar) en de woordenlijst Functioneel ↔ Technisch.
- Content: module 0 (2 hoofdstukken), module 1 (5) en module 2 (8).
- GitHub Actions-workflow voor build en deploy naar GitHub Pages, content-check (`scripts/check-content.mjs`) en linkchecker (`scripts/check-links.mjs`).
- README, `CHAPTER_TEMPLATE.mdx`.
