/**
 * * Working with Buffers in Nodejs Using Practical Code Example 
 * Let understand how we create buffer in Nodejs with practical code example  
 */

const {Buffer} = require('node:buffer'); 

// Using Buffer.alloc(size) method allocates the memory-size  
const buffer = Buffer.alloc(4); 
console.log('4BYTE', buffer); 
/**
 * Output: 4BYTE <Buffer 00 00 00 00> This is <Uint8Array> type object 
*/ 

const stringBuffer = Buffer.from('Aayush'); // .from() method create memory buffer from provided value
console.log(stringBuffer); 
console.log(stringBuffer.toString()); // Output: Aayush  

/**
 * This above methods .alloc and .from was clean memory by filling zero as initial size 
 */

const unsafeBuffer =Buffer.allocUnsafe(20);  
/**
 * This .allocUnsafe method doesn't clean memory because it's doesn't having initial memory size zero so that's why it's have garbage value also in this buffer memory. 
 */
console.log(unsafeBuffer); 
/** Output: 
 * <Buffer c0 17 f9 68 11 02 00 00 5e 00 00 00 50 50 50 50 50 50 50 50>
 */

const bufferExample = Buffer.alloc(10); 
bufferExample.write('Aayush');  
//.write() method writes a string directly into an allocated Buffer at a specified byte offset and returns the number of bytes written. 
console.log(bufferExample.toString()); 

// How can we slice our buffer value 
const bufferStr = Buffer.from('Aayush Vyas'); 
console.log(bufferStr.toString('utf-8',6, 11 )) // Output: Vyas 

bufferStr[0] = 0x59; 
console.log(bufferStr); 
console.log(bufferStr.toString()); 

const bufferOne = Buffer.from('Aayush'); 
const bufferTwo = Buffer.from('Vyas'); 

const bufferConcat = Buffer.concat([bufferOne, bufferTwo]); 
console.log(bufferConcat.toString()); 

console.log(bufferConcat.length); // Output: 10 bytes of memory  allocated