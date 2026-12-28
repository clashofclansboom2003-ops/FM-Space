import { z } from 'zod';
import { catalogVersion, editions, fields, personalityFields, roles, type Role } from './catalog.ts';
import { normalize, slugPattern } from './search.ts';

const id = z.string().regex(slugPattern);
const label = z.string().trim().min(1).max(160);
const role = z.enum(Object.keys(roles) as [Role, ...Role[]]);
const field = z.enum(fields.map(item => item.label));
const attributes = z.partialRecord(field, z.number().int().min(1).max(20));
const personalityField = z.enum(personalityFields);
export const playerSchema = z.strictObject({
  id, name: label, aliases: z.array(label).max(20),
  club: label.optional(), nationality: label.optional(), positions: z.array(role).max(8),
  primary: role.optional(), attributes,
  personality: z.partialRecord(personalityField, z.number().int().min(1).max(20)).optional(),
  personalityLabel: label.optional(), media: z.string().trim().min(1).max(500).optional(),
  potential: z.strictObject({value:z.number().int(), min:z.number().int(), max:z.number().int()}).optional(),
}).superRefine((player, ctx) => {
  if (!normalize(player.name) || player.aliases.some(alias => !normalize(alias))) ctx.addIssue({code:'custom',message:'Name and aliases must be searchable'});
  if (new Set(player.positions).size !== player.positions.length || (player.primary && !player.positions.includes(player.primary))) {
    ctx.addIssue({code:'custom',message:'Positions must be unique and include the primary position'});
  }
  const p = player.potential;
  if (p && (p.min >= p.max || p.value < p.min || p.value > p.max)) ctx.addIssue({code:'custom',message:'Invalid potential scale or value'});
});
export const snapshotSchema = z.strictObject({
  edition:z.enum(editions), update:id.refine(update => !update.startsWith('demo-')),
  label, catalog:z.literal(catalogVersion), source:z.string().trim().min(10).max(500),
  importedAt:z.iso.date(), permissions:z.string().trim().min(20).max(1000),
  coverage:z.array(field).max(fields.length),
  personalityCoverage:z.array(personalityField).max(personalityFields.length),
  personalityLabelAllowed:z.boolean(), mediaAllowed:z.boolean(), potentialAllowed:z.boolean(),
});
export const manifestSchema = z.strictObject({
  snapshot:snapshotSchema,
  players:z.array(playerSchema).min(1),
  matches:z.array(z.strictObject({id, otherUpdate:id.refine(update => !update.startsWith('demo-')), otherId:id, evidence:z.string().trim().min(10).max(500)})).default([]),
}).superRefine(({snapshot, players, matches}, ctx) => {
  const ids = new Set(players.map(player => player.id));
  if (ids.size !== players.length) ctx.addIssue({code:'custom',message:'Duplicate source player ID'});
  if (new Set(snapshot.coverage).size !== snapshot.coverage.length || new Set(snapshot.personalityCoverage).size !== snapshot.personalityCoverage.length) {
    ctx.addIssue({code:'custom',message:'Duplicate coverage entry'});
  }
  for (const player of players) {
    const outsideCoverage = Object.keys(player.attributes).some(key => !snapshot.coverage.some(field => field === key));
    const outsidePersonality = Object.keys(player.personality ?? {}).some(key => !snapshot.personalityCoverage.some(field => field === key));
    if (outsideCoverage || outsidePersonality || (player.media && !snapshot.mediaAllowed) ||
        (player.personalityLabel && !snapshot.personalityLabelAllowed) || (player.potential && !snapshot.potentialAllowed)) {
      ctx.addIssue({code:'custom', message:'Field outside approved coverage for ' + player.id});
    }
  }
  if (matches.some(match => !ids.has(match.id)) ||
      new Set(matches.map(match => match.id)).size !== matches.length ||
      new Set(matches.map(match => match.otherUpdate + '/' + match.otherId)).size !== matches.length) {
    ctx.addIssue({code:'custom',message:'Mapping must reference a local ID and be unambiguous'});
  }
});
