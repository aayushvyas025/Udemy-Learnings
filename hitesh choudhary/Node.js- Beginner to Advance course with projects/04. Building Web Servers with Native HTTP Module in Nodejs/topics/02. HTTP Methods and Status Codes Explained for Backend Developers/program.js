/**
 * * HTTP Methods and Status Codes Explained for Backend Developers
 * We understand that foundational HTTP protocols mainly create a bridge/connection between two machine for exchange information between them  through request-response cycle across the World Wide Web.
 *     
 *     |     Request     |
 *     |---------------->| 
 *     |                 |
 *     |<----------------| Server response after 5sec or faster
 *     | Response        |
 *     |                 | 
 *   ---------------------------- Connection mainly closed by client 
 *   Client            Server 
 * 
 *  ? What is HTTP Methods 
 *   HTTP methods (also know as HTTP verbs) are standardized commands used by a clients (frontend app) to tell a server what action. 
 *   In Backend development and REST APIs, these methods map directly to standard database operations, commonly known as CRUD (Create, Read, Update, Delete). 
 *  
 *  Core HTTP Methods: 
 *   Method          Action (CRUD)   Has Requested Body?      Safe?  Idempotent? 
 *    GET              READ               No                   Yes       Yes 
 *    POST             CREATE             Yes                  No        No 
 *    PUT            Update (Replace)     Yes                  No       Yes  
 *   PATCH           Update (Modify)      Yes                  No       No
 *   DELETE          Delete              Optional              No       Yes 
 * 
 *  (Note: Here Safe means it doesn't alter the server data. Idempotent means making the same request multiple times produces the exact same result as making it once.) 
 * 
 *  Detail Explanation with Examples: 
 *  Imagine you are building an API for a user management system at 
 *   http://examples.com  <-- this is BASE URL end point 
 *      
 *  1. GET (Retrieve Data): 
 *   Used to fetch data from server without modifying it. Any parameters are passed directly through URL  
 *   - use case: Fetching a list of users or single user profile. 
 *   Example Request: 
 *   https 
 *   GET - http://examples.com/users/42 
 *   It returns the JSON data of user-profile with user id-42
 * 
 *  2. POST (Create Data): 
 *   Used to sent new data to the server for create a new resource. The data is sent inside a request body. 
 *   - use case: Registering a new user for submitting a form. 
 *   Example Request: 
 *    POST - /users
 *    HOST -  http://examples.com
 *    Content-Type - 'application/json' 
 * 
 *   {
 *     name:'Aayush' 
 *     role:'Developer' 
 *    }
 * 
 *  3. PUT (Full Update/Replace): 
 *    Used to completely replace existing resources with new data. You must send their updated object; any omitted field might over-written as null. 
 *  Use Case: Overwriting an entire existing data. 
 * Example Request: 
 *  PUT - /users/43 
 *  HOST -   http://examples.com 
 *  Content Type: 'application/json' 
 * 
 *  {
 *     name:'Aayush Vyas' 
 *    role: 'Backend Developer' 
 *   } 
 * 
 *  4. PATCH: (Partial Update) 
 *    Used to apply partial modifications to an existing resource. You only send the specific fields that needs to change. 
 *    - use case: Updating just a user's role or email address without resending their entire profile. 
 *   Example Request: 
 *   PATCH: /users
 *   HOST:  http://examples.com  
 *   Content-type: 'application/json' 
 *  
 *  { 
 *    role: 'Fullstack Developer' 
 *   }
 *    
 *  5. Delete (Remove data) 
 *   Used to delete a specified resource from the server. 
 *   
 *   - Use case: Deleting a user account or removing a post. 
 *  
 *  Example Request: 
 *   DELETE - /user/45 
 *   HOST:  http://examples.com  
 *    
 * ! Mainly this Methods send by Client as request to server. 
 * 
 *  ? What is HTTP Status Code 
 *  An HTTP status code is a three-digit number sent by a server in response to a client's request (such as browser loading or an app calling API). It acts as a quick status report telling the client whether the request succeeded, needs further action, or failed.  
 *  
 *  The 5 Categories of Status Codes 
 *  The first digit of the code defines its general category:  
 * 
 *  Range     Category            Meaning 
 *  1XX       Informational       The server received the request and is continuing the process. 
 *  2XX       Success             The request was successfully received. understood and accepted. 
 *  3XX       Redirection         Further action is needed (usually going to a different URL) 
 *  4XX       Client Error        There is a problem with the request itself (bad syntax, missing page, or lack of permission) 
 *  5XX       Server Error        The request looks valid, but the server failed to fullfil it due to an internal issue. 
 * 
 * Common Examples in Action: 
 *  200 OK (Success): You click a link to load a user profile, and the server finds the data sends back it cleanly. 
 *  201 Created (Success): You submit a sign-up form (POST request), and the server creates new user account in the database. 
 *  301 Moved Permanently (Redirection): A website changes its domain name, so visiting the old URL automatically forward your browser to the new address. 
 *  400 Bad Request (Client Error): Your Frontend sends malformed JSON data to an API, and the backend rejects it because it cannot parse the request. 
 * 401 Un-authorized (Client Error): You try to view private dashboard without logging in or without sending a valid authentication token. 
 * 403 forbidden (Client Error): You are logged in as regular user, so the server blocks you from accessing from an admin-only setting page. 
 * 404 Not Found (Client Error): You type a mistyped URL into your browser, and the server cannot find any page at that route.
 * 500 Internal Server Error (Server Error): Your request is completely valid, but an unhandled bug or crash in the backend code prevents the server from finishing the job. 
 * 
 * ! This status code send as response status of our Request to client from server. 
 */


