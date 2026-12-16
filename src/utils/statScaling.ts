export type GrowthCurve = 'damage15' | 'vitality10';

export const CURVE_RATES: Record<GrowthCurve, number> = {
  damage15: 1.15,
  vitality10: 1.10285,
};

export const MAX_CARD_LEVEL = 15;

export function roundHalfUp(value: number): number {
  return Math.floor(value + 0.5);
}

/**
 * Exponential scaling across card levels 1..15 using either a standard curve
 * (`damage15` / `vitality10`) or an exact `customRate`.
 */
export function computeScaledStat(
  recordedValue: number,
  targetLevel: number,
  curve: GrowthCurve = 'damage15',
  recordedAtLevel = 1,
  customRate?: number
): { value: number; nextDelta: number | null } {
  const rate = customRate ?? CURVE_RATES[curve];
  const baseAtLvl1 =
    recordedAtLevel === 1
      ? recordedValue
      : recordedValue / Math.pow(rate, recordedAtLevel - 1);

  const currentVal = roundHalfUp(baseAtLvl1 * Math.pow(rate, targetLevel - 1));

  if (targetLevel >= MAX_CARD_LEVEL) {
    return { value: currentVal, nextDelta: null };
  }

  const nextVal = roundHalfUp(baseAtLvl1 * Math.pow(rate, targetLevel));
  return {
    value: currentVal,
    nextDelta: nextVal - currentVal,
  };
}

/**
 * Milestone scaling: on regular levels the value grows by `normalRate`; on the
 * listed milestone levels it instead grows by `milestoneRate` (multiplicative)
 * or `milestoneStep` (additive). Base value is always the Card Level 1 value.
 * Example: Masa crítica -> damage x1.15 normally but x1.05 on the level where
 * the probability gets its x1.15 boost.
 */
export function computeMilestoneStat(
  baseAtLvl1: number,
  targetLevel: number,
  normalRate: number,
  milestoneLevels: number[],
  milestoneRate = 1,
  milestoneStep?: number
): { value: number; nextDelta: number | null } {
  const valueAt = (lvl: number) => {
    let v = baseAtLvl1;
    for (let l = 2; l <= lvl; l++) {
      if (milestoneLevels.includes(l)) {
        v = milestoneStep !== undefined ? v + milestoneStep : v * milestoneRate;
      } else {
        v *= normalRate;
      }
    }
    return roundHalfUp(v);
  };

  const current = valueAt(targetLevel);
  if (targetLevel >= MAX_CARD_LEVEL) return { value: current, nextDelta: null };
  return { value: current, nextDelta: valueAt(targetLevel + 1) - current };
}

/**
 * Linear additive scaling (e.g. +0.04 tiles or -4 gold capped at level 12) across card levels 1..15.
 */
export function computeLinearStat(
  recordedValue: number,
  targetLevel: number,
  stepPerLevel: number,
  recordedAtLevel = 1,
  decimals = 1,
  capAtLevel?: number
): { valueText: string; nextDeltaText: string | null } {
  const factor = Math.pow(10, decimals);
  const effectiveRecorded =
    capAtLevel !== undefined ? Math.min(recordedAtLevel, capAtLevel) : recordedAtLevel;
  const effectiveTarget =
    capAtLevel !== undefined ? Math.min(targetLevel, capAtLevel) : targetLevel;

  const baseAtLvl1 = recordedValue - stepPerLevel * (effectiveRecorded - 1);
  const currentRaw =
    Math.round((baseAtLvl1 + stepPerLevel * (effectiveTarget - 1)) * factor) / factor;

  const formatNum = (n: number) =>
    Number.isInteger(n) && decimals === 0 ? String(n) : Number.isInteger(n) ? String(n) : n.toFixed(decimals);

  if (targetLevel >= MAX_CARD_LEVEL || (capAtLevel !== undefined && targetLevel >= capAtLevel)) {
    return { valueText: formatNum(currentRaw), nextDeltaText: null };
  }

  // Delta between the displayed (rounded) values, so fractional steps such as
  // +1/6 % per level show "+1" only on the level where the shown value changes.
  const nextRaw =
    Math.round((baseAtLvl1 + stepPerLevel * effectiveTarget) * factor) / factor;
  const delta = Math.round((nextRaw - currentRaw) * factor) / factor;
  return {
    valueText: formatNum(currentRaw),
    nextDeltaText: delta === 0 ? null : formatNum(delta),
  };
}
