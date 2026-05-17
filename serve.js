const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = 4173;

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

http
  .createServer((request, response) => {
    const cleanPath = request.url.split("?")[0];
    const requestedFile = cleanPath === "/" ? "index.html" : decodeURIComponent(cleanPath.slice(1));
    const filePath = path.join(root, requestedFile);

    fs.readFile(filePath, (error, file) => {
      if (error) {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Not found");
        return;
      }

      response.writeHead(200, {
        "Content-Type": mimeTypes[path.extname(filePath)] || "text/plain; charset=utf-8",
      });
      response.end(file);
    });
  })
  .listen(port, () => {
    console.log(`Preview ready on http://127.0.0.1:${port}`);
  });
