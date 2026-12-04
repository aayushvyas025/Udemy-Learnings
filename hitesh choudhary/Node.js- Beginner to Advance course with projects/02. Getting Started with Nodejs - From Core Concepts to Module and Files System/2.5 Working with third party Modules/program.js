/**
 * * Working with third party Modules with npm and package.json
 *
 * ? What is npm ?
 *  npm is commonly refer as `node package manager` which default package manager for Javascript and Nodejs runtime environment. It consist of a CLI `command line-interface` tool and an online registry where developers install, share, and manage reusable third-party code packages.
 *
 * Key Components:
 *  - npm CLI: A terminal tool used to install, update, remove, and code packages and project scripts. It installs automatically with Node.js .
 *  - npm Registry: A massive online database hosting millions of Javascript code packages - from small utility to full frameworks
 *  - package.json: A project file that records metadata, scripts, and listed dependencies (along with their versions).
 *
 *  Common Usage Example:
 *  ? If we want to start nodejs project ?
 *   To start new nodejs project we use `npm init` which means initialize the basic node project with two files
 * ?  1. package.json 
 *     - package.json: which is the brain or heart we say that tracks third-party packages dependencies, metadata, maintain scripts, version etc. 
 * ? 2. package-lock.json  
 *     - package-lock.json: this file is mainly to keep information of package.json information and have nested dependencies of our project dependencies we install, having meta-data of dependencies and tracks every nested dependency automatically.
 *    - We can say that package-lock.json is an auto-generated file that records the exact dependency tree and specific versions installed for your project, ensuring identical builds across different machines.
 *  
 *  ? How we can install 3rd-party dependency in our project 
 *   We use this command: 
 *    npm install <package>: Downloads a package into a local node_modules folder and adds it to package.json. 
 *     Every dependency we install is store into node_modules and add or register in package.json for example we have to install @node/types dependency which define Typescript  types definition of Nodejs core API like (fs, path, http and process)
 *   So we install like this <npm install/i @nodes/type>  
 */

const fs = require('fs'); 

// fs.readFile() with this nodes/type package vs-code give suggestion of fs module methods 
  
