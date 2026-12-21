/**
 * * Building a Custom Server with Nodejs - Hands on Coding Session
 */

const http = require("node:http");

const server = http.createServer(function (req, res) {
  console.log(`Incoming Request is coming from the client at: ${Date.now()}`);
  // Accessing the requested headers from client
  console.log(req.headers);
  // Accessing method prop from request by the client:
  console.log(req.method);
  // Accessing url from request
  console.log(req.url); // It give url from requested by client  '/' means home page

//   res.writeHead(200);
  switch (req.url) {
    case "/":
     res.writeHead(200);
      return res.end("You are on home page");
    case "/about-section":
      res.writeHead(200);
      return res.end(
        "You can contact with me through email: aayush25vyas@gmail.com",
      );
    default:
      res.writeHead(404);
      res.end("The Page you are looking is not found");
  }

  //   res.end(`I can accept language in: ${req.headers["accept-language"]}`);
});

module.exports = server;
