// Part II: he is risen, the present is in Köln, and Silvio picks the weekend.
// Like story.mjs, this only talks to a director, so tests can run it with a fake one.
// It waits for Silvio at the sheet, the box, the candles and the coaster.

// A line with choices waits for a tap. The rest move on by themselves.
const speak = (d, line) => d.say(line, line.choices && { choices: line.choices });

export async function risen(d, c) {
  const k = c.koeln;
  await overdue(d, k);
  await rise(d, k);
  await dom(d, k);
  await kings(d, k);
  await present(d, k);
  let pick;
  do {
    pick = await choose(d, k);
  } while (await d.deliver(pick) === 'switch');
}

// Picks up where the birthday ended: Jesus is under the stage and the three days keep growing.
export async function overdue(d, k) {
  d.dress('two');
  d.flag('buried');
  d.flag('dead');
  d.lives(0);
  d.scene('overdue');
  await d.wait(900);
  for (const delay of k.delays) {
    d.delay(delay);
    d.cue('stall');
    await d.wait(1700);
  }
}

export async function rise(d, k) {
  d.scene('tomb');
  await d.wait(900);
  d.flag('rumbling');
  d.cue('shake');
  await d.wait(1200);
  d.flag('rumbling', false);
  d.flag('dead', false);
  d.flag('buried', false);
  d.lives(3);
  d.sign(k.marquee);
  d.banner(k.risen);
  d.cue('victory');
  d.announce(k.announcements.risen);
  await d.wait(2200);
  for (const line of k.rise) await d.say(line);
}

export async function dom(d, k) {
  d.scene('dom');
  d.flag('crew');
  d.cue('steps');
  await d.wait(1500);
  for (const line of k.before) await speak(d, line);
  d.quiet();
  d.flag('unveiled');
  d.ticker(k.ticker);
  d.cue('crash');
  await d.wait(1300);
  d.banner(k.dom);
  d.cue('bells');
  d.score(k.domYears);
  d.announce(k.announcements.dom);
  await d.wait(2000);
  for (const line of k.after) await d.say(line);
  d.flag('crew', false);
}

export async function kings(d, k) {
  d.scene('kings');
  for (const line of k.kings) {
    if (line.crowns) {
      d.flag('crowned');
      d.cue('reveal');
    }
    await d.say(line);
  }
}

export async function present(d, k) {
  d.scene('present');
  for (const line of k.present) {
    if (line.open) {
      d.flag('gift-open');
      d.cue('victory');
      d.banner(k.reveal);
    }
    await speak(d, line);
  }
}

// Returns the weekend whose candle he lit, or `neither`.
export async function choose(d, k) {
  const options = [...k.weekends, k.neither];
  for (const { id } of options) d.flag(`lit-${id}`, false);
  d.flag('reacting', false);
  d.scene('choice');
  d.flag('racked');
  const choices = options.map(({ id, label, note, minor }) => ({ id, label, note, minor }));
  const id = await d.say(k.choose, { choices });
  const pick = options.find(option => option.id === id);
  const lit = pick !== k.neither;
  d.quiet();
  d.flag(`lit-${id}`);
  d.cue(lit ? 'match' : 'switch');
  d.announce(lit ? `${k.announcements.lit} ${pick.full}.` : k.announcements.unlit);
  await d.wait(1200);
  d.flag('reacting');
  d.cue(pick.cue);
  d.banner(pick.banner);
  for (const line of pick.reaction) await d.say(line);
  return pick;
}
