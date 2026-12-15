/**
 * * Introduction to HTTP Protocol and its role in web communication 
 * 
 * ? What is HTTP Server ?   
 *   An HTTP Server is software that listens for incoming requests over the hypertext transfer protocol (HTTP) or secure version (HTTPS) and sends back responses, such as web pages, images, or data. When you type a web address into your browser, an HTTP server is what receives that request and delivers the content to your screen. 
 *  
 * ? How It Works ? 
 *  - Listens for request: It runs on a computer (often a cloud or rack-mounted server) and waits for clients like web-browsers, mobile-apps or APIs to connect. 
 * - Read URLs and HTTP: It parses incoming HTTP requests (like GET  or POST), maps the requested URL to a file or backend handlers, check permissions or routing rules. 
 * - Sends a Response: It relies with an HTTP status code (such as 200 ok or 404 Not found) along with requested file, JSON payload or error pages. 
 *  
 * ? Understand with Client-Server Architecture Example 
 *   ________________________                                          ___________________________   Server Behind the scene 
 *  | Client (Web-browser/  |   Request Website by typing in browser   |      Server             |   operations perform:
 *  | mobile-apps atc.)     | -------------------------------------->  |(Which functionality     |  - First it's do authentication
 *  |_______________________|  Server Responses after processing       | is to manage & serve the|  - Second it's do authorization
 *                              requesting data.                       | data after processing   |  - Third it's do validation 
 *                                                                     | to requested data by    |  - Fourth it's do processing 
 *                                                                     | client                  |
 *                                                                     |_________________________|
 *                                                                        |         ▲
 *                                                              Request   |         |  Response to server with query data 
 *                                                             for query  |         |   which after processing response 
 *                                                              data      |         |   back to client. 
 *                                                                        ▼         |  
 *                                                                     ___________________
 *                                                                     | Database         |
 *                                                                     | Application data | 
 *                                                                     | data securely    |
 *                                                                     | stored in it.    | 
 *                                                                     |__________________| 
 * 
 * ? What is HTTP Protocol ? 
 *  HTTP (Hyper Text Transfer Protocol) is the foundational request-response protocol that let's web browsers, apps, and servers exchange the information across the World Wide web. 
 * 
 * ? Common Usage Examples: 
 *   - Hosting websites: Delivering static files (HTML,CSS,Javascript, images etc.) or working alongside an application server and database to server dynamic pages. 
 *   - Running APIs and microservices: Handling JSON or XML requests and responses between backend services and frontend apps. 
 *   - Local development and file sharing: Spinning up a quick local server to preview a site in progress or shares files across a local network. 
 *   - Reverse Proxying and load balancing: Sitting in front of backend apps to route traffic, handle TLS/HTTPS encryption, or cache popular responses.   
 */     

