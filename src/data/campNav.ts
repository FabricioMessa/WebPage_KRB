export interface CampHotspot {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  glowImage: string;
  // Exact percentages relative to the 2976x1996 hand-drawn camp illustration
  left: string;
  top: string;
  width: string;
  labelOffsetTop?: string;
}

export const CAMP_HOTSPOTS: CampHotspot[] = [
  {
    id: 'almanac',
    label: 'Almanaque',
    subtitle: 'Torres y Enemigos',
    href: '/towers',
    glowImage: '/assets/ui/glow-book.webp',
    left: '37.8%',
    top: '51.0%',
    width: '22.0%',
  },
  {
    id: 'heroes',
    label: 'Héroes',
    subtitle: 'Campeones jugables',
    href: '/heroes',
    glowImage: '/assets/ui/glow-bed.webp',
    left: '5.2%',
    top: '41.3%',
    width: '41.5%',
  },
  {
    id: 'spells',
    label: 'Hechizos',
    subtitle: 'Magia de batalla',
    href: '/spells',
    glowImage: '/assets/ui/glow-crystal.webp',
    left: '27.1%',
    top: '68.2%',
    width: '9.68%',
  },
  {
    id: 'emojis',
    label: 'Emojis',
    subtitle: 'Expresiones del juego',
    href: '/emojis',
    glowImage: '/assets/ui/glow-mirror.webp',
    left: '65.4%',
    top: '20.6%',
    width: '12.16%',
  },
  {
    id: 'skins',
    label: 'Skins',
    subtitle: 'Aspectos cosméticos',
    href: '/skins',
    glowImage: '/assets/ui/glow-armor.webp',
    left: '82.0%',
    top: '71.2%',
    width: '17.8%',
  },
];
