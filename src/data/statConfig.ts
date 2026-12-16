import type {
  CardRarity,
  ScalableStatItem,
  TowerCategory,
  TowerEntry,
  TowerLevelStats,
} from '../types/almanac';

export const CATEGORY_META: Record<TowerCategory, { label: string; icon: string }> = {
  ranged: {
    label: 'A distancia',
    icon: '/assets/icons/type-ranged.webp',
  },
  magic: {
    label: 'Magia',
    icon: '/assets/icons/type-magic.webp',
  },
  artillery: {
    label: 'Artillería',
    icon: '/assets/icons/type-artillery.webp',
  },
  barrack: {
    label: 'Cuartel',
    icon: '/assets/icons/type-barrack.webp',
  },
};

export const RARITY_LABELS: Record<CardRarity, string> = {
  common: 'Común',
  rare: 'Rara',
  epic: 'Épica',
  legendary: 'Legendaria',
};

export const TIER_ICONS: Record<string, string> = {
  S: '/assets/icons/tier-a.webp',
  A: '/assets/icons/tier-a.webp',
  B: '/assets/icons/tier-a.webp',
  C: '/assets/icons/tier-a.webp',
};

export function buildTowerStatsList(tower: TowerEntry, lvl: TowerLevelStats): ScalableStatItem[] {
  const cat = CATEGORY_META[tower.category];
  const recordedAtLevel = tower.recordedAtCardLevel ?? 11;

  const stats: ScalableStatItem[] = [
    {
      icon: TIER_ICONS[tower.tier] ?? '/assets/icons/tier-a.webp',
      label: 'Clasificación',
      fixedValue: `Tier ${tower.tier}`,
    },
    {
      icon: cat.icon,
      label: 'Tipo',
      fixedValue: cat.label,
    },
    {
      icon: '/assets/icons/cost.webp',
      label: 'Costo',
      fixedValue: String(lvl.cost),
    },
  ];

  // Barrack / troop attributes
  if (lvl.unitCount !== undefined) {
    stats.push({
      icon: '/assets/icons/unit-count.webp',
      label: 'Cantidad',
      fixedValue: String(lvl.unitCount),
    });
  }
  if (lvl.health !== undefined) {
    stats.push({
      icon: '/assets/icons/health.webp',
      label: 'Salud',
      recordedValue: lvl.health,
      curve: 'vitality10',
      customRate: lvl.healthRate,
      recordedAtLevel,
    });
  }
  if (lvl.armorPercent !== undefined) {
    stats.push({
      icon: '/assets/icons/armor.webp',
      label: 'Armadura',
      recordedValue: lvl.armorPercent,
      customRate: lvl.armorRate,
      recordedAtLevel,
      suffix: '%',
    });
  } else if (lvl.armor !== undefined) {
    stats.push({
      icon: '/assets/icons/armor.webp',
      label: 'Armadura',
      fixedValue: lvl.armor,
    });
  }
  if (lvl.meleeSpeed !== undefined) {
    stats.push({
      icon: '/assets/icons/melee-speed.webp',
      label: 'Vel. Tropas',
      fixedValue: `${lvl.meleeSpeed}s`,
    });
  }
  if (lvl.meleeMinDmg !== undefined && lvl.meleeMaxDmg !== undefined) {
    stats.push(
      {
        icon: '/assets/icons/melee-attack.webp',
        label: 'Daño mín. (Tropa)',
        recordedValue: lvl.meleeMinDmg,
        curve: 'damage15',
        recordedAtLevel,
      },
      {
        icon: '/assets/icons/melee-attack.webp',
        label: 'Daño máx. (Tropa)',
        recordedValue: lvl.meleeMaxDmg,
        curve: 'damage15',
        recordedAtLevel,
      }
    );
  }

  // Ranged / magic / artillery attributes
  if (lvl.atkSpeed !== undefined) {
    stats.push({
      icon:
        lvl.atkSpeedIcon === 'melee'
          ? '/assets/icons/melee-speed.webp'
          : '/assets/icons/attack-speed.webp',
      label: 'Vel. Ataque',
      fixedValue: `${lvl.atkSpeed}s`,
    });
  }
  if (lvl.minDmg !== undefined && lvl.maxDmg !== undefined) {
    const dmgIcon = lvl.isAreaDamage
      ? '/assets/icons/area-damage.webp'
      : '/assets/icons/attack.webp';
    stats.push(
      {
        icon: dmgIcon,
        label: 'Daño mínimo',
        recordedValue: lvl.minDmg,
        curve: 'damage15',
        recordedAtLevel,
      },
      {
        icon: dmgIcon,
        label: 'Daño máximo',
        recordedValue: lvl.maxDmg,
        curve: 'damage15',
        recordedAtLevel,
      }
    );
  }
  if (lvl.damageType !== undefined) {
    stats.push({
      icon: '/assets/icons/damage-type.webp',
      label: 'Tipo de daño',
      fixedValue: lvl.damageType,
    });
  }
  if (lvl.moveSpeed !== undefined) {
    stats.push({
      icon: '/assets/icons/speed.webp',
      label: 'Velocidad',
      fixedValue: String(lvl.moveSpeed),
    });
  }
  if (lvl.range !== undefined) {
    stats.push({
      icon: '/assets/icons/range.webp',
      label: 'Alcance',
      fixedValue: String(lvl.range),
    });
  }

  return stats;
}
