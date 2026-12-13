/**
 * ? What are Events in Nodejs and Why are they Important ? 
 * 1. Understanding the real-life scenario 
 *   Let's understand why the javascript runtime environment architecture is event-driven in nature through real-life scenario. 
 * 
 *   Assume that you have placed an order through e-commerce application. Now, you have two approaches 
 * 
 *   First Approach: Manual Checking 
 *    - You manually contact with delivery provider company to check the status of your parcel. 
 *    - When your parcel reaches your city, you need to find out which delivery person assign for picked it up and contact them to get further updates. 
 *    - This approach requires you to  repeatedly check for update manually. 
 * 
 *  Second Approach: Event-Driven Approach 
 *    - You place your order and wait for updates through e-commerce application. 
 *    - The application provides you with an estimation delivery date. 
 *    - When the delivery person reaches your home with the parcel, they call you to notify you that your parcel has arrived. 
 *  
 *  The second approach is more sensible because you don't need to continuously check for updates. Instead, you receive notification whenever a particular event happens. 
 * 
 *  This an example of an event-driven approach. 
 *  
 * 2. Understand the same concept in Nodejs 
 *   Similarly, our computers work with an event-driven approach. Let's understand this with nodejs 
 *   - A user sends a request to the computer (an event occurs). The operating system handles the incoming request and makes it available to Nodejs 
 *  - Nodejs uses the libuv library, which provides the event loop and handle asynchronous I/O operations, along with thread-pool-based operations where required. 
 *  - This allows Node.js to perform non-blocking asynchronous operations without blocking the main Javascript thread. 
 *  
 * 3. Event-driven architecture in Nodejs  
 *  Nodejs core API are build around idiomatic asynchronous event-driven architecture in which certain kinds of object. (called eventEmitters) emit named events that cause Function object (called listeners) to be called. 
 * 
 *  In simple words: 
 *   Whenever a particular event occurs, the associated EventEmitters emits that event. The listeners registered for that specific event are then executed. 
 *  
 *  We can understand it as follow: 
 *    - EventEmitter: An object responsible for emitting named events. 
 *    - Event: Something that happens during the execution of an application. 
 *    - Listeners: A callback func registered to execute when a particular event is emitted. 
 * 
 * 4. Understand Listener: 
 *   Listeners are callback func that are registered with an EventEmitter. 
 *   - Multiple listeners can be registered for the same event. 
 *   - These listeners are maintained internally by the event-emitter. 
 *   - A listener registered using .on() can be called multiple times whenever the event happen. 
 *   - A listener registered using .once() is called only once and then automatically removed. 
 * 
 * 
 *  ? What are Events in Node.js 
 *   - Node.js follows an event-driven architecture where actions (events) trigger specific responses. 
 *   - The EventEmitter Class in the events module is used to handle events in Node.js 
 *   - Event in Node.js work like publisher-subscriber model where an event is emitted and event listener (handlers) respond to it.  
 * 
 * ? Why use Events 
 *   - One of the most important advantage it's not blocking the main-thread of machine when events occur than only we invoke our async operations. 
 *  - Help in asynchronous programming without callback hell. 
 *  - Used in heavily in real-time applications like chat-apps, notifications, and streams. 
 *  - Core modules like fs, http, and stream use events internally. 
 * 
 */