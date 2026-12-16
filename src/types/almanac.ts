import type { GrowthCurve } from '../utils/statScaling';

export type TowerCategory = 'ranged' | 'magic' | 'artillery' | 'barrack';

export type CardRarity = 'common' | 'rare' | 'epic' | 'legendary';

export type TierRank = 'S' | 'A' | 'B' | 'C';

export interface SkillStatDef {
  icon: string;
  label: string;
  /** Fixed text value (e.g. "3s", "20%", "Físico") when the stat does not scale with card level */
  fixedValue?: string;
  /** Optional fixed text per tower construction tier [Nv.1, Nv.2, Nv.3] */
  fixedValuesByTier?: [string, string, string];
  /** Base value at recordedAtCardLevel when independent of tower tier */
  baseValue?: number;
  /** Base values per tower construction tier [Nv.1, Nv.2, Nv.3] (used by Skill 1, and Skill 4 on Legendaries) */
  baseValuesByTier?: [number, number, number];
  curve?: GrowthCurve;
  /** Optional custom exponential multiplier per card level (e.g. 1.09 for +9%/lvl) */
  customRate?: number;
  /** Same as `customRate` but per tower construction tier [Nv.1, Nv.2, Nv.3] */
  customRatesByTier?: [number, number, number];
  /** Optional linear additive increment per card level (e.g. 0.2 for +0.2s per level) */
  linearStep?: number;
  /** Same as `linearStep` but per tower construction tier [Nv.1, Nv.2, Nv.3] */
  linearStepsByTier?: [number, number, number];
  /** Optional card level at which linear progression stops changing (e.g. 12 when cost caps at lvl 12) */
  capAtLevel?: number;
  decimals?: number;
  suffix?: string;
  /** Card levels where the stat uses `milestoneRate`/`milestoneStep` instead of its normal rate */
  milestoneLevels?: number[];
  /** Same as `milestoneLevels` but per tower construction tier [Nv.1, Nv.2, Nv.3] */
  milestoneLevelsByTier?: [number[], number[], number[]];
  /** Multiplier applied on milestone levels (e.g. 1.05) */
  milestoneRate?: number;
  /** Additive change applied on milestone levels (e.g. -5 gold) */
  milestoneStep?: number;
}

export interface TowerSkillDef {
  id: string;
  name: string;
  kind: 'skill' | 'passive';
  icon: string;
  cost?: number;
  /** True when the skill is active across Tower Levels 1, 2, 3 and scales with construction tier */
  scalesWithTowerTier?: boolean;
  unlockNote?: string;
  /** Optional text description (useful for passives that describe an effect) */
  description?: string;
  stats: SkillStatDef[];
}

/** Stats of a barrack unit; a tower may have a second unit type via `secondUnit` */
export interface TroopStats {
  health?: number;
  healthRate?: number;
  armor?: string;
  /** Armor % that scales with card level (use instead of `armor`) */
  armorPercent?: number;
  /** Per-card-level multiplier for `armorPercent` (e.g. 1.0204) */
  armorRate?: number;
  meleeSpeed?: number;
  meleeMinDmg?: number;
  meleeMaxDmg?: number;
  /** Per-card-level multiplier for melee damage when it is not +15% (e.g. 1.081) */
  meleeDmgRate?: number;
}

export interface TowerLevelStats extends TroopStats {
  level: 1 | 2 | 3;
  name: string;
  image: string;
  cost: number;
  // Barrack / troop stats
  unitCount?: number;
  /** Second unit type of the barrack (e.g. a bigger mummy) */
  secondUnit?: TroopStats;
  // Ranged / magic / artillery stats
  atkSpeed?: number;
  atkSpeedIcon?: 'ranged' | 'melee';
  minDmg?: number;
  maxDmg?: number;
  isAreaDamage?: boolean;
  damageType?: string;
  /** Movement speed of troops (barracks) */
  moveSpeed?: number;
  range?: number;
  /** Area-of-effect radius of the attack (e.g. 80) */
  areaEffect?: number;
}

export interface TowerEntry {
  id: string;
  baseName: string;
  rarity?: CardRarity;
  /** Card level at which the numbers in `levels` were recorded (defaults to 11 if omitted) */
  recordedAtCardLevel?: number;
  tier: TierRank;
  category: TowerCategory;
  levels: [TowerLevelStats, TowerLevelStats, TowerLevelStats];
  skills?: TowerSkillDef[];
}

export interface ScalableStatItem {
  icon: string;
  label: string;
  fixedValue?: string;
  recordedValue?: number;
  curve?: GrowthCurve;
  customRate?: number;
  recordedAtLevel?: number;
  suffix?: string;
}

export interface HeroEntry {
  id: string;
  name: string;
  title: string;
  image: string;
  role: string;
  tier: TierRank;
}
