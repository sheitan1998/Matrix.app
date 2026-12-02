import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {ALL_LISTED_QUESTS,QUEST_LISTING,findListedQuest,searchListedQuests,slugify} from '../src/components/tuto-gaming/dofusQuestListing.js';

test('quest listing has 4 sections and unique slugs even for homonyms',()=>{
  assert.equal(QUEST_LISTING.length,4);
  const slugs=ALL_LISTED_QUESTS.map(q=>q.slug);
  assert.equal(new Set(slugs).size,slugs.length);
  const openSource=ALL_LISTED_QUESTS.filter(q=>q.title==='Open Source');
  assert.equal(openSource.length,2);
  assert.notEqual(openSource[0].slug,openSource[1].slug);
  assert.equal(slugify("L'âme de glace"),'l-ame-de-glace');
  assert.equal(findListedQuest(slugs[0]).slug,slugs[0]);
});

test('quest listing search matches title, category and section',()=>{
  assert.ok(searchListedQuests('vert emeraude').some(s=>s.categories.some(c=>c.name==='Quêtes Mondiales')));
  assert.ok(searchListedQuests('sufokia').every(s=>s.categories.every(c=>c.name==='Sufokia')));
  assert.equal(searchListedQuests('zzzzqqq').length,0);
});

test('quest listing routes are registered',async()=>{
  const app=await readFile(new URL('../src/App.jsx',import.meta.url),'utf8');
  assert.match(app,/path="\/dofus\/quetes-par-succes" element=\{<DofusQuestListingPage/);
  assert.match(app,/path="\/dofus\/quetes-par-succes\/:slug"/);
});
