// Bilerek bozuk: Akson'da eski surume donmeyi gostermek icin.
throw new Error('Ayar dosyasi okunamadi');

const fs = require('fs');
const http = require('http');
const path = require('path');
const theme = require('./theme');

const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const FILE = path.join(DATA_DIR, 'ziyaret.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
let visits = 0;
try { visits = JSON.parse(fs.readFileSync(FILE, 'utf8')).visits; } catch { /* ilk açılış */ }

const page = () => `<!doctype html><html lang="tr"><meta charset="utf-8"><title>${theme.title}</title>
<style>body{margin:0;height:100vh;display:grid;place-items:center;background:${theme.bg};color:${theme.fg};font-family:system-ui,sans-serif;text-align:center}
b{font-size:7rem;display:block}code{opacity:.7;font-size:1.2rem}</style>
<main><h1>${theme.title}</h1><b>${visits}</b><p>kayıtlı ziyaret</p><code>${theme.label}</code></main></html>`;

http.createServer((req, res) => {
  if (req.url === '/') {
    visits += 1;
    fs.writeFileSync(FILE, JSON.stringify({ visits }));
    console.log(`INFO  GET / 200 ziyaret=${visits}`);
    res.setHeader('content-type', 'text/html; charset=utf-8');
    return res.end(page());
  }
  console.log(`ERROR GET ${req.url} 404 sayfa bulunamadi`);
  res.statusCode = 404;
  res.end('404');
}).listen(PORT, () => console.log(`INFO  ${theme.title} (${theme.label}) ${PORT} portunda hazir`));

process.on('SIGTERM', () => process.exit(0));
