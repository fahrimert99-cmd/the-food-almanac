// node cek.js deneme 1 4.5 9 ...   |  node cek.js kare BAS SON ADIM KLASOR
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const tur = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
(async () => {
  const sv = http.createServer((q, r) => { const f = path.join(__dirname, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(__dirname) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': tur[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); p.on('pageerror', e => { console.log('HATA', e.message); process.exit(1); }); p.on('console', m => { if (m.type() === 'error' || /shader|WebGL.*error/i.test(m.text())) console.log(m.text().slice(0, 300)); });
  await p.goto(`http://127.0.0.1:${sv.address().port}/sahne.html`); await p.waitForFunction('window.hazir', null, { timeout: 90000 });
  const [mod, ...a] = process.argv.slice(2), t0 = Date.now(); let n = 0;
  if (mod === 'deneme') for (const t of a) { fs.writeFileSync(`d_${t}.jpg`, Buffer.from(await p.evaluate(i => kare(i), Math.round(t * 30)), 'base64')); n++; }
  else { const son = Math.min(+a[1], await p.evaluate('toplam')); for (let i = +a[0]; i < son; i += +a[2]) { const y = `${a[3]}/${String(i).padStart(5, '0')}.jpg`; if (fs.existsSync(y)) continue; fs.writeFileSync(y + '.t', Buffer.from(await p.evaluate(i => kare(i), i), 'base64')); fs.renameSync(y + '.t', y); n++; } }
  console.log(n, 'kare', ((Date.now() - t0) / 1000 / n).toFixed(2), 'sn/kare'); await b.close(); sv.close();
})();
