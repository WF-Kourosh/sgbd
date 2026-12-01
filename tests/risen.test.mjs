import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { copy } from '../js/copy.mjs';
import { prayer, whatsapp } from '../js/prayer.mjs';
import { risen } from '../js/risen.mjs';

const k = copy.koeln;

// Lights the given candles in order, and asks for the other one until they run out.
function fakeDirector(...picks) {
  const log = [];
  const queue = [...picks];
  const record = name => (...args) => { log.push([name, ...args]); };
  return {
    log,
    said: () => log.filter(([name]) => name === 'say').map(([, line]) => line),
    delivered: () => log.filter(([name]) => name === 'deliver').map(([, weekend]) => weekend.id),
    at: (name, arg) => log.findIndex(([n, a]) => n === name && a === arg),
    scene: record('scene'), flag: record('flag'), cue: record('cue'), banner: record('banner'), dress: record('dress'), sign: record('sign'), ticker: record('ticker'),
    announce: record('announce'), score: record('score'), lives: record('lives'), quiet: record('quiet'), delay: record('delay'),
    async wait(ms) { log.push(['wait', ms]); },
    async say(line, options) {
      log.push(['say', line, options?.choices]);
      // Only the candles are a real choice; the sheet and the box have one button.
      return options?.choices?.length > 1 ? queue.shift() : options?.choices?.[0].id;
    },
    async deliver(weekend) { log.push(['deliver', weekend]); return queue.length ? 'switch' : undefined; },
  };
}

test('Part II runs from the delay to the coaster', async () => {
  const d = fakeDirector('jan');
  await risen(d, copy);
  const scenes = d.log.filter(([n]) => n === 'scene').map(([, s]) => s);
  assert.deepEqual(scenes, ['overdue', 'tomb', 'dom', 'kings', 'present', 'choice']);
  assert.equal(d.log.at(-1)[0], 'deliver');
});

test('the three days get longer before Jesus rises', async () => {
  const d = fakeDirector('jan');
  await risen(d, copy);
  const delays = d.log.filter(([n]) => n === 'delay').map(([, t]) => t);
  assert.deepEqual(delays, ['3 DAYS', '3 BUSINESS DAYS', '3 GERMAN BUSINESS DAYS']);
  assert.deepEqual(d.log.filter(([n]) => n === 'lives').map(([, n]) => n), [0, 3]);
  assert.ok(d.at('flag', 'dead') < d.at('banner', k.risen));
});

test('nobody talks about the cathedral before the sheet drops', async () => {
  const d = fakeDirector('jan');
  await risen(d, copy);
  const unveiled = d.at('flag', 'unveiled');
  const early = d.log.slice(0, unveiled).filter(([n]) => n === 'say').map(([, l]) => `${l.text} ${l.sub ?? ''}`).join(' ');
  assert.doesNotMatch(`${early} ${k.teaser}`, /dom\b|cathedral|köln|cologne|colonia|kölsch/i);
  assert.ok(d.at('ticker', k.ticker) > unveiled, 'the ticker keeps the secret too');
});

test('each candle delivers its own weekend, with its own reaction', async () => {
  for (const weekend of k.weekends) {
    const d = fakeDirector(weekend.id);
    await risen(d, copy);
    assert.deepEqual(d.delivered(), [weekend.id]);
    for (const line of weekend.reaction) assert.ok(d.said().includes(line));
    for (const other of k.weekends.filter(w => w !== weekend)) {
      for (const line of other.reaction) assert.ok(!d.said().includes(line));
    }
  }
});

test('he can try a candle after all', async () => {
  const d = fakeDirector('mox', 'feb');
  await risen(d, copy);
  assert.deepEqual(d.delivered(), ['mox', 'feb']);
  const last = d.log.findLastIndex(([n, s]) => n === 'scene' && s === 'choice');
  assert.ok(d.log.findLastIndex(([n, f, on]) => n === 'flag' && f === 'lit-mox' && on === false) < last);
});

test('Silvio can change his mind, and only the last candle stays lit', async () => {
  const d = fakeDirector('jan', 'feb');
  await risen(d, copy);
  assert.deepEqual(d.delivered(), ['jan', 'feb']);
  const last = d.log.findLastIndex(([n, s]) => n === 'scene' && s === 'choice');
  assert.ok(d.log.findLastIndex(([n, f, on]) => n === 'flag' && f === 'lit-jan' && on === false) < last);
  assert.ok(d.log.findLastIndex(([n, f, on]) => n === 'flag' && f === 'lit-feb' && on === undefined) > last);
});

