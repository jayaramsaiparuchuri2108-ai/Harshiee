import { asset } from './assets.js';

// ── Personal voice note ───────────────────────────────────────────────
// Put the recording at:  public/assets/audio/birthday-wish.mp3
// (or change `file` below to match its name).
//
// Captions: `start` is the second the line begins. A line stays highlighted
// until the next line's start. Optional `lang: 'te'` switches a line to the
// Telugu-script font (only needed for lines written in Telugu letters).
//
// ⚠ The words are final, but the `start` times are ESTIMATES (about 2 words
// per second). After recording, play it once and adjust each start to the
// second that line actually begins.
export const voiceNote = {
  file: asset('audio/birthday-wish.mp3'),
  title: 'A little something in my own voice',
  subtitle: 'Voice note · for Harshiee',
  // When the file is missing, play a silent preview so the captions can still
  // be seen moving. Set to false to show only the "coming soon" message.
  previewWhenMissing: true,
  previewDuration: 217,
  captions: [
    // ── Part 1 ──
    { start: 0.0, text: "Hey Harshiee... Happy birthday." },
    { start: 3.1, text: "Konni rojulu matladakapoyina, dooramga unna..." },
    { start: 6.7, text: "lopala okati matram eppudu maaraledu." },
    { start: 10.3, text: "Ee website chesthunnappudu, prathi memory naaku malli live ga kanipinchindi." },
    { start: 16.2, text: "Aa August 25 ninnu red dress lo first chusinappudu nundi..." },
    { start: 22.2, text: "Red Chillies lo biryani thinna aa first outing," },
    { start: 26.4, text: "September 25 mana story start ayina roju," },
    { start: 30.1, text: "October 13 Aravinda Sametha kalisi chusinappudu," },
    { start: 33.4, text: "November 6 chinna chinna godavalu," },
    { start: 36.2, text: "study hours lo evariki teliyakunda cheskunna secret talks..." },
    { start: 41.2, text: "anni naa gundelo chala daggara ga unnai." },
    { start: 45.7, text: "Nuvvu naa life lo undali ani nenu eppudu devudini korukuntu untanu." },
    { start: 52.2, text: "Mana breakup ayinappudu nenu nijamga chala down ayyanu, chala low ki vellipoyanu..." },
    { start: 59.1, text: "still I wish you in my life." },
    { start: 63.6, text: "Nuvvu malli naa life loki vasthe nenu ninnu question chestanu emo ani nuvvu anukuntunnavemo..." },
    { start: 71.5, text: "kaani vinu, nenu eppatiki ninnu aa vishayam gurinchi alochinchela cheyanu." },
    { start: 77.4, text: "You are always my special person, naa most priority person —" },
    { start: 83.9, text: "and ninnu eppudu sad ga chudalenu." },
    { start: 87.9, text: "Naaku ela cheppalo teliyadu kaani, ninnu gurthucheskunnappudalla" },
    { start: 91.7, text: "naa gunde chala baruvuga anipistundi, fast ga kottukuntundi..." },
    { start: 96.7, text: "and I love you... sooooo much." },
    { start: 100.7, text: "Sketch and a named star... ivanni naa emotions ni neeku cheppadaniki chinna chinna ways anthe." },
    { start: 109.1, text: "Nuvvu ekkada unna, ela unna, eppudu bagundali ani heartfull ga korukuntunnanu." },
    { start: 115.5, text: "Take care of yourself, Harshiee... Happy birthday once again." },

    // ── Part 2 ──
    { start: 123.5, text: "Inkokati cheppali, Harshiee..." },
    { start: 126.1, text: "Sorry... inni rojulu neemeeda ee feelings alaane pettukunnanduku." },
    { start: 131.1, text: "Idi nenu plan chesindi kaadu. Move on avvalani chala try chesanu..." },
    { start: 137.6, text: "kaani prathisari try chesinappudalla, naa gunde inka deeper ga padipothundi." },
    { start: 143.5, text: "Neeku already evaro crush undochu, evarnaina ishtapaduthunnavemo kuda..." },
    { start: 148.5, text: "aa person nenu kaadani naaku telusu. It's okay." },
    { start: 153.5, text: "Nenu cheppalanukunnadi okkate — dooram nunchi ninnu silent ga admire chestune untanu." },
    { start: 160.5, text: "Nuvvu chese prathi panilo neeku full happiness, full joy ravalani manasara korukuntanu." },
    { start: 167.4, text: "Naa rojulni butterflies tho nimpinanduku thank you." },
    { start: 171.9, text: "Inka naaku ilanti feelings vastayani asalu anukoledu." },
    { start: 176.4, text: "Nee life lo endless success, beautiful moments undalani wish chestunna." },
    { start: 182.4, text: "Eppudaina “naa gurinchi evaru proud ga feel avvatledu” ani anipisthe..." },
    { start: 188.4, text: "okkasari gurthu chesuko — nee corner lo nenu eppudu untanu," },
    { start: 193.5, text: "silent ga cheer chestu, full heart tho support chestu." },
    { start: 199.0, text: "Nuvvu same feel avvakapoyina parledu." },
    { start: 202.6, text: "Ee feeling taggevaraku support chestune untanu... taggina tarvatha kuda." },
    { start: 208.1, text: "Nee valle... nijamga love lo padadam ante enti ani finally ardham ayyindi." },
  ],
};
