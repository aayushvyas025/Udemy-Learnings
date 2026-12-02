/**
 * * Nodejs vs Browser Javascript Engines: Key Differences 
 *  Let understand differences between Browser js engine and nodejs engine: 
 *    
 *  ! First thing to understand some functionality and features of Javascript are not native they was provided by run-time environment 
 * 
 * ? Browser Runtime environment: 
 *   Core Javascript  + Browser APIs (like Window, DOM, Timer functions, dialog, fetch)  etc. functionality and features  
 *  
 * ? NodeJS Runtime environment: 
 *  Core Javascript + Node JS features and Functionality (Networking, Web Servers, File System Access, Data Streaming, Operating System and Process Control, Cryptograph and Security, timer functions) etc. 
 *  
 * Some features and functionality are common because of their needs for example browser and nodejs both have timer functions, fetch  etc.  
 *   
 * Let practically understand thee differences with code example 
 */

// alert('Hello Everyone !!!'); 
/**
 * ! ReferenceError: alert is not defined 
 *  We can't use alert dialog in nodejs feature 
 */

fetch('http//:www.local.com'); 
/**
 *  
 * ? We can use fetch functionality in node and browser env
 */