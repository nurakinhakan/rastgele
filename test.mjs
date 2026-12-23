// node test.mjs : süre biçimi ve radyoların ayakta olup olmadığı
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('index.html', import.meta.url), 'utf8');
const get = (re, name) => new Function(html.match(re)[0] + `;return ${name}`)();
const fmt = get(/const fmt=.*/, 'fmt');
assert.deepEqual([0, 59, 60, 3599, 3600, 5040, 90000].map(fmt), ['0 dk', '0 dk', '1 dk', '59 dk', '1 sa 0 dk', '1 sa 24 dk', '25 sa 0 dk']);
await Promise.all(Object.values(get(/const PV=[\s\S]*?\n};/, 'STATIONS')).map(async ([name, url, api]) => {
  const signal = AbortSignal.timeout(15000), headers = { Origin: 'https://nurakinhakan.github.io' };
  const s = await fetch(url, { signal, headers });
  assert(s.ok && s.headers.get('content-type').startsWith('audio/'), name);
  await s.body.cancel();
  const a = await fetch(api, { signal, headers });
  assert(a.headers.get('access-control-allow-origin'), name + ' CORS');
  console.log(name, '|', (await a.json()).now_playing.song.text);
}));
console.log('tamam');
