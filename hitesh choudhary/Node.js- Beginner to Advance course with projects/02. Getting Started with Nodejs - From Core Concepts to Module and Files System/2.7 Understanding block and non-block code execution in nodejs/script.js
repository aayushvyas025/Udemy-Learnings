/**
 * * Understanding block and non-block code execution in Nodejs 
 *   let understand practically how blocking and non-blocking code execute in nodejs 
 */
 
const fs = require('node:fs'); 

/**
 * ? Starting with Blocking  Code `Synchronously` 
 *  Javascript by-nature is blocking and execute code in synchronous order and block the execution upto particular code execute. 
 *  
 * Let's understand this with example 
 */

console.log('Starting the script'); 

function readFileSyncWay(file) {
  const content = fs.readFileSync(file, 'utf-8'); 
  console.log(content); 
} 

// readFileSyncWay('content-one.txt');

/**
 * This  after the function calling whole code is block upto file read process is going on this the sync way 
 * 
 * the above file don't have much content than what happens if the file is bigger in the size like GB, TB or more than it's take's time to read  so to block whole execution is correct way let's check 
 */

// readFileSyncWay('content-two.txt'); 
/**
 * ! synchronously reading is not ideal way it's block our code unnecessarily  
 *  Suppose we create server and we create this in synchronous way than it's down-time our server for other users. 
 */

console.log('Ending the script'); 


/**
 * ? Non-blocking way:  Asynchronous 
 *  - Asynchronous task will not block the flow of execution it will complete its operation and wait to execute when the synchronous task completely executed 
 *  - Javascript is single thread programming language so it's first execute synchronous than execute asynchronous
 *  - When we use async methods we have to pass callback func to log data because it's mainly promise based methods
 */


function readFileAsyncWay(file) {
    fs.readFile(file, "utf-8", function(error, data) {
       if(error) throw new Error(error); 
       else console.log(data); 
    })
}

readFileAsyncWay('content-two.txt'); 
/**
 * ! This async way is more safer way without blocking the execution flow. 
 */