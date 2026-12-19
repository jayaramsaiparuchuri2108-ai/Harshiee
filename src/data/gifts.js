// Gifts in the unboxing room. Add or remove entries freely — the room and
// the "x / n unwrapped" tracker adapt automatically.
// `color` / `ribbon` set the wrapping paper and ribbon colours.
export const gifts = [
  {
    id: 'sketch',
    title: 'Handmade Sketch',
    tag: 'Made by hand, line by line',
    emoji: '✏️',
    color: ['#f6b8c4', '#c9627c'],
    ribbon: '#f3d9a4',
    description:
      'A sketch of you, drawn by hand — every line slow and careful, because I wanted to get your smile exactly right. It took many evenings and a few erasers, and every minute was worth it.',
    note: 'Not perfect, but every stroke is full of love.',
  },
  {
    id: 'star',
    title: 'Named Star Frame',
    tag: 'A star that carries your name',
    emoji: '⭐',
    color: ['#3b2a63', '#1a1233'],
    ribbon: '#f6b8c4',
    description:
      'Somewhere up there, a star now carries your name, framed with the map of the sky. So whenever you look up at night, there is a little light shining just for you.',
    note: 'You were always my brightest star — now the sky agrees.',
  },
  // Two more gifts from the original plan — uncomment to bring them back:
  // {
  //   id: 'bangles',
  //   title: 'Customized Clay Bangles',
  //   tag: 'All the way from Charminar',
  //   emoji: '💫',
  //   color: ['#f3d9a4', '#b98a3e'],
  //   ribbon: '#c9627c',
  //   description: 'Clay bangles, customised for you from the lanes of Charminar — colours picked to match your smile.',
  //   note: 'Wear them and think of the old city, and of me.',
  // },
  // {
  //   id: 'amazon',
  //   title: 'Personalized Amazon Gift',
  //   tag: 'A little parcel with your name on it',
  //   emoji: '🎁',
  //   color: ['#9d7be0', '#5a3fa0'],
  //   ribbon: '#f3d9a4',
  //   description: 'A personalised surprise, ordered with your name on it and on its way to your door.',
  //   note: 'Track it like you track my heart — always on its way to you.',
  // },
];

export const giftRoom = {
  kicker: 'The unboxing room',
  title: 'A few little gifts, wrapped with love',
  allOpenedText: 'All unwrapped! Every one of them was chosen thinking of you. ♡',
};