test('if neither weekend works he can say so, without a candle', async () => {
  const d = fakeDirector('mox');
  await risen(d, copy);
  assert.deepEqual(d.delivered(), ['mox']);
  assert.ok(!d.log.some(([n, cue]) => n === 'cue' && cue === 'match'));
  assert.ok(d.log.some(([n, t]) => n === 'announce' && t === k.announcements.unlit));
  for (const line of k.neither.reaction) assert.ok(d.said().includes(line));
  const [, , choices] = d.log.find(([n, line]) => n === 'say' && line === k.choose);
  assert.deepEqual(choices.map(c => !!c.minor), [false, false, true], 'the way out is the small print');
});

test('the message for neither names both weekends and promises no other', () => {
  const text = prayer(k.neither, k.prayer);
  for (const { label } of k.weekends) assert.ok(text.includes(label), label);
  assert.doesNotMatch(text, /lit the candle|see you/i);
  assert.equal(new URL(whatsapp(text)).searchParams.get('text'), text);
});

test('the card for neither only replaces words the card has', () => {
  for (const key of Object.keys(k.neither.card)) assert.ok(key in k.card, key);
  assert.equal(k.card.progress, 100);
  assert.equal(k.neither.card.progress, 99);
});

test('both weekends run from a Saturday to a Sunday, and the labels match the dates', () => {
  assert.deepEqual(k.weekends.map(w => w.from), ['2027-01-30', '2027-02-06']);
  for (const { from, to, label, stamp, full } of k.weekends) {
    assert.equal(new Date(`${from}T12:00Z`).getUTCDay(), 6);
    assert.equal(new Date(`${to}T12:00Z`).getUTCDay(), 0);
    const [a, b] = [from, to].map(date => date.slice(-2));
    assert.ok(label.startsWith(`${Number(a)}–${Number(b)} `) && full.startsWith(label));
    assert.equal(stamp[0], `${a}.–${b}.`);
    assert.ok(full.startsWith(`${Number(a)}–${Number(b)} `) && full.endsWith('2027'));
  }
});

test('the prayer names the chosen weekend and survives the trip to WhatsApp', () => {
  for (const weekend of k.weekends) {
    const text = prayer(weekend, k.prayer);
    assert.ok(text.includes(weekend.full));
    assert.doesNotMatch(text, /[{}]/);
    const url = new URL(whatsapp(text));
    assert.equal(url.host, 'wa.me');
    assert.equal(url.pathname, '/', 'no phone number in the link');
    assert.equal(url.searchParams.get('text'), text);
  }
});

test('Silvio pulls the sheet and opens the box himself', async () => {
  const d = fakeDirector('jan');
  await risen(d, copy);
  const asked = d.log.findIndex(([n, , choices]) => n === 'say' && choices?.[0].id === 'pull');
  const opened = d.log.findIndex(([n, , choices]) => n === 'say' && choices?.[0].id === 'open');
  assert.ok(asked !== -1 && asked < d.at('flag', 'unveiled'));
  assert.ok(opened !== -1 && opened < d.at('flag', 'gift-open'));
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const id of ['pull', 'open', ...k.weekends.map(w => w.id)]) assert.ok(html.includes(`data-tap="${id}"`), id);
});

test('the sign says he is risen only once he is', async () => {
  const d = fakeDirector('jan');
  await risen(d, copy);
  assert.ok(d.at('sign', k.marquee) > d.log.findIndex(([n, f, on]) => n === 'flag' && f === 'dead' && on === false));
});

test('the dates in the page match koeln.mjs', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const [, noscript] = html.match(/<noscript>(.*?)<\/noscript>/s);
  for (const { id, stamp, label, full } of k.weekends) {
    assert.ok(noscript.includes(label) && noscript.includes(full.slice(-4)), label);
    const [, tags] = html.match(new RegExp(`data-weekend="${id}"(.*?)</text>\\s*</g>`, 's'));
    for (const text of stamp) assert.ok(`${tags}</text>`.includes(`>${text}</text>`), text);
  }
});

test('no email address is published with the site', () => {
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '*.html', '*.js', '*.mjs', '*.md', '*.css'], { encoding: 'utf8' }).trim().split('\n');
  for (const file of files) assert.doesNotMatch(readFileSync(file, 'utf8'), /[\w.+-]+@[\w-]+\.(com|de|it|net|org)\b/i, file);
});

test('every flag the screenplay raises is cleared on replay', async () => {
  const director = readFileSync(new URL('../js/director.mjs', import.meta.url), 'utf8');
  const flags = new Set();
  for (const id of ['jan', 'feb', 'mox']) {
    const d = fakeDirector(id);
    await risen(d, copy);
    for (const [n, flag] of d.log) if (n === 'flag') flags.add(flag);
  }
  for (const flag of flags) assert.ok(director.includes(`'${flag}'`), flag);
});
