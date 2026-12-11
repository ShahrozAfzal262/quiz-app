import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

// All quiz progress (attempted MCQs, position per category, high scores) is also
// saved in this file, so nothing is lost between `npm run dev` runs.
const DATA_FILE = path.resolve(__dirname, 'quiz-data.json');

function quizDataFile() {
  return {
    name: 'quiz-data-file',
    configureServer(server) {
      server.middlewares.use('/api/quiz-data', (req, res) => {
        if (req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json');
          res.end(fs.existsSync(DATA_FILE) ? fs.readFileSync(DATA_FILE, 'utf8') : '{}');
          return;
        }
        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => { body += chunk; });
          req.on('end', () => {
            try {
              const data = JSON.parse(body);
              fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
              res.end('ok');
            } catch {
              res.statusCode = 400;
              res.end('bad data');
            }
          });
          return;
        }
        res.statusCode = 405;
        res.end();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), quizDataFile()],
  server: {
    // Always the same address, so the browser keeps its saved data too.
    port: 5180,
    strictPort: true,
  },
});
