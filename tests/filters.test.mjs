import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cards,matches,readFilter} from '../src/features/players/demo-scouting.ts';
import {demoPlayers} from '../src/server/fixtures.ts';
import {searchHref} from '../src/features/players/search.ts';

test('demo scouting cards cover both rosters with valid ratings',()=>{
  for (const player of Object.values(demoPlayers).flat()){
    const card=cards[player.id];
    assert.ok(card.ca<=card.pa && card.ca>=1 && card.pa<=200);
    if(card.free) assert.equal(player.club,undefined);
  }
});
test('filters are allowlisted, use the intended cutoffs and survive pagination',()=>{
  assert.equal(readFilter('constructor'),undefined);
  assert.equal(readFilter(['free']),undefined);
  assert.equal(readFilter('free'),'free');
  assert.ok(matches({age:19,pa:165},'wonderkids'));
  assert.ok(!matches({age:20,pa:165},'wonderkids'));
  assert.ok(!matches({age:21},'u21'));
  assert.ok(matches({ca:130},'top'));
  assert.equal(searchHref('pc','a',2,'free'),'/?edition=pc&q=a&page=2&filter=free');
});
