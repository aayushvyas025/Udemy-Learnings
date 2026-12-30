const express = require("express");

/**
 * Here we creates an `Express application`. The express() function is a top-level function exported by the express module.
 */
const app = express();
const port = 8000;

/**
 * ? API Routes
 * Create GET Request with app.get() method
 *  ROUTE: '/' --> Home Route
 *
 */
app.get("/", (req, res) => {
  // default express always send the status code of 200 : OK but we can send with the help of status() method of express
  res.status(200).end("Home Route");
});

/**
 * ROUTE: '/contacts'
 */

app.get("/contact", (req, res) => {
  res.status(200).end("Contacts Route");
});

/**
 * CREATE POST Request with
 */

app.post("/tweets", (req, res) => {
  res.status(201).end("Tweet created successfully");
});

/**
 * Server listening
 */
app.listen(port, () =>
  console.log(`Server is up and running on port: http://localhost:${port}`),
);

/**
 * ? This the copy of our package.json file information 
 */
// {
//   "name": "05.-starting-with-express-fundamentals-and-book-store-project",
//   "version": "1.0.0", --> Here we have some version in three digit like 0.0.0 
//   "description": "",
//   "main": "index.js",
//   "scripts": {
//     "test": "echo \"Error: no test specified\" && exit 1", 
//     "start":"nodemon index.js"
//   },
//   "keywords": [],
//   "author": "",
//   "license": "ISC",
//   "type": "commonjs", 
// In our app we have two type of dependencies first is development-required and second is main dependencies which required by our app 
//   "devDependencies": {
//     "@types/node": "^26.6.12", ----> This is also version ^26.6.12 
//     "nodemon": "^3.1.15"
//   },
//   "dependencies": {
//     "@types/express": "^5.0.6",
//     "express": "^5.3.0"
//   }
// } 

/**
 * ? Now question arise how is type of version was given to nodejs package ?? 
 *  In nodejs version was assign in semantic-versioning which also know as `sem-ver` which give versioning with some rules and regulation  
 *  Let understand SemVer in more detail:  
 *   Semantic Versioning (SemVer) in Nodejs is a three-part numbering system (mainly MAJOR.MINOR.PATCH) used to communicate the impact of code changes in packages and the Node.js runtime itself. 
 * 
 * 1. How Version Numbers Work ? 
 *  Every release start at 1.0.0 for production-ready packages and increment based according to type of changes. 
 * 
 * Digit  |  Name      | When to increment                                          | Example (1.0.0 ---->) 
 * _______|____________|____________________________________________________________|___________________________
 *  1st   |  MAJOR     | Breaking changes that are incompatible with older versions | 2.0.0  
 *  2nd   | MINOR      | New features added in a backward compatible way.           | 1.1.0 
 *  3rd   | PATCH      | Backward-compatible bug fixes                              | 1.0.1   
 * 
 * ?  Pre-releases: Hyphens denote unstable versions before an official release (eg. 2.0.0-alpha.1 or 1.2.0-beta.3)    
 * 
 * ? Structure of SemVer `semantic version: 
 *  
 *    MAJOR <---------- X.X.X ------------------> PATCH     All this Digits in Bits   
 * 
 * Let understand with example if you develop some software which have 50k - 100k users and you want to do some update or do migration in our code but our software code also not break.   
 *                        |-----------------> MINOR    
 *  With the help of this SemVer we can prevent breaking 
 *  
 *  1. Some bug fix (Optional): This bug fix will never break our code mainly backward compatible bug fixes or security patches 
 *     
 *    _________________
 *   | Some Bug fixes | --------> Patch    version express: 5.3.0 ------> 5.3.1 (but it's not create problem in features)
 *   | optional       |
 *   |_______________| 
 * 
 *  PATCH: Incremented for `backward-compatible` bug fixes. These updates address issues without adding new functionality or breaking anything. For instance, 1.2.3 to 1.2.4 signals a bug fix that doesn't affect compatibility.  
 * 
 * 2. Added a new feature but old feature also work:         __
 *   - There is a new feature as well old feature also work   |---- MINOR  express 5.3.0 -----> 5.4.0 
 *   - Nothing will break                                   __|
 *    
 *  MINOR: Incremented when new functionality added in a backward-compatible way. This means that existing code should continue to work, but new features are available. For example, 1.2.0 ----> 1.3.0 suggests that new features are introduced without breaking the compatibility. 
 * 
 * 
 * 3. Breaking Changes like we revamp everything creates some part of code architecture from starting point.  
 *  Breaking of code ---- MAJOR  express 5.3.1 ---> 6.0.0     
 * 
 *  MAJOR: Incremented when there are incompatibility API changes. These changes may break existing functionality or require modifications in dependant code.  For example 1.0.0 to 2.0.0 indicates a significant change that may require user to update their code. 
 * 
 * ? What is this symbol `^` in express versioning "express": "^5.3.0" 
 *  
 *  Let understand this symbol `^`. so, When you install packages with npm, symbols in `packages.json` control which automatic updates your project accepts. 
 *  
 * Dependency range in package.json 
 *  - Caret (^1.2.3): The default  in npm. Allows MINOR and PATCH updates (>=1.2.3 <2.0.0), blocking breaking major changes. 
 *  - Tilde (~1.2.3): Allow inly PATCH updates (>=1.2.3 <1.3.0) keeping features locked. 
 *  - Exact (1.2.3): Locks the dependency to that exact version with no automatic updates. 
 *  - Wildcard (* or x): Accepts any version, including major updates.  
 */
