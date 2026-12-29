// Fictional presentation data only. Never infer these fields for imported snapshots.
type DemoCard = { age:number; ca:number; pa:number; portrait?:number; free?:boolean };
export const cards:Record<string,DemoCard> = {
  'mensah-04': {age:19,ca:142,pa:178,portrait:0},
  'navarro-01': {age:20,ca:148,pa:181,portrait:1},
  'navarro-02': {age:22,ca:124,pa:154,portrait:2},
  'dalba-08': {age:19,ca:139,pa:172,portrait:3},
  'bok-05': {age:21,ca:128,pa:158,portrait:4,free:true},
  'renard-11': {age:24,ca:145,pa:160,portrait:5},
  'almeida-03': {age:23,ca:134,pa:157,portrait:6},
  'holm-09': {age:18,ca:126,pa:176,portrait:7},
  'nouri-06': {age:22,ca:120,pa:152,portrait:8,free:true},
  'touch-navarro': {age:20,ca:145,pa:178,portrait:1},
  'touch-okafor': {age:19,ca:122,pa:162},
  'touch-silva': {age:19,ca:131,pa:171},
};
export const filters = {wonderkids:'Wonderkids',u21:'U21',free:'Free Agents',top:'Top CA'};
export type Filter = keyof typeof filters;
export function readFilter(value:unknown):Filter|undefined {
  return typeof value==='string' && Object.hasOwn(filters,value) ? value as Filter : undefined;
}
export function matches(card:DemoCard,filter?:Filter) {
  switch(filter){
    case 'wonderkids': return card.age<=19 && card.pa>=165;
    case 'u21': return card.age<21;
    case 'free': return card.free;
    case 'top': return card.ca>=130;
    default: return true;
  }
}
export function portrait(index:number) {
  return {backgroundPosition:(index%3)*50+'% '+Math.floor(index/3)*50+'%'};
}
