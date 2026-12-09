/**
 * ? Build basic nginx server
 *  nginx is open-source HTTP web-server, reverse proxy, load balancer, content cache and TCP/UDP/mail proxy sever known for high concurrency and low memory use.
 */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const port = 3001;

// We create server with createServer() method
const server = http.createServer((req, res) => {
  const filePath = path.join(
    __dirname,
    req.url === "/" ? "./files/index.html" : req.url,
  );
  const fileExtensionName = String(path.extname(filePath)).toLowerCase();
  const mimeType = {
    ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".png": "image/png",
  };

  const contentType = mimeType[fileExtensionName] || "application/octet-stream";

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === "ENOENT") {
        res.writeHead(404, {
          "Content-Type": "text/html",
        });

       return res.end("File Not Found");
      }
      res.writeHead(500, {'Content-Type': 'text/plain'}); 
      res.end('Internal Server Error'); 
    } else {
      res.writeHead(200, {
        "Content-Type": contentType,
      });
      res.end(content, "utf-8");
    }
  });
});

server.listen(port, () =>
  console.log(`Server is up and listening on http://localhost:${port}`),
);
