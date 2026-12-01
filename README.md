# Bogotá ACM SIGGRAPH · React + Vite + Tailwind

Proyecto modularizado por dominios para que el equipo pueda trabajar en paralelo sin conflictos.

## Estructura de carpetas (`src/`)

```text
src/
├── components/
│   ├── layouts/                 # Estructura global de la aplicación
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── MainLayout.jsx
│   ├── shared/                  # Componentes reutilizables transversales (UI común)
│   │   ├── PageHero.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── TopicMarquee.jsx
│   │   └── EventModal.jsx
│   ├── home/                    # Módulos exclusivos de la página de inicio
│   │   ├── HeroParallax.jsx
│   │   ├── WordGlowSection.jsx
│   │   ├── CuriositySection.jsx
│   │   ├── FeaturedEventsSection.jsx
│   │   ├── RecentVoicesSection.jsx
│   │   ├── StudiosMarquee.jsx
│   │   ├── TimelineHScroll.jsx
│   │   ├── VideosSection.jsx
│   │   └── MissionBanner.jsx
│   ├── archive/                 # Módulos de Archivo 2017–2026
│   │   ├── ArchiveFilters.jsx
│   │   ├── EditionCard.jsx
│   │   └── StudiosExplorer.jsx
│   ├── team/                    # Módulos de Quiénes Somos y Equipo
│   │   ├── MissionPillarsSection.jsx
│   │   ├── TeamGridSection.jsx
│   │   └── AlumniSection.jsx
│   └── events/                  # Módulos de Eventos 2026 y CAF
│       ├── Agenda2026Section.jsx
│       ├── CafShowcaseSection.jsx
│       └── ProgramsSection.jsx
├── pages/                       # Vistas de enrutamiento (solo ensamblan secciones)
│   ├── HomePage.jsx
│   ├── EventsPage.jsx
│   ├── ArchivePage.jsx
│   └── TeamPage.jsx
├── context/
│   └── AppContext.jsx           # Estado global de idioma (ES/EN) y tema (claro/oscuro)
├── data/
│   └── siggraphData.js          # Base de datos centralizada
└── styles/
    └── index.css                # Tokens CSS y utilidades Tailwind
```

## Ejecución local

```bash
npm install
npm run dev
```
