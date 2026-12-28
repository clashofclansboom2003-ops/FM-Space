export const editions = ['pc', 'touch'] as const;
export type Edition = typeof editions[number];
export const editionName = { pc: 'PC', touch: 'Touch' };
export const roles = {
  GK: 'Goalkeeper', CB: 'Centre-back', FB: 'Full-back', DM: 'Defensive midfield',
  CM: 'Central midfield', AM: 'Attacking midfield', W: 'Wide attacker', ST: 'Striker',
} as const;
export type Role = keyof typeof roles;
export const catalogVersion = 'candidate-1.0';
export const groups = {
  Technical: ['Corners', 'Crossing', 'Dribbling', 'Finishing', 'First touch', 'Free kick taking', 'Heading', 'Long shots', 'Long throws', 'Marking', 'Passing', 'Penalty taking', 'Tackling', 'Technique'],
  Mental: ['Aggression', 'Anticipation', 'Bravery', 'Composure', 'Concentration', 'Decisions', 'Determination', 'Flair', 'Leadership', 'Off the ball', 'Positioning', 'Teamwork', 'Vision', 'Work rate'],
  Physical: ['Acceleration', 'Agility', 'Balance', 'Jumping reach', 'Natural fitness', 'Pace', 'Stamina', 'Strength'],
  Goalkeeping: ['Aerial reach', 'Command of area', 'Communication', 'Eccentricity', 'Handling', 'Kicking', 'One on ones', 'Punching tendency', 'Reflexes', 'Rushing out tendency', 'Throwing'],
  'Hidden attributes': ['Consistency', 'Dirtiness', 'Important matches', 'Injury proneness', 'Versatility'],
} as const;
export type Group = keyof typeof groups;
export type Field = (typeof groups)[Group][number];
export const fields = Object.entries(groups).flatMap(([group, labels]) =>
  labels.map(label => ({ label, group: group as Group, min: 1, max: 20 }))
);
export const scales = new Map(fields.map(field => [field.label, field]));
export const personalityFields = ['Adaptability', 'Ambition', 'Loyalty', 'Pressure', 'Professionalism', 'Sportsmanship', 'Temperament'] as const;

export type Player = {
  id: string;
  name: string;
  aliases: string[];
  club?: string;
  nationality?: string;
  positions: Role[];
  primary?: Role;
  attributes: Partial<Record<Field, number>>;
  personality?: Partial<Record<typeof personalityFields[number], number>>;
  personalityLabel?: string;
  media?: string;
  potential?: { value: number; min: number; max: number };
};
export type Snapshot = {
  edition: Edition;
  update: string;
  label: string;
  catalog: string;
  source: string;
  importedAt: string;
  permissions: string;
  coverage: Field[];
  personalityCoverage: (typeof personalityFields[number])[];
  personalityLabelAllowed: boolean;
  mediaAllowed: boolean;
  potentialAllowed: boolean;
};
