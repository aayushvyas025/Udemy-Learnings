/**
 * * Creating Event Emitters in Nodejs
 */

const EventEmitter = require("node:events");
// Here we require events class from core nodejs inbuilt module

const events = new EventEmitter();
// create new instance EventEmitter

// Here we create new event with help of .on() method
events.on("greet", (str) => {
  console.log(`Hello to ${str} from Greet Event in Nodejs`);
});

events.on("greet", (str) => {
  console.log(`Hello to ${str} from Greet Event in Nodejs`);
});

/**
 * ? eventEmitter.on() method
 *  In Nodejs .on() method on the EventEmitter class used to register a listener (callback function) that runs whenever a specific named event is triggered.
 *  It is an alias for .addListeners() and forms the foundation of Node.js event-driven architecture  (used internally by streams, HTTP servers, and process)
 * We can attach multiple .on() listeners to same event name and all of them will executed when the event is emitted.
 *
 *  ? Syntax
 *   emitter.on(eventName, listener);
 *  - eventName: A string or symbol identifying the event (eg. 'data', 'error', and 'connection').
 *  - listener: The callback function executed when the event fires.
 *  - Return Value: Returns a reference to the EventEmitter instance itself, allowing you to chain multiple .on() calls together.
 */

/**
 * ? eventEmitter.emit() method
 * How we emit out this 'greet' event so that's with the help of .emit() method to trigger the event and pass the data.
 */

events.emit("greet", "Aayush"); // We can pass argument also as data
events.emit("greet", "Kratik");

/**
 * Here we create new event with help of .once();
 */

events.once("notification", (user) => {
  console.log(`${user} Welcome to application`);
});

events.emit("notification", "Aayush");
// events.emit('notification', 'Kratik');  This not again emit because we are using eventEmitters.once() method only once.
/**
 * ? eventEmitter.once() method
 *  In Node.js, .once() method registers an event listeners that executes at most one time for a specific event before automatically removing itself. It is a core method of the EventEmitter class in the built-in `node:events` module.
 *
 * ? Syntax
 *  emitter.once(eventName, listener);
 *
 *  - eventName (String | Symbol): The name of the event to listen for.
 *  - listener (Callback function): The callback function executed when the event fire.
 *  - Returns: A reference to the EventEmitter instance, allowing method chaining.
 */

const testingListener = () => console.log("This is my testing listener");

events.on("test", testingListener);

events.emit("test");

const attachToChannelListener = () => console.log("Attach to channel listener");
events.on("channel", attachToChannelListener);

events.emit("channel");

/**
 * We understand event and listeners on now understand how we remove the listeners.
 *  For that in node.js we have .removeListener() or .off() method
 *
 * ? eventEmitter.removeListener() or eventEmitter.off() method
 *  In Node.js `.off()` is an exact alias for `.removeListener()` on the EventEmitter class. Both methods perform the the exact same operation: they remove a single, specific listener function from the listeners array for given event name.
 *
 * ? Syntax
 *  eventEmitter.removeListener(eventName, listener)
 *  eventEmitter.off(eventName, listener)
 *
 *  - eventName (String | Symbol): The name of the event you want to stop listening to.
 *  - listener (Callback function): The exact reference to the callback function that was originally registered.
 *  - Returns: A exact reference to the callback function that was originally registered.
 */

events.removeListener("test", testingListener); // Here we remove the test event
events.emit("test"); // once the remove Listener func it will not emit.

events.off("channel", attachToChannelListener);
events.emit("channel");

/**
 * ? eventEmitter.listeners(eventName)
 *  Which return the shallow copy of array listeners functions registered for specified event.
 */

const activeListenersOfGreet = events.listeners("greet");

console.log(activeListenersOfGreet);
/**
 * Output: [ [Function (anonymous)], [Function (anonymous)] ]
 */

/**
 * ? Mainly this Events Emitter implement in Classes
 */

// class ChatEvents extends EventEmitter {
//   sendMessage(msg) {
//     console.log(`Message sent: ${msg}`);
//     this.emit("messageReceived", msg);
//   }
// }

// const chat = new ChatEvents();

// chat.on("messageReceived", (msg) => `Message received: ${msg}`);

// chat.sendMessage('Hello How are you');

/**
 * ? Error Handling with Event Emitter classes
 */

// Here we add listener for catch error
events.on("error", (err) => {
  console.error(`Error Occurred: ${err}`);
});

events.emit("error", new Error("Something went wrong"));
