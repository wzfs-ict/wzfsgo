import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const redirects = {
  '/revision_portal.html': '/archive/spring-2026/revision_portal.html',
  '/StudyGuide_G3.html': '/archive/spring-2026/StudyGuide_G3.html',
  '/StudyGuide_G4.html': '/archive/spring-2026/StudyGuide_G4.html',
  '/StudyGuide_G5.html': '/archive/spring-2026/StudyGuide_G5.html',
  '/StudyGuide_G6.html': '/archive/spring-2026/StudyGuide_G6.html',
  '/StudyGuide_G7.html': '/archive/spring-2026/StudyGuide_G7.html',
  '/StudyGuide_G8.html': '/archive/spring-2026/StudyGuide_G8.html',
};

for (const [source, destination] of Object.entries(redirects)) {
  app.get(source, (_req, res) => {
    res.redirect(302, destination);
  });
}

const blockedPaths = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/vercel.json',
  '/CLAUDE.md',
]);

const blockedPrefixes = ['/public/', '/public'];

app.use((req, res, next) => {
  const reqPath = req.path.toLowerCase();
  if (
    blockedPaths.has(req.path) ||
    blockedPrefixes.some((prefix) => reqPath === prefix || reqPath.startsWith('/public/'))
  ) {
    return res.status(404).send('Not found');
  }
  next();
});

app.use(express.static(__dirname, {
  dotfiles: 'ignore',
  etag: false,
  setHeaders(res, filePath) {
    if (/\.(html|js|css)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'no-store, must-revalidate');
    }
  },
}));

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
