/**
 * * Creating a basic HTTP Server with Core Node.js Modules
 */

const http = require("http");
/**
 * To build server in nodejs we require http module
 */

const server = http.createServer(function (request, response) {
  console.log("Incoming request is sending to server");
  /**
   * all the db operation and business logic is written here
   */
  response.writeHead(200);
  response.end("Thanks for requesting to my server");
});
/**
 * With the help of http.createServer() method we can create our server
 *  - This createServer() method takes call-back function `function() {}` with two objects request and response
 */

/**
 * To listen or start our server we have to use .listen() method
 */

server.listen(3001, function () {
  console.log(`HTTP server is up and running on port 3001`);
});

/**
 * ? What is this 3001 ?? 
 * This 3001 is port where our server listening the request and response back to client 
 *  Understand your server is physical machine in which different type of services are running like database, server, and other services and those services and running and listen on the unique specific port like our server listen on 3001 similarly database listen on 3001 and third service which is networking related DNS service which listen on port 53 and this machine have address (IP Address) 22.55.01.08  so client (user) have to communicate with any server it's communicate like this [22.55.01.08]:3001 on port 3001 for server service on web browser we do this only instead of ip-address we use localhost:3001 `hostname:port`
 * 
 */