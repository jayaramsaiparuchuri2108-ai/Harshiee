import { existsSync, readdirSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const audioDirectory = resolve(process.cwd(), 'public/audio');
const supportedAudio = new Set(['.mp3', '.m4a', '.ogg', '.wav', '.aac', '.flac']);

function findBirthdayWish() {
  if (!existsSync(audioDirectory)) return null;
  const files = readdirSync(audioDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && supportedAudio.has(extname(entry.name).toLowerCase()))
    .map((entry) => entry.name);
  const filename = files.find((name) => name.toLowerCase() === 'birthday-wish.mp3')
    || files.find((name) => /wish/i.test(name));
  return filename ? `/audio/${filename.split('/').map(encodeURIComponent).join('/')}` : null;
}

export default defineConfig({
  plugins: [react(), {
    name: 'find-birthday-voice-wish',
    config() {
      return { define: { __BIRTHDAY_WISH__: JSON.stringify(JSON.stringify(findBirthdayWish())) } };
    },
    configureServer(server) {
      server.watcher.add(audioDirectory);
      server.watcher.on('add', (file) => {
        if (file.startsWith(audioDirectory) && /wish/i.test(file)) server.restart();
      });
    },
  }],
});
