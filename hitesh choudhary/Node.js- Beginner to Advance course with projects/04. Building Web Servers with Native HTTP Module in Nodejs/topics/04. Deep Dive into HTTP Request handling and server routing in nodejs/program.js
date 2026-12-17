/**
 * * Deep Dive into HTTP Request handling and server routing in nodejs
 *
 * ? What is HTTP Methods
 *  When a client trying to send request to server which can be GET, POST, PUT/PATCH or DELETE when the request was fulfilled than server send the response with status-code which give information about request state.
 *
 * ? What is Request Headers ?
 * - HTTP headers contain text information stored in key-value pairs, and they are included in every HTTP request (and response, more that later). These headers communication core information (meta data), such as what browser the client is using and what data is being requested.
 *
 * - Think of them like the shipping label on a package: while the actual data (HTML, JSON, images) is inside the box, headers tell the sender and receiver how to handle, authentication, format, and cache that data.
 *
 * - Headers are case-insensitive and follow Name:Value format, separated by a colon.
 *
 *  1. Request Headers (Client --> Server)
 * Sent by the client to give the server context about who is asking, what format they want, and any credentials they have
 * ? Example of sending request headers from client to server
 * HTTP Method: GET /api/users HTTP/1.1
 *
 * Host: api.example.com
 * User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
 * Accept: application/json
 * Authorization: Bearer eyJhbGciOiJIUzI1Ni...
 *
 * Let understand headers one by one
 * - Host: Identifies the target domain name of the server
 * - User-Agent: Tells the server what browser, device or tool (e.g. chrome, postman) is making the request.
 * - Accept: Tells the server what the data format the client excepts back (such as application/json or text/html)
 * - Authorization: Carries credentials (like JWT token or API key) to prove the client has permission to access a protected route.
 *
 * 2. Response Headers (Server --> Client)
 *  Sent back by server to describe the returned data and instruct the browser on how to process, store, or secure it.
 *
 * ? Example of sending response headers from server to client
 *  Method: HTTP 1.1 OK
 *
 * HTTP/1.1 200 OK
 * Content-Type: application/json; charset=utf-8
 * Cache-Control: max-age=3600
 * Set-Cookie: sessionId=abc123; HttpOnly; Secure
 * Access-Control-Allow-Origin: https://myapp.com
 *
 * Let understand Response headers one by one
 * - Content-Type: Tells the client the exact data format of the data in the response body so it knows how to parse or render it.
 * - Cache Control: Instructs the browser on whether and for how long (max-age in seconds) it can save the response locally to speed-up future loads.
 * - Set-Cookie: Sends a cookie from the server to the browser to store (often used for managing login sessions).
 * - Access-Control-Allow-Origin: A CORS header that specifies which external frontend domains are permitted to read that server's response.
 *
 * 3. Representation/Payload Headers:
 *  Headers like Content-Type and Content-length can appear in both requests (like POST or PUT) and responses whenever a message includes a body. They describe the size and format of the actual payload being formatted.
 *
 * ? What is Request Body ?
 *
 *
 *
 *
 *
 *
 *   ___________                                                          ___________
 *  | Client   |  Request                                                | Server   |
 *  |browser   | ---------------------------------------------------->   |          |
 *  |__________| <----------------------------------------------------   |__________|
 *                                                          Response
 *
 *
 */
