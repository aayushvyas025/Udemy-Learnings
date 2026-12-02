/**
 * * Understanding Nodejs modules and their role structuring code
 * 
 * ? What are modules 
 *  - Modules in programming is collection of code which provide functionality and this an be anything. 
 *  - In Nodejs we have mainly have three types of modules 
 *      -- Built in Modules: Nodejs In-built Modules which provides specific functionality for our server-side code. 
 *      -- Third Party Modules: Modules which are created by other developer and register by npm so we install with that.
 *      -- Custom Modules: Modules which create by own 
 *  
 * Let understand this modules  
 *  
 * ? In-build Module: 
 *  - FS Module: This FS Module means File-System Module which is in-built allow to access files and folders of our system and we perform operation with files through javascript in nodejs which we can't do in browser environment.  
 * - We have to import fs module in our file. 
 *      
 */

const fs = require('fs'); 

// console.log(fs); 

/**
 * We have to read the file from our system than we use fs.readFileSync() method 
 */
const fileContent = fs.readFileSync('file.txt', 'utf-8'); 
console.log(fileContent); 

/**
 * ? Let understand how behind the scene Nodejs understand this code  
 *  const fs = require('fs'); 
 *  const fileContent = fs.readFileSync('file.txt', 'utf-8');  
 *  console.log(fileContent); 
 * 
 *  ? Understanding how nodejs understand this above code when we run script node program.js 
 *   -> So node take our source code and read content of our file 
 *   -> Nodejs internally have wrapper function which our code injected in it. 
 * ! -> This wrapper func is called Module Wrapper that have some params which is exposed to us  
 *    
 *     function wrapper(exports, require, module, __filename, __dirname) { 
 *       
 *      const fs = require('fs');  //! This require utility method get's from this params of wrapper func scope 
 *      const fileContent = fs.readFileSync('file.txt', 'utf-8'); 
 *      console.log(fileContent)
 *     } 
 *  
 *  Now nodejs execute this wrapper() function with giving functionality of exports, require, module, __filename and __dirname  
 * 
 *  ? require() method: 
 *    --> require('<module_name>'); this require('') method takes string module-name as argument. 
 * 
 *    --> This require('') method have some priority for searching and importing modules 
 *        -- First its checks if the module is 3rd-party installation than it's import as primary 
 *        -- than it's check inbuilt-module than install it. 
 *        -- After inbuilt, custom module we create it's import. 
 *        -- if either don't 3rd-party or inbuilt or custom it's give error to us. 
 *         
 */

