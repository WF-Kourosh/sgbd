// Every word of Part II. copy.mjs adds it to the rest as `copy.koeln`.
// Same languages as the birthday, plus Kölsch, which the foreman swears is German.

const J = 'JESUS';
const F = 'VORARBEITER';

export const koeln = {
  boot: {
    badge: '★ PART II · MIRACLE READY FOR PICKUP ★',
    each: 'HE IS RISEN · WITH DELAYS',
    partOne: '↺ Missed the birthday? Start with Part I',
    partOneOn: '✓ Starting with Part I. Tap for Part II.',
  },
  marquee: ['★ HE IS RISEN ★', 'WE APOLOGISE FOR THE DELAY'],
  // The first ticker runs until the sheet drops, so it can't give Köln away.
  teaser: '✦ RESURRECTION DELAYED ✦ SIGNAL FAILURE AT PONTIUS PILATE ✦ BITTE WARTEN ✦ PATIENTIA VIRTUS EST ✦ PREGO ATTENDERE ',
  ticker: '✦ RESURREXIT ✦ COLONIA ✦ ET KÜTT WIE ET KÜTT ✦ BUON VIAGGIO SILVIO ✦ WASSER ZU KÖLSCH ✦ SIGNAL FAILURE AT PONTIUS PILATE ',

  overdue: 'RESURRECTION IN',
  delays: ['3 DAYS', '3 BUSINESS DAYS', '3 GERMAN BUSINESS DAYS'],
  patience: 'Thank you for your patience. It is a virtue.',

  risen: 'RESURREXIT!',
  rise: [
    { who: J, text: 'Silvio! I’m back! Ow. My everything.', sub: 'I know, I said three days. I came by Deutsche Bahn.' },
    { who: J, text: 'No hard feelings about the stage.', sub: 'I forgave you. It’s kind of my whole thing.' },
    { who: J, text: 'And I promised you a present.', sub: 'I had to outsource some of it.', mood: 'gift' },
  ],

  before: [
    { who: F, text: 'So. Ihr Wunder ist fertig.', sub: 'Please mind the dust.' },
    { who: J, text: 'You kept it under a sheet this whole time?', sub: 'People did the same with me.' },
    { who: F, text: 'Ziehen Sie mal hier, Silvio.', sub: 'Pull the sheet. GENTLY. We have all seen your work.', choices: [{ id: 'pull', label: 'Pull (gently)' }] },
    { who: F, text: 'GENTLY, hab ich ge—', cut: true, speed: 26 },
  ],
  dom: 'KÖLNER DOM',
  domYears: 632,
  after: [
    { who: J, text: 'That’s Cologne Cathedral.', sub: 'I asked for a small box.', mood: 'worried' },
    { who: F, text: 'Bauzeit: 632 Jahre. 1248 bis 1880.', sub: 'And you complain about a few weeks?' },
    { who: J, text: 'There’s still a scaffold on it.', sub: 'Right there. On the tower.' },
    { who: F, text: 'Das Gerüst bleibt.', sub: 'When the Dom is finished, the world ends. Everyone here knows that.' },
    { who: J, text: 'Oh. Then leave it, leave it!', sub: 'That’s my department, and I have nothing prepared.', mood: 'panic' },
  ],

  kings: [
    { who: J, text: 'But you know what? I have family friends here.', sub: 'On MY birthday, three kings brought presents.' },
    { who: J, text: 'Guess where they live now, Silvio.', sub: 'In the Dom. In a golden box. I’m not making this up.', crowns: true },
    { who: J, text: 'So that’s where birthday presents end up.', sub: 'Gold, frankincense, myrrh. Speaking of which…' },
  ],

  reveal: 'COLONIA!',
  present: [
    { who: J, text: 'Ecce donum! Go on, open it.', sub: 'With your hands. No lungs this time.', mood: 'gift', choices: [{ id: 'open', label: 'Open the box' }] },
    { who: J, text: 'Your present is waiting in Köln.', sub: 'Buon compleanno, Silvio. Follow the Rhine north. Don’t walk on it, that’s my move.', open: true },
    { who: J, text: 'What is it? I can’t tell you.', sub: 'Seal of confession. I said you would have loved it. Now you will.' },
  ],

  choose: { who: J, text: 'Two weekends, two candles. Light the one that suits you.', sub: 'LIGHT it, Silvio. Do NOT blow.', mood: 'worried' },
  // Silvio picks one of these. `full` is what his message says.
  weekends: [
    {
      id: 'jan',
      from: '2027-01-30',
      to: '2027-01-31',
      label: '30–31 January',
      note: 'The quiet one',
      full: '30–31 January 2027',
      stamp: ['30.–31.', 'JANUAR'],
      cue: 'clink',
      banner: 'PROSIT!',
      reaction: [
        { who: J, text: 'January! Excellent. I’ve been practising.', sub: 'Water into wine is a party trick. Here I do water into Kölsch.' },
        { who: J, text: 'Warning: they refill it until you cover the glass.', sub: 'Put your coaster on top, or it goes on for forty days.' },
      ],
    },
    {
      id: 'feb',
      from: '2027-02-06',
      to: '2027-02-07',
      label: '6–7 February',
      note: 'The Karneval one',
      full: '6–7 February 2027',
      stamp: ['06.–07.', 'FEBRUAR'],
      cue: 'alaaf',
      banner: 'KÖLLE ALAAF!',
      reaction: [
        { who: J, text: 'Karneval weekend! Kölle Alaaf!', sub: 'Finally, a city where nobody asks about the robe.' },
        { who: J, text: 'Everyone’s in costume. I’ll blend right in.', sub: 'And Ash Wednesday comes right after. Very convenient.' },
      ],
    },
  ],
  // The way out, in small print: no candle, and a message that promises no other date.
  // Whatever its card says replaces the card below.
  neither: {
    id: 'mox',
    label: 'Neither works? Pray harder.',
    minor: true,
    stamp: ['MOX', 'SOON(ISH)'],
    cue: 'stall',
    banner: 'MOX…',
    reaction: [
      { who: J, text: 'Neither? Bold.', sub: 'I rose from the dead to make this work.', mood: 'worried' },
      { who: J, text: 'Fine. I do miracles.', sub: 'Send word, and we’ll talk.' },
    ],
    prayer: '🕯️ Dear Jesus & friends, neither candle works for me (30–31 January or 6–7 February 2027). Is there another miracle? Amen. Silvio XXXIII',
    card: {
      title: 'WORK ORDER #XXXIII · FAST ERLEDIGT',
      eyebrow: '✦ OPUS PAENE PERFECTUM ✦',
      heading: 'Miracle pending.',
      switch: 'Try a candle after all',
      motto: 'Et kütt wie et kütt.',
      mottoNote: 'Kölsches Grundgesetz, Art. 2: it comes as it comes.',
      progress: 99,
    },
  },

  card: {
    title: 'WORK ORDER #XXXIII · ERLEDIGT',
    eyebrow: '✦ OPUS PERFECTUM ✦',
    heading: 'Miracle ready for pickup.',
    place: 'KÖLN',
    forWho: 'PER SILVIO',
    ask: 'One last thing: tell whoever sent you here.',
    send: '🙏 Send prayer by WhatsApp',
    copy: 'Copy prayer',
    copied: 'Copied. Paste it into any message.',
    copyFailed: 'Couldn’t copy. Press and hold the text above instead.',
    sending: 'Choose who gets it, then press send. Heaven can’t do that part.',
    switch: 'Light the other candle',
    motto: 'Et hätt noch immer jot jejange.',
    mottoNote: 'Kölsches Grundgesetz, Art. 3: it has always turned out fine.',
    progress: 100,
  },
  prayer: '🕯️ Dear Jesus & friends, I lit the candle for {weekend}. See you in Köln! Amen. Silvio XXXIII',

  partTwo: '▶ 3 days later…',
  partOne: 'Part I',
  announcements: {
    risen: 'The rubble flies off and Jesus is alive again.',
    dom: 'The scaffolding falls and Cologne Cathedral is standing behind Jesus.',
    lit: 'You lit the candle for',
    unlit: 'No candle is lit, and the windows of the Dom go dark.',
  },
};
