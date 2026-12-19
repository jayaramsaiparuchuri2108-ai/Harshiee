import { asset } from './assets.js';

// Six moments on the memory timeline. `photo` is optional (set to null to hide).
// The year isn't shown — add it to `date` if you'd like.
export const timeline = {
  kicker: 'Our story, in six little chapters',
  title: 'The days that still make me smile',
  moments: [
    {
      chapter: 'Chapter 1',
      date: 'August 25',
      title: 'The red dress',
      note: 'The first time I saw you, in that red dress. I fell for you right there — trying very hard to act normal and not doing a brilliant job.',
      photo: asset('photos/memory-03.jpg'),
    },
    {
      chapter: 'Chapter 2',
      date: 'September 10',
      title: 'Red Chillies & biryani',
      note: 'Our first outing. Biryani, endless laughing, and you trying to feed me with your hands — the mission was a little chaotic, hahahah. Your smile made it perfect.',
      photo: asset('photos/memory-06.jpg'),
    },
    {
      chapter: 'Chapter 3',
      date: 'September 25',
      title: 'A chocolate and a yes',
      note: 'You accepted my love with a chocolate. Sweet in every possible sense, and a day I keep very close to my heart.',
      photo: asset('photos/memory-05.jpg'),
    },
    {
      chapter: 'Chapter 4',
      date: 'October 13',
      title: 'Our first movie',
      note: 'Aravinda Sametha, your black T-shirt, and that happy, nervous feeling of sitting next to you in the dark.',
      photo: asset('photos/memory-08.jpg'),
    },
    {
      chapter: 'Chapter 5',
      date: 'November 6',
      title: 'The great hero debate',
      note: 'Our first funny fight — about favourite heroes, of course. The panda reviewed the evidence and ruled that both of us deserved snacks.',
      photo: asset('photos/memory-12.jpeg'),
    },
    {
      chapter: 'Chapter 6',
      date: 'Classroom days',
      title: 'Secret notes & study hours',
      note: 'Quiet talks, passed letters and studying side by side. Some of my favourite memories are the simplest ones — because they were with you.',
      photo: asset('photos/memory-14.jpeg'),
    },
  ],
};
