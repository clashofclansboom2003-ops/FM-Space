import assert from 'node:assert/strict';
import {test} from 'node:test';
import {manifestSchema} from '../src/features/players/import-schema.ts';
import {normalize} from '../src/features/players/search.ts';
import {demoPlayers,demoSnapshot} from '../src/server/fixtures.ts';

const fixture = () => ({
  snapshot:{...demoSnapshot('pc'),update:'test-1'},
  players:[structuredClone(demoPlayers.pc[0])],
  matches:[],
});
test('import accepts a complete manifest and documented minimum', () => {
  const file = fixture();
  file.players[0].attributes.Passing = 1;
  assert.equal(manifestSchema.parse(file).players[0].attributes.Passing,1);
});
test('rejects invalid provenance, IDs, values, positions and unknown fields', () => {
  const changes = [
    file => {file.snapshot.edition='console'},
    file => {file.snapshot.update='demo-1'},
    file => {file.snapshot.importedAt='2026-02-31'},
    file => {file.snapshot.permissions=''},
    file => {file.players[0].id='../bad'},
    file => {file.players[0].attributes.Passing=0},
    file => {file.players[0].attributes.Acceleration='15'},
    file => {file.players[0].attributes.Diving=18},
    file => {file.players[0].primary='GK'},
    file => {file.players[0].personalEmail='fixture@example.test'},
    file => {file.players[0].potential={min:1,max:20,value:21}},
    file => {file.players[0].potential={min:1,max:20,value:15}},
    file => {file.players.push(file.players[0])},
    file => {file.snapshot.mediaAllowed=false},
    file => {file.snapshot.personalityCoverage=[]},
    file => {file.snapshot.coverage=[]},
  ];
  for (const change of changes) {
    const file = fixture();
    change(file);
    assert.equal(manifestSchema.safeParse(file).success,false,change.toString());
  }
});
test('rejects absent and ambiguous cross-edition matches', () => {
  const file = fixture();
  const match = {id:'navarro-01',otherUpdate:'source-1',otherId:'touch-n',evidence:'Manually verified against the synthetic identity'};
  file.matches = [match];
  assert.equal(manifestSchema.safeParse(file).success,true);
  file.matches.push({...match,otherId:'touch-b'});
  assert.equal(manifestSchema.safeParse(file).success,false);
  file.matches = [{...match,id:'missing'}];
  assert.equal(manifestSchema.safeParse(file).success,false);
});
test('fixture editions have distinct scopes, IDs and licensed-field simulations', () => {
  assert.equal(demoSnapshot('pc').coverage.length,52);
  assert.equal(demoSnapshot('touch').coverage.length,47);
  assert.ok(!demoPlayers.touch.some(player => demoPlayers.pc.some(pc => pc.id === player.id)));
  assert.ok(!demoPlayers.touch.some(player => player.media || player.personality || player.personalityLabel));
  assert.equal(normalize('  INÉS D’Alba Silva-Neto '),'ines dalba silva neto');
});
