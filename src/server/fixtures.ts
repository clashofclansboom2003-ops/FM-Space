import { catalogVersion, fields, type Edition, type Player, type Snapshot } from '../features/players/catalog.ts';

const samples: Player[] = [
  { id:'navarro-01', name:'Inés Navarro', aliases:['I. Navarro'], club:'Campo Verde', nationality:'Spain', positions:['CM','ST'], primary:'CM', attributes:{ Passing:17, Decisions:16, 'First touch':16, Vision:15, Stamina:14, Finishing:13, 'Off the ball':16, Composure:15, Acceleration:14, Technique:16, Consistency:15 }, personality:{Professionalism:16}, personalityLabel:'Steady competitor', media:'Midfield organiser' },
  { id:'dalba-08', name:'Mateo D’Alba', aliases:['Mat D’Alba'], club:'Port Claremont', nationality:'Italy', positions:['ST'], primary:'ST', attributes:{Finishing:17, 'Off the ball':16, Composure:15, 'First touch':13, Acceleration:16, Pace:16} },
  { id:'renard-11', name:'Sacha Renard', aliases:[], club:'Mont Rive', nationality:'France', positions:['GK'], primary:'GK', attributes:{ Reflexes:18, Handling:16, 'One on ones':15, 'Aerial reach':14, Positioning:15, Kicking:12 } },
  { id:'navarro-02', name:'Inés Navarro', aliases:[], club:'Lago Norte', nationality:'Chile', positions:['CB'], primary:'CB', attributes:{ Marking:14, Positioning:12, Composure:10 } },
  { id:'bok-05', name:'Min-seo Bok', aliases:['Minseo Bok'], nationality:'South Korea', positions:['DM','CB'], attributes:{Positioning:13, Tackling:15, Passing:13, Decisions:14, Strength:15} },
  { id:'almeida-03', name:'Tomás de Almeida', aliases:[], club:'Serra Branca', nationality:'Portugal', positions:['FB'], primary:'FB', attributes:{ Tackling:14, Positioning:15, Crossing:15, Stamina:14, Pace:14 } },
  { id:'mensah-04', name:'Abena Mensah', aliases:[], club:'Ashwood Harbour', nationality:'Ghana', positions:['W'], primary:'W', attributes:{ Dribbling:16, Acceleration:17, Crossing:14, 'Off the ball':15, Technique:16 } },
  { id:'holm-09', name:'Edda Holm', aliases:[], club:'Klint Viken', nationality:'Sweden', positions:['AM'], primary:'AM', attributes:{ Vision:16, Passing:15, Technique:16, 'First touch':17, 'Off the ball':14 } },
  { id:'nouri-06', name:'Yara Nouri', aliases:[], nationality:'Morocco', positions:[], attributes:{} },
];
export const demoPlayers: Record<Edition, Player[]> = {
  pc: samples,
  touch: [
    { ...samples[0], id:'touch-navarro', attributes:{ Passing:17, Decisions:16, 'First touch':15, Vision:15 }, personality:undefined, personalityLabel:undefined, media:undefined },
    { id:'touch-okafor', name:'Nia Okafor', aliases:[], club:'River Union', nationality:'Nigeria', positions:['GK'], primary:'GK', attributes:{ Reflexes:17, 'One on ones':14, Positioning:14 } },
    { id:'touch-silva', name:'Lúcia Silva-Neto', aliases:['Lúcia Neto'], club:'Foz do Sol', nationality:'Brazil', positions:['AM','W'], attributes:{ Vision:14, Passing:15, Technique:15, 'First touch':16, 'Off the ball':13 } },
  ],
};
export const demoUpdate = 'demo-1';
export function demoSnapshot(edition: Edition): Snapshot {
  return {
    edition, update: demoUpdate, label:'Demo 1.0', catalog:catalogVersion, source:'Original synthetic fixtures',
    importedAt:'2026-12-28', permissions:'Fictional profiles created for public demonstration.',
    coverage:fields.filter(field => edition === 'pc' || field.group !== 'Hidden attributes').map(field => field.label),
    personalityCoverage:edition === 'pc' ? ['Professionalism'] : [],
    personalityLabelAllowed:edition === 'pc', mediaAllowed:edition === 'pc', potentialAllowed:false,
  };
}
