// server.js — Clarivate Assessment Prep Backend
// Run: node server.js
// API: GET /api/questions?section=aptitude&count=10

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;

// ── Helper: shuffle array ──────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── Load questions.json ────────────────────────────────────────────────────
function loadQuestions() {
  const filePath = path.join(__dirname, 'questions.json');
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    console.error('❌ Could not read questions.json:', e.message);
    return { aptitude: [], english: [] };
  }
}

// ── CORS headers ───────────────────────────────────────────────────────────
function setCORS(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

// ── Main server ────────────────────────────────────────────────────────────
const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  const pathname = parsed.pathname;
  const query = parsed.query;

  setCORS(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // ── Serve static files (index.html, etc.) ─────────────────────────────
  if (pathname === '/' || pathname === '/index.html') {
    const filePath = path.join(__dirname, 'index.html');
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('index.html not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return;
  }

  // ── GET /api/questions ─────────────────────────────────────────────────
  // Query params:
  //   section = aptitude | english | all  (default: all)
  //   count   = number of questions       (default: 10)
  //   shuffle = true | false              (default: true)
  if (pathname === '/api/questions') {
    const allQ = loadQuestions();
    const section = (query.section || 'all').toLowerCase();
    const count = parseInt(query.count) || 10;
    const doShuffle = query.shuffle !== 'false';

    let pool = [];

    if (section === 'aptitude') {
      pool = allQ.aptitude || [];
    } else if (section === 'english') {
      pool = allQ.english || [];
    } else {
      // 'all' → mix both
      pool = [...(allQ.aptitude || []), ...(allQ.english || [])];
    }

    if (doShuffle) pool = shuffle(pool);
    const selected = pool.slice(0, Math.min(count, pool.length));

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      total: selected.length,
      section,
      questions: selected
    }));
    return;
  }

  // ── GET /api/sections — list available sections ────────────────────────
  if (pathname === '/api/sections') {
    const allQ = loadQuestions();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      sections: [
        { id: 'aptitude', label: 'Aptitude / Cognitive', count: allQ.aptitude.length },
        { id: 'english', label: 'English Language', count: allQ.english.length },
        { id: 'all', label: 'Mixed (All)', count: allQ.aptitude.length + allQ.english.length }
      ]
    }));
    return;
  }

  // ── 404 ────────────────────────────────────────────────────────────────
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Route not found' }));
});

server.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`📋 API endpoints:`);
  console.log(`   GET http://localhost:${PORT}/api/questions?section=aptitude&count=10`);
  console.log(`   GET http://localhost:${PORT}/api/questions?section=english&count=10`);
  console.log(`   GET http://localhost:${PORT}/api/questions?section=all&count=20`);
  console.log(`   GET http://localhost:${PORT}/api/sections`);
});
