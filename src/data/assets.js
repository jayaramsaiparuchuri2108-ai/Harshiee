// Every file the app loads lives in /public/assets. Paths are URL-encoded where
// the original filename has spaces or brackets.
export const asset = (path) => `/assets/${path.split('/').map(encodeURIComponent).join('/')}`;

export const PORTRAIT = asset('photos/memory-01.jpg');
export const PANDA_PHOTO = asset('media/panda-realistic.jpg');
export const PANDA_HUG_PHOTO = asset('media/panda-hug.jpg');
export const BACKGROUND_MUSIC = asset('audio/Henry Moodie - pick up the phone (official video).mp3');
