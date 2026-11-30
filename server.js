// SpotReport server: serves the app and stores audio recordings. No dependencies, no keys.
const http = require("http"), fs = require("fs"), path = require("path");
const PORT = process.env.PORT || 3000;
const PUB = path.join(__dirname, "public");
const DATA = process.env.STORAGE_DIR || path.join(__dirname, "data");
const REC = path.join(DATA, "recordings");
fs.mkdirSync(REC, { recursive: true });
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon" };
const json = (res, code, o) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(o)); };

http.createServer((req, res) => {
  const u = new URL(req.url, "http://localhost");
  if (req.method === "POST" && u.pathname === "/api/audio") {
    const id = (u.searchParams.get("id") || "SR-" + Date.now()).replace(/[^\w-]/g, "").slice(0, 40);
    const file = id + ((req.headers["content-type"] || "").includes("mp4") ? ".m4a" : ".webm");
    const out = fs.createWriteStream(path.join(REC, file));
    let size = 0;
    req.on("data", c => { size += c.length; if (size > 50e6) { req.destroy(); out.destroy(); } });
    req.pipe(out);
    out.on("finish", () => json(res, 200, { ok: true, file, bytes: size,
      storage: process.env.CLOUD_BUCKET ? "cloud" : "server disk (cloud bucket not set)" }));
    out.on("error", () => json(res, 500, { ok: false }));
    return;
  }
  const rel = decodeURIComponent(u.pathname === "/" ? "/index.html" : u.pathname);
  const p = path.normalize(path.join(PUB, rel));
  if (!p.startsWith(PUB)) { res.writeHead(403); return res.end(); }
  fs.readFile(p, (e, b) => {
    if (e) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(p)] || "application/octet-stream" });
    res.end(b);
  });
}).listen(PORT, () => console.log("SpotReport running on http://localhost:" + PORT));
