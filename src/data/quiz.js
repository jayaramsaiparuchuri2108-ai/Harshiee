// Memory quiz gate. `answer` is the index of the correct option.
// Use `answer: null` to accept every option (a "no wrong answer" question).
// `hint` is shown gently when she picks something else.
export const quiz = {
  title: 'The Memory Vault',
  subtitle: 'Five little memories unlock the rest of your surprise. No pressure — every wrong guess gets a hint.',
  unlockedTitle: 'Vault unlocked ♡',
  unlockedText: 'You remembered everything that matters. Come in — the rest is all yours.',
  questions: [
    {
      question: 'What were you wearing when I first saw you on August 25?',
      options: ['Blue dress', 'Red dress', 'Black T-shirt', 'Yellow saree'],
      answer: 1,
      hint: 'Think of a colour that stopped my heart for a second… it was the colour of love itself.',
      reply: 'That red dress — I still remember trying (and failing) to act normal.',
    },
    {
      question: 'What made our September 10 Red Chillies outing so special?',
      options: ['Just snacks', 'A quick hello', 'Biryani & hand-feeding', 'Ice cream'],
      answer: 2,
      hint: 'There was biryani involved… and a slightly chaotic “mission” with your hands. Hahahah.',
      reply: 'Biryani and the cutest, messiest hand-feeding attempt ever.',
    },
    {
      question: 'Which film did we watch together on October 13 (black T-shirt day)?',
      options: ['Salaar', 'Rangasthalam', 'Pushpa', 'Aravinda Sametha'],
      answer: 3,
      hint: 'A Jr. NTR film, and our very first movie outing together.',
      reply: 'Aravinda Sametha — and you in that black T-shirt. Core memory.',
    },
    {
      question: 'Where did we share our secret talks and passed notes?',
      options: ['During study hours', 'On a train', 'At a restaurant', 'At the beach'],
      answer: 0,
      hint: 'Books open, teachers nearby, and two people definitely not studying…',
      reply: 'Study hours — the best “studying” I have ever done.',
    },
    {
      question: 'If we take a long weekend trip together, where should we go?',
      options: ['Goa', 'Kerala', 'Vizag', 'Manali'],
      // Set to 0–3 if one of these is "the" right answer; null accepts any choice.
      answer: null,
      hint: 'Any place is perfect, as long as it is with you.',
      replies: [
        'Goa it is — sunshine, sea air and absolutely no alarm clocks.',
        'Kerala — green views, quiet backwaters and all the time in the world.',
        'Vizag — long seaside walks and a sky full of sunsets.',
        'Manali — cozy mountain mornings. The panda is already packing.',
      ],
    },
  ],
};
