# Kingdom Rush Battles — Almanaque Comunitario

Directorio interactivo en español para la comunidad de **Kingdom Rush Battles**, con ilustraciones originales dibujadas a mano e inspirado en el almanaque clásico de *Ironhide Game Studio*.

## Stack Técnico
- **[Astro](https://astro.build/)** — Generación estática ultrarrápida y arquitectura por componentes.
- **TypeScript (`strict`)** — Validación de datos para torres, niveles, héroes y estadísticas.
- **CSS Container Queries (`cqw`) + `aspect-ratio`** — Escalado proporcional exacto sobre las ilustraciones dibujadas a mano en cualquier monitor o tablet, con vista vertical adaptada para celulares.
- **Recursos WebP optimizados** — Todo el arte e iconografía organizados en `public/assets/`.

## Uso desde la terminal (Ghostty)

```zsh
# Levantar servidor de desarrollo con recarga instantánea
npm run dev

# Verificar tipos TypeScript y compilar para producción (genera carpeta dist/)
npm run build

# Previsualizar el sitio compilado
npm run preview
```

## Estructura del Proyecto

```text
KR_Battles/
├── public/
│   └── assets/
│       ├── heroes/         # Retratos de héroes en .webp
│       ├── icons/          # Iconos de estadísticas (128px retina .webp)
│       ├── towers/         # Miniaturas de torres (niveles 1, 2 y 3)
│       └── ui/             # Arte a mano (campamento, almanaque, brillos, logo)
├── src/
│   ├── components/
│   │   ├── AlmanacBook.astro   # Libro interactivo (Torres / Enemigos, filtros, paginación)
│   │   └── SectionShell.astro  # Plantilla estilo pergamino para secciones secundarias
│   ├── data/
│   │   ├── campNav.ts          # Coordenadas calibradas en % de la tienda de campaña
│   │   ├── heroes.ts           # Catálogo tipado de héroes
│   │   ├── statConfig.ts       # Diccionario centralizado de iconos y etiquetas
│   │   └── towers.ts           # Datos tipados de las 22 torres (66 niveles)
│   ├── layouts/
│   │   └── BaseLayout.astro    # Metadatos SEO, fuentes e idioma global
│   ├── pages/
│   │   ├── index.astro         # Tienda de campaña interactiva
│   │   ├── towers.astro        # Almanaque de Torres y Enemigos
│   │   ├── heroes.astro        # Cuartel de Héroes
│   │   ├── spells.astro        # Grimorio de Hechizos
│   │   ├── skins.astro         # Armería de Skins
│   │   └── emojis.astro        # Galería de Emojis
│   ├── styles/
│   │   └── global.css          # Variables CSS de paleta y tipografías
│   └── types/
│       └── almanac.ts          # Interfaces TypeScript del dominio
├── astro.config.mjs
├── package.json
└── tsconfig.json
```
