/**
 * * REST-FULL APIs 
 * 
 * ? What is REST-APIs  
 * - REST-APIS states  `Representational State Transfer Application Programming Interface` which is api architectural style of building web services that allow different software applications to communicate over the internet 
 * - Instead of relying on rigid messaging protocols, REST use standard HTTP methods to access and manipulate data - typically formatted in light-weight JSON - organized around unique URLs called resources. 
 * 
 * ? How It Works: Core HTTP Methods 
 *  In a RESTful System, resources are named using plural nouns (e.g `/users` or `/orders`) rather than verbs. client interact with these endpoints. using standard HTTP verbs that map to CRUD (Create, Read, Update, and Delete) operations: 
 *  
 * HTTP Method | Action   | Example End-point           | Purpose 
 *   GET       | Read     | GET: /users/42 or /users    | Retrieves data for new specific resources 
 *   POST      | Create   | POST: /users                | Submits new data to create to resource 
 *   PUT       | Update   | PUT: /users/42              | Replaces an existing resources entirely 
 *   PATCH     | Modify   | PATCH: /users/42            | Updates only specific fields of a resources 
 *  DELETE     | Delete   | Delete: /users/43           | Removes the specified resources   
 * 
 * ? Common HTTP Status Codes 
 *  - 200 OK / 201 CREATED : The request succeeded or a new resource was created. 
 *  - 400 BAD REQUEST / 404 NOT FOUND : The client sent invalid data or requested a resource that doesn't exist. 
 *  - 500 Internal Server Error: Something Failed on the server side.  
 * 
 * ? Key Architectural Principles: 
 *  For an API to be truly "RESTFul" it follows six core constraints defined by `Roy Fielding` which is the creator of REST architectural style. 
 * 
 *  - Client-Server Decoupling: The frontend (client) and backend (server) operate independently and can evolve separately. 
 *  - Statelessness: Every request from the client must contain all the information needed to process it. the server does not store session state between requests. 
 *  - Uniform Interface: Resources are accessed consistently using standard HTTP methods and clear, noun-based URLs (e.g. '/orders/122' rather than getOrder). 
 * - Cacheability: Response indicate whether the client can cache the data improve speed and reduce server load. 
 * - Layered System: The client can't tell whether it is connected to directly to the end server on an intermediary like a load balancer or security proxy. 
 * - Code an Demand (Optional): Servers can temporarily extend client functionality by sending executable code (like Javascript).     
 */