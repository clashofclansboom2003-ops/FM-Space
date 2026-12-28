import { scales, type Field, type Player, type Role } from './catalog.ts';

export const scoringVersion = 'editorial-1.0';
export const minimumCoverage = 80;
type Model = { weights: Partial<Record<Field, number>>; essential: Field[] };
export const models: Record<Role, Model> = {
  GK: { weights: { Reflexes: 3, Handling: 3, 'One on ones': 2, 'Aerial reach': 1, Positioning: 1 }, essential: ['Reflexes', 'Handling'] },
  CB: { weights: { Marking: 3, Tackling: 3, Positioning: 2, 'Jumping reach': 1, Composure: 1 }, essential: ['Marking', 'Tackling'] },
  FB: { weights: { Tackling: 3, Positioning: 2, Crossing: 2, Stamina: 2, Pace: 1 }, essential: ['Tackling', 'Positioning'] },
  DM: { weights: { Positioning: 3, Tackling: 2, Passing: 2, Decisions: 2, Strength: 1 }, essential: ['Positioning', 'Tackling'] },
  CM: { weights: { Passing: 3, Decisions: 2, 'First touch': 2, Vision: 2, Stamina: 1 }, essential: ['Passing', 'Decisions'] },
  AM: { weights: { Vision: 3, Passing: 2, 'First touch': 2, 'Off the ball': 2, Technique: 1 }, essential: ['Vision', 'First touch'] },
  W: { weights: { Dribbling: 3, Acceleration: 2, Crossing: 2, 'Off the ball': 2, Technique: 1 }, essential: ['Dribbling', 'Acceleration'] },
  ST: { weights: { Finishing: 3, 'Off the ball': 2, Composure: 2, 'First touch': 2, Acceleration: 1 }, essential: ['Finishing', 'Off the ball'] },
};

export function score(role: Role, attributes: Player['attributes']) {
  const model = models[role];
  const factors = (Object.entries(model.weights) as [Field, number][])
    .filter(([, weight]) => weight > 0)
    .map(([label, weight]) => {
      const { min, max, group } = scales.get(label)!;
      const value = attributes[label];
      if (value !== undefined && (!Number.isInteger(value) || value < min || value > max)) {
        throw new RangeError('Invalid attribute value for ' + label);
      }
      return { label, group, weight, value, normalized: value === undefined ? undefined : (value - min) * 100 / (max - min) };
    })
    .sort((a, b) => b.weight - a.weight);
  const observed = factors.filter(factor => factor.normalized !== undefined);
  const coverage = 100 * observed.reduce((sum, factor) => sum + factor.weight, 0) /
    factors.reduce((sum, factor) => sum + factor.weight, 0);
  const missing = model.essential.filter(label => attributes[label] === undefined);
  const mean = (entries: typeof observed) => entries.length
    ? entries.reduce((sum, factor) => sum + factor.normalized! * factor.weight, 0) /
      entries.reduce((sum, factor) => sum + factor.weight, 0)
    : null;
  return {
    coverage, missing, factors,
    value: coverage >= minimumCoverage && missing.length === 0 ? mean(observed) : null,
    categories: [...new Set(factors.map(factor => factor.group))].map(group => ({
      group, value: mean(observed.filter(factor => factor.group === group)),
    })),
  };
}
