// Memory quiz gate. `answer` is the index of the correct option.
// Use `answer: null` to accept every option (a "no wrong answer" question);
// then `replies` gives a different answer for each option.
// `hint` is shown gently when she picks something else.
export const quiz = {
  title: 'The Memory Vault',
  subtitle: 'A few memories, and a few things straight from my heart. Every wrong guess gets a little hint. Take your time.',
  unlockedTitle: 'Vault unlocked ♡',
  unlockedText: 'You remembered the moments, and now you know a little more of what my heart has been holding. Come in. The rest is all yours.',
  questions: [
    {
      question: 'What were you wearing when I first saw you on August 25?',
      options: ['Blue dress', 'Red dress', 'Black T-shirt', 'Yellow saree'],
      answer: 1,
      hint: 'Think of the colour that made my heart forget how to beat normally… the colour of love itself.',
      reply: 'That red dress. I fell for you right there, and I never really got back up.',
    },
    {
      question: 'How did you say “yes” to me on September 25?',
      options: ['With a rose', 'With a chocolate', 'With a letter', 'With a phone call'],
      answer: 1,
      hint: 'It was something sweet. As sweet as the moment itself.',
      reply: 'A chocolate. The sweetest yes of my life, and the day our story began.',
    },
    {
      question: 'Which film did we watch together on October 13?',
      options: ['Salaar', 'Rangasthalam', 'Pushpa', 'Aravinda Sametha'],
      answer: 3,
      hint: 'A Jr. NTR film… and you were in that black T-shirt.',
      reply: 'Aravinda Sametha. I barely remember the film. I only remember you sitting next to me.',
    },
    {
      question: 'What is the one thing I can never bear to see?',
      options: ['A movie without you', 'You sad', 'Cold biryani', 'An empty chat'],
      answer: 1,
      hint: 'I said it in my voice note too… “ninnu eppudu sad ga chudalenu.”',
      reply: 'You sad. Whatever happens between us, I just want your smile to stay.',
    },
    {
      question: 'When you think of me now, what do you feel first?',
      options: ['A little smile', 'A warm feeling', 'Something I can’t explain', 'I miss those days'],
      answer: null,
      hint: 'There’s no wrong answer here. Only honest ones.',
      replies: [
        'If I can still bring you even a little smile, that is enough for me.',
        'That warmth is exactly what you gave me every single day.',
        'Some feelings don’t need words. I understand, because I feel the same way.',
        'Me too, Harshiee. More than you will ever know.',
      ],
    },
    {
      question: 'Even after everything, what do I still wish for you?',
      options: ['To always be happy', 'To never feel alone', 'To achieve every dream', 'All of these, every single day'],
      answer: 3,
      hint: 'When it comes to you, it was never just one wish…',
      reply: 'All of these, every single day. Wherever you are, I’ll always be in your corner.',
    },
    {
      question: 'If we take a long weekend trip together someday, where should we go?',
      options: ['Goa', 'Kerala', 'Vizag', 'Manali'],
      // Set to 0–3 if one of these is "the" right answer; null accepts any choice.
      answer: null,
      hint: 'Any place is perfect, as long as it is with you.',
      replies: [
        'Goa: sunshine, sea air and absolutely no alarm clocks.',
        'Kerala: green views, quiet backwaters and all the time in the world.',
        'Vizag: long seaside walks and a sky full of sunsets.',
        'Manali: cozy mountain mornings. The panda is already packing.',
      ],
    },
  ],
};
