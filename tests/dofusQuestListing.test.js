import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {BEGINNER_QUESTS} from '../src/components/tuto-gaming/dofusBeginnerQuests.js';
import {ALL_LISTED_QUESTS,QUEST_LISTING,findListedQuest,questListingPath,resolveQuestSlug,searchListedQuests,slugify} from '../src/components/tuto-gaming/dofusQuestListing.js';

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

test('each quest has a canonical /dofus/quetes slug and legacy/alias slugs resolve to it',()=>{
  const bySlug=s=>findListedQuest(s);
  for(const s of ['vert-emeraude','pourpre-profond','ocre-dambre','noir-debene','l-osmose'.replace('l-','l'),'chasse-au-tresor-archeologique-tablette-de-totankama','je-revais-dun-autre-monde-nebuleux'])assert.ok(bySlug(s),s);
  assert.equal(resolveQuestSlug('dofus-emeraude'),'vert-emeraude');
  assert.equal(resolveQuestSlug('chasse-au-tresor-archeologique'),'chasse-au-tresor-archeologique-tablette-de-totankama');
  for(const q of ALL_LISTED_QUESTS)assert.equal(resolveQuestSlug(q.legacySlug),q.slug);
});

test('quest listing routes are registered',async()=>{
  const app=await readFile(new URL('../src/App.jsx',import.meta.url),'utf8');
  assert.match(app,/path="\/dofus\/quetes" element=\{<DofusQuestListingPage/);
  assert.match(app,/path="\/dofus\/quetes\/:slug"/);
  assert.match(app,/path="\/dofus\/quete\/:slug"/);
  assert.match(app,/path="\/dofus\/quetes-par-succes" element=\{<Navigate to="\/dofus\/quetes"/);
  assert.match(app,/path="\/dofus\/quetes-par-succes\/:slug"/);
  const redirects=await readFile(new URL('../public/_redirects',import.meta.url),'utf8');
  assert.match(redirects,/\/dofus\/quete\/\*\s+\/dofus\/quetes\/:splat\s+301/);
});
test('beginner quest pages are complete and every internal quest link resolves',()=>{
  for(const [slug,d] of Object.entries(BEGINNER_QUESTS)){
    assert.ok(findListedQuest(slug),slug);
    const isSucc=d.bonta&&!['quest','apprenticeship'].includes(d.bonta.kind);
    for(const k of ['level','reward','plan','important'])assert.ok(d[k],slug+' '+k);
    if(!isSucc)assert.ok(d.launch,slug+' launch');
    assert.ok(d.steps.length>0&&(isSucc||d.prerequisites.length>0),slug);
    for(const m of JSON.stringify(d).matchAll(/\]\(\/dofus\/(?:quetes|succes)\/([a-z0-9\u00e0-\u00ff-]+)\)/g))assert.ok(findListedQuest(m[1]),slug+' -> '+m[1]);
  }
});
test('Otomai quests/successes: success routes, accented slug and 301 aliases',async()=>{
  assert.ok(findListedQuest('l-ile-des-naufragés'));
  assert.equal(resolveQuestSlug('l-ile-des-naufrages'),'l-ile-des-naufragés');
  assert.equal(resolveQuestSlug('licircle-des-naufrageacutes'),'l-ile-des-naufragés');
  assert.equal(resolveQuestSlug('scaeacuteroplane-agrave-tregraves-grande-vitesse'),'scaeroplane-a-tres-grande-vitesse');
  assert.equal(questListingPath('haute-voltige'),'/dofus/succes/haute-voltige');
  assert.equal(questListingPath('le-nouveau-monde'),'/dofus/quetes/le-nouveau-monde');
  const app=await readFile(new URL('../src/App.jsx',import.meta.url),'utf8');
  assert.match(app,/path="\/dofus\/succes\/:slug"/);
  const redirects=await readFile(new URL('../public/_redirects',import.meta.url),'utf8');
  for(const r of ['/dofus/quetes/la-grande-kradoc  /dofus/succes/la-grande-kradoc','/dofus/quetes/haute-voltige  /dofus/succes/haute-voltige','/dofus/quetes/licircle-des-naufrageacutes  /dofus/quetes/l-ile-des-naufragés','/dofus/quetes/scaeacuteroplane-agrave-tregraves-grande-vitesse  /dofus/quetes/scaeroplane-a-tres-grande-vitesse'])assert.ok(redirects.includes(r+'  301'),r);
});
