const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const files = {
  "index.html": "text/html",
  "robots.txt": "text/plain; charset=utf-8",
  "sitemap.xml": "application/xml; charset=utf-8",
  "style.css": "text/css",
  "app.js": "text/javascript",
  "vendor/bootstrap-utilities.min.css": "text/css"
};
const images = {
  jpg: "jpeg", jpeg: "jpeg", png: "png", gif: "gif",
  webp: "webp", avif: "avif", svg: "svg+xml"
};

const server = http.createServer((req, res) => {
  let file;
  try {
    file = decodeURIComponent(req.url.split("?")[0].slice(1)) || "index.html";
  } catch {
    return res.writeHead(400).end();
  }
  let type = Object.hasOwn(files, file) && files[file];
  const match = /^images\/[^/\\:]+\.([a-z]+)$/i.exec(file);
  if (match && Object.hasOwn(images, match[1].toLowerCase())) {
    type = "image/" + images[match[1].toLowerCase()];
  }
  if (!type) return res.writeHead(404).end();
  fs.readFile(path.join(__dirname, file), (error, data) => {
    if (error) return res.writeHead(404).end();
    res.writeHead(200, { "Content-Type": type });
    res.end(data);
  });
});

server.listen(Number(process.env.PORT || 3001), "127.0.0.1", () => {
  console.log("http://127.0.0.1:" + server.address().port);
});
