/**
 * * Introduction to Buffer in Nodejs What and Why ?  
 * 
 * ? How Data Stored in Computer ? 
 * - In computer memory data stored in binary equivalent of  numbers (all type decimal, integer), char, boolean, strings etc. 
 * - In binary we have only two values 0 and 1 which represent the machine circuits onn (1) and off(0).  
 * - alphabets are also associated with integer value by mapped with  ASCII value only. 
 *  
 *  For Example 5 int number is represent in 101 in binary equivalent and A which was also internally store in binary only with encoding like UTF-8 or UTF-16
 * 
 * ? What is Buffers in Memory ?  
 *  A buffer in memory is a temporary storage in RAM used to hold data while it is moving from one place to another (such as from a hard drive to an application, or across a network). 
 *  Because different hardware components and programs process data at different speeds, a buffer acts as a waiting room so fast component don't stuck waiting for slower ones. 
 *    
 * ? Why Buffers are used ? 
 *  - Speed Matching: A CPU processes data much faster than a hard-drive or internet connection can deliver it. Buffering lets the CPU work smoothly without constant pauses. 
 *  - Smooth Streaming: When watching an online video, your device downloads a few seconds of video into a memory buffer ahead of time so playback doesn't stutter if your connections dips. 
 *  - Chunk Processing: Instead of reading or writing one byte at a time (which is slow), systems collect data in a buffer and process it in larger, efficient chunks.  
 * 
 * ? Buffers in Programming (Node.js & C++): 
 *   Since you've been exploring low-level concepts, memory, and Nodejs here is how buffers looks in practice: 
 *   - Fixed Raw Memory: A buffer allocates a raw, fixed-size block of bytes in memory - outside the standard dynamic object heap. (like V8 heap in Node.js) 
 *  - Binary Data: Buffers hold raw binary data (1s and 0s, often displayed as hexadecimal). When you convert that raw buffer into readable text, you apply a character encoding like `UTF-8`.   
 * 
 * ? What are buffers in Nodejs ? 
 *  - A Buffer is a temporary storage area for binary data. 
 *  - Node.js data doesn't support direct binary manipulation (like C/C++) so, buffers help handle to raw data efficiently. 
 *  - Used mostly when dealing with file streams, network data, and binary protocols.  
 * 
 * ? Why Do we need Buffer data in Nodejs ? 
 *  - Javascript strings are UTF-16 encoded making direct binary data handling is inefficient. 
 *  - Buffers store binary data outside V8's heap
 *  - Useful when working with: 
 *     -- File System (fs module)
 *     -- Networking (TCP, UDP, WebSocket)
 *     -- Streams (Handling chunks of data)
 */