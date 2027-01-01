import { syncGta6Source } from '../base44/shared/gta6Wiki.ts';

for (const key of ['armes', 'lieux', 'missions', 'succes', 'personnages'] as const) {
  const result = await syncGta6Source(key);
  const sample = result.entries[0];
  console.log(key, `${result.entries.length}/${result.titles}`, sample ? `${sample.name} | ${sample.desc.slice(0, 80)}` : '');
}
