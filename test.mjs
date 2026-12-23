// node test.mjs : YouTube link ayrıştırıcısının kontrolü
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('index.html', import.meta.url), 'utf8').match(/function ytId[\s\S]*?\n}/)[0];
const ytId = new Function(src + ';return ytId')();
const id = 'rFZHOHl-L8A';
for (const ok of [`https://www.youtube.com/watch?v=${id}`, `https://youtu.be/${id}?t=5`, `youtube.com/live/${id}?si=x`,
  `https://m.youtube.com/watch?list=PL1&v=${id}`, `https://music.youtube.com/watch?v=${id}`]) assert.equal(ytId(ok), id, ok);
for (const bad of ['', 'lofi', 'lofi hip hop', 'christmaslo', `https://evil.com/watch?v=${id}`, 'https://youtube.com/watch?v="><img', 'https://youtube.com/playlist?list=PL1'])
  assert.equal(ytId(bad), null, bad);
console.log('tamam');
