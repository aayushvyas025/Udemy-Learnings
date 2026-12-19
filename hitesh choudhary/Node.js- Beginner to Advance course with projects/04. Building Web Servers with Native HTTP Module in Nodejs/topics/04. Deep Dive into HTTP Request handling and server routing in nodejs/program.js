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
 * - The body of a request is that part contains the user(client) sends information the request is transferring. The body of an HTTP request contains any information being submitted to the web server, such as username and password, or any other data entered into the form. 
 * 
 * - An HTTP Request body is the optional payload section of an HTTP request which sent by a client to a server. While the request line and headers contain meta data request, the body holds a actual content you want the server to process, save or update.  
 * 
 * Anatomy of an HTTP Request: 
 *  Client Request ---> POST: /api/users/:id  
 *  Hosting --->  http://www.example.com  
 * 
 *  Requested Headers: {
 *     Content-Type:'application/json',
 *    Content-Length:47,
 *    Authorization: Bearer ias122344jj11111
 *    }
 *    
 *  Requested Body: {
 *    "name": "Alex",
 *    "email": "alex@example.com"
 *    }
 *  
 *  body we needed to store user information in database
 *
 *
 *   ___________                                                          ___________
 *  | Client   |  Request                                                | Server   |
 *  |browser   | ---------------------------------------------------->   |          |
 *  |__________| <----------------------------------------------------   |__________|
 *                                                          Response
 * 
 *  Requested Headers: {
 *   "name": "Alex",
 *    "email": "alex@example.com"
 *   }
 * 
 *  Request Body: {
 *      "name": "Alex",
 *    "email": "alex@example.com" 
 *     "password":'********'
 *  }
 *
 * ? Common HTTP Methods and Body Usage: 
 *  Method  |   Carries a Body ?  | Typical Use Case       
 * _________|_____________________|_________________________________________________________________
 *  POST    | Yes                 | Creating a new resources (e.g. user registration, submitting a form) 
 * _________|_____________________|_____________________________________________________________________ 
 *  PUT     | Yes                 | Replacing an entire existing resources with new data               
 * _________|_____________________|_____________________________________________________________________ 
 * PATCH    | Yes                 | Partially updating specific fields with existing resources           
 * _________|_____________________|_____________________________________________________________________ 
 * DELETE   | Optional            | Usually identifies the target via URL parameters, though a body is allowed. 
 * _________|_____________________|___________________________________________________________________________
 * GET      |  No                 | Retrieving data. Sending a body with GET is discouraged and ignored or rejected 
 * _________|_____________________|__by many__servers___and_proxies__________________________________________
 * 
 * ? Common Data Formats (Content-Type) 
 *  When sending a body, the client uses the `Content-Type` header to tell the server how to parse the incoming bytes. 
 *  
 *  - JSON (application/json): The standard format for modern REST APIs (e.g. {"key":"value"}). 
 *  - Form URL-Encoded (application/x-www-form-urlencoded): Key-value pairs separated by & commonly used by standard HTML Forms (e.g name=Alex&role=admin). 
 *  - Multipart Form Data (multipart/form-data): Splits the body into multiple sections using boundary strings; used when uploading binary files alongside text fields. 
 *  - Plain Text/XML (text/plain, application/xml): Used for raw strings or legacy enterprise APIs. 
 * 
 * ? What is URL    
 * A URL (Uniform Resource Locator) is the web address used to find and access a specific resource like a webpage, image, PDF, or API endpoint - internet, along how to retrieve it. 
 * 
 *  Anatomy of URL 
 *  Take a typical example: https://example.com 
 *  
 * - Scheme (protocol): https:// - tells the browser how to fetch the resource (usually http or https, though schemes like mailto: or ftp: exist too). 
 * - Authority (subdomain, domain, optional port): shop.example.co.in:443 - identifies the host server (DNS resolves the domain to an IP address) and optional port (80 for HTTP and 443 for HTTPS are normally hidden).   
 * -  Path: '/items/shoes' - specific file, route, and directory on that server. 
 * - Query string/parameter: `?color=black` - passes extra key-value pair data (filters, search terms, and tracking flags). 
 * - Fragment (#anchor): #reviews - jumps to section inside the loaded document; browser keep this client-side instead of sending it to the server.   
 * 
 *                             |------> path 
 *  https://www.youtube.com/videos?dowload=backend&technology=nodejs
 * _______|____|___________|----  |-----------------> query parameters 
 *   |       |      |          |
 *  scheme   |      |----->  naked domain or Apex domain
 *           |---> sub-domain                  
 *            
 *   
 */
