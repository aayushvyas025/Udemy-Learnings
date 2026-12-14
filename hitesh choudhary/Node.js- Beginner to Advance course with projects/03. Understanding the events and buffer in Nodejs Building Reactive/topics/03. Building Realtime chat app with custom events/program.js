/**
 * * Building Realtime Chat App with Custom Events
 */

const EventEmitters = require("node:events");

class ChatEvents extends EventEmitters {
  constructor() {
    super();
    this.users = new Set();
  }

  join(user) {
    this.users.add(user);
    this.emit("join", user);
  }

  sendMessage(user, msg) {
    // Only if the user is authenticate than only send message
    if (this.users.has(user)) {
      this.emit("message", user, msg);
    } else {
      console.log(`${user} is not in chat.`);
    }
  }

  leave(user) {
    if (this.users.has(user)) {
      this.users.delete(user);
      this.emit("leave", user);
    } else {
      console.log(`${user} is not associated with chat`);
    }
  }

  getAllUsers() {
    return Array.from(this.users);
  }
}

module.exports = ChatEvents;
